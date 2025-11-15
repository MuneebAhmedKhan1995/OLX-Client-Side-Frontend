import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { socket } from '../../socket';
import {
  getUserChats,
  getChatMessages,
  getOrCreateChat
} from '../../features/action/chatAction';
import {
  setCurrentChat,
  addNewMessage,
  setSocketConnected, // ✅ YEH IMPORT KARO
  updateLastMessage,
  clearError
} from '../../features/slices/chatSlice';
export default function Chats() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const messagesEndRef = useRef(null);
  

  // Redux state
  const { chats, currentChat, messages, loading, socketConnected } = useSelector(state => state.chat);
  // const { user } = useSelector(state => state.auth);
  const { currentUser: user } = useSelector(state => state.auth);

  // Local state
  const [selectedChat, setSelectedChat] = useState(null);
  const [newMessage, setNewMessage] = useState('');
  const [showContacts, setShowContacts] = useState(true);

console.log("Send message clicked!");
console.log("newMessage:", newMessage);
console.log("currentChat:", currentChat);
console.log("user:", user);
  // Socket connection setup
  useEffect(() => {
    socket.connect();

    const onConnect = () => {
      console.log('Connected to server');
      dispatch(setSocketConnected(true));
    };

    const onDisconnect = () => {
      console.log('Disconnected from server');
      dispatch(setSocketConnected(false));
    };

    const onReceiveMessage = (data) => {
      if (data.status === 1) {
        dispatch(addNewMessage(data.data));

        // Update last message in chats list
        if (currentChat) {
          dispatch(updateLastMessage({
            chatId: currentChat._id,
            lastMessage: data.data
          }));
        }
      }
    };

    socket.on('connect', onConnect);
    socket.on('disconnect', onDisconnect);
    socket.on('receive_message', onReceiveMessage);

    // Load user chats
    dispatch(getUserChats());

    return () => {
      socket.off('connect', onConnect);
      socket.off('disconnect', onDisconnect);
      socket.off('receive_message', onReceiveMessage);
      socket.disconnect();
    };
  }, [dispatch, currentChat]);

  // Scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Select chat handler
  const handleSelectChat = async (chat) => {
    setSelectedChat(chat);
    dispatch(setCurrentChat(chat));
    setShowContacts(false);

    // Join socket room
    socket.emit('join_chat', chat._id);

    // Load messages
    dispatch(getChatMessages(chat._id));
  };

// const handleSendMessage = (e) => {
//   e.preventDefault();
//   console.log("Send message clicked!");
//   console.log("newMessage:", newMessage);
//   console.log("currentChat:", currentChat);
//   console.log("user:", user);

//   if (!newMessage.trim() || !currentChat || !user || !user._id) {
//     console.warn("Message not sent — missing data");
//     return;
//   }

//   const messageData = {
//     chatId: currentChat._id,
//     senderId: user._id,
//     message: newMessage.trim()
//   };

//   console.log("✅ Emitting socket event:", messageData);
//   socket.emit('send_message', messageData);
//   setNewMessage('');
// };

const handleSendMessage = (e) => {
  e.preventDefault();
  console.log("Send message clicked!");
  console.log("newMessage:", newMessage);
  console.log("currentChat:", currentChat);
  console.log("user:", user);

  if (!newMessage.trim() || !currentChat || !user || !user._id) {
    console.warn("Message not sent — missing data");
    return;
  }

  const messageData = {
    chatId: currentChat._id,
    senderId: user._id,
    message: newMessage.trim()
  };

  // ✅ PEHLE LOCALLY MESSAGE ADD KARO
  const newMessageObj = {
    _id: Date.now().toString(), // Temporary ID
    chatId: currentChat._id,
    senderId: user._id,
    message: newMessage.trim(),
    createdAt: new Date().toISOString(),
    read: false
  };

  // Redux mein message add karo
  dispatch(addNewMessage(newMessageObj));

  // Last message update karo
  dispatch(updateLastMessage({
    chatId: currentChat._id,
    lastMessage: newMessageObj
  }));

  console.log("✅ Emitting socket event:", messageData);
  socket.emit('send_message', messageData);
  setNewMessage('');
};
  // Start new chat (from product page)
  const handleStartChat = async (productId) => {
    try {
      const result = await dispatch(getOrCreateChat(productId)).unwrap();
      if (result.status === 1) {
        handleSelectChat(result.data);
      }
    } catch (error) {
      console.error('Failed to start chat:', error);
    }
  };

  const formatTime = (dateString) => {
    return new Date(dateString).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };


  const getOtherUser = (chat) => {
    try {
      // ✅ Extra safety checks add karo
      if (!chat || !user || !user._id) {
        return { firstName: 'Unknown', lastName: 'User' };
      }

      // ✅ Check if chat has required fields
      if (!chat.buyer || !chat.seller) {
        console.error('Invalid chat structure:', chat);
        return { firstName: 'Unknown', lastName: 'User' };
      }

      // ✅ Convert IDs to string for comparison
      const userId = user._id.toString();
      const buyerId = chat.buyer._id?.toString();
      const sellerId = chat.seller._id?.toString();

      // ✅ Determine other user
      if (buyerId === userId) {
        return chat.seller;
      } else if (sellerId === userId) {
        return chat.buyer;
      } else {
        console.error('User not found in chat participants');
        return { firstName: 'Unknown', lastName: 'User' };
      }
    } catch (error) {
      console.error('Error in getOtherUser:', error);
      return { firstName: 'Unknown', lastName: 'User' };
    }
  };

  const getLastMessageText = (chat) => {
    try {
      // ✅ Safe check for lastMessage
      if (chat.lastMessage &&
        Array.isArray(chat.lastMessage) &&
        chat.lastMessage.length > 0 &&
        chat.lastMessage[0].message) {
        return chat.lastMessage[0].message;
      }

      // ✅ Check for different lastMessage structure
      if (chat.lastMessage && typeof chat.lastMessage === 'object' && chat.lastMessage.message) {
        return chat.lastMessage.message;
      }

      return 'No messages yet';
    } catch (error) {
      console.error('Error in getLastMessageText:', error);
      return 'No messages yet';
    }
  };

  if (loading) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center">
        <p className="text-xl">Loading chats...</p>
      </div>
    );
  }

  return (
    <div className="min-h-[80vh] w-full flex flex-col items-center gap-5 py-5">
      {chats.length > 0 ? (
        <div className="grid lg:grid-cols-[30%_1fr] md:grid-cols-[40%_1fr] grid-cols-1 w-[90%] h-[85vh] border border-gray-400 rounded-lg">
          {/* CONTACTS LIST */}
          <div className={`grid grid-rows-[auto_auto_1fr] h-full border-r border-gray-400 ${showContacts ? "block" : "hidden md:block"}`}>
            {/* Header */}
            <div className="flex items-center w-full justify-between p-4 border-b border-gray-400 bg-gray-50">
              <p className="text-xl font-bold">INBOX</p>
              <div className="text-sm text-gray-500">
                {socketConnected ? '🟢 Online' : '🔴 Offline'}
              </div>
            </div>

            {/* Chats List */}
            <div className="overflow-y-auto">
              {chats.map((chat) => {
                const otherUser = getOtherUser(chat);

                // ✅ Additional safety check
                if (!otherUser) {
                  return null; // Skip rendering if otherUser is null
                }

                return (
                  <div
                    key={chat._id}
                    className={`flex items-center w-full justify-between p-3 border-b border-gray-200 cursor-pointer hover:bg-gray-50 ${selectedChat?._id === chat._id ? 'bg-blue-50' : ''
                      }`}
                    onClick={() => handleSelectChat(chat)}
                  >
                    <div className="flex items-center gap-3 flex-1">
                      <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center">
                        <i className="fa-solid fa-user text-xl"></i>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-md font-semibold truncate">
                          {otherUser.firstName} {otherUser.lastName}
                        </p>
                        <p className="text-sm font-medium text-gray-600 truncate">
                          {chat.product?.title || 'No Title'}
                        </p>
                        <p className="text-xs text-gray-500 truncate">
                          {getLastMessageText(chat)}
                        </p>
                        <p className="text-xs text-gray-400">
                          {chat.updatedAt ? formatTime(chat.updatedAt) : ''}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* CHAT BOX */}
          <div className={`h-full ${showContacts ? "hidden md:block" : "block"}`}>
            {currentChat ? (
              <div className="grid grid-rows-[auto_auto_1fr_auto] h-full">
                {/* Chat Header */}
                <div className="flex items-center justify-between p-4 border-b border-gray-400 bg-white">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
                      <i className="fa-solid fa-user"></i>
                    </div>
                    <div>
                      <p className="text-md font-bold">
                        {getOtherUser(currentChat).firstName} {getOtherUser(currentChat).lastName}
                      </p>
                      <p className="text-sm text-gray-500">
                        {socketConnected ? 'Online' : 'Offline'}
                      </p>
                    </div>
                  </div>
                  <button
                    className="md:hidden text-gray-500 hover:text-gray-700"
                    onClick={() => setShowContacts(true)}
                  >
                    <i className="fa-solid fa-arrow-left"></i>
                  </button>
                </div>

                {/* Product Info */}
                <div className="flex items-center justify-between p-3 border-b border-gray-200 bg-gray-50">
                  <div className="flex items-center gap-3">
                    {currentChat.product?.images?.[0] ? (
                      <img
                        src={currentChat.product.images[0].imageUrl}
                        alt={currentChat.product.title}
                        className="w-12 h-12 object-cover rounded"
                      />
                    ) : (
                      <i className="fa-solid fa-shirt text-2xl"></i>
                    )}
                    <div>
                      <p className="text-lg font-semibold">{currentChat.product?.title}</p>
                      <p className="text-md">Rs {currentChat.product?.price}</p>
                    </div>
                  </div>
                  <button
                    className="bg-blue-600 text-white text-sm font-medium px-3 py-1 rounded hover:bg-blue-700"
                    onClick={() => navigate(`/product/${currentChat.product?._id}`)}
                  >
                    View Ad
                  </button>
                </div>
                <div className="p-4 overflow-y-auto bg-gray-100">
                  {messages.map((message) => (
                    <div
                      key={message._id}
                      className={`flex flex-col mb-4 ${message.senderId === user._id ? 'items-end' : 'items-start' // ✅ user._id use karo
                        }`}
                    >
                      <div
                        className={`max-w-[70%] px-4 py-2 rounded-2xl ${message.senderId === user._id // ✅ user._id use karo
                          ? 'bg-blue-500 text-white rounded-br-none'
                          : 'bg-white text-gray-800 rounded-bl-none border'
                          }`}
                      >
                        <p className="text-sm">{message.message}</p>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">
                        {formatTime(message.createdAt)}
                      </p>
                    </div>
                  ))}
                  <div ref={messagesEndRef} />
                </div>
                <form onSubmit={handleSendMessage} className="flex items-center gap-2 p-4 border-t bg-white">
                  <label htmlFor="chatMessage" className="sr-only">Type your message</label>
                  <input
                    id="chatMessage"
                    name="chatMessage"
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Type your message..."
                    autoComplete="off"
                    className="flex-1 border border-gray-300 rounded-full px-4 py-2 focus:outline-none focus:border-blue-500"
                  />
                  <button
                    type="submit"
                    disabled={!newMessage.trim()}
                    className="bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
                  >
                    <i className="fa-solid fa-paper-plane"></i>
                  </button>
                </form>

              </div>
            ) : (
              <div className="flex items-center justify-center h-full bg-gray-100">
                <div className="text-center">
                  <i className="fa-regular fa-comments text-6xl text-gray-400 mb-4"></i>
                  <p className="text-xl font-light text-gray-500">Select a chat to start messaging</p>
                </div>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-center h-[50vh]">
          <div className="text-center">
            <i className="fa-regular fa-comments text-6xl text-gray-400 mb-4"></i>
            <p className="text-2xl font-light text-gray-500">You don't have any chats yet!</p>
            <p className="text-gray-400">Start a conversation by clicking on a product.</p>
          </div>
        </div>
      )}
    </div>
  );
}