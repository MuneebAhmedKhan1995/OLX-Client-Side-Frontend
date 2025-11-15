import { createSlice } from '@reduxjs/toolkit';
import { getOrCreateChat, getUserChats, getChatMessages, markMessagesAsRead } from '../action/chatAction';

const chatSlice = createSlice({
  name: 'chat',
  initialState: {
    chats: [],
    currentChat: null,
    messages: [],
    loading: false,
    error: null,
    socketConnected: false
  },
  reducers: {
    setSocketConnected: (state, action) => {
      state.socketConnected = action.payload;
    },
    addNewMessage: (state, action) => {
      state.messages.push(action.payload);
    },
    setCurrentChat: (state, action) => {
      state.currentChat = action.payload;
    },
    updateLastMessage: (state, action) => {
      const { chatId, lastMessage } = action.payload;
      const chatIndex = state.chats.findIndex(chat => chat._id === chatId);
      if (chatIndex !== -1) {
        state.chats[chatIndex].lastMessage = lastMessage;
        state.chats[chatIndex].updatedAt = new Date().toISOString();
        
        // Chat ko top par le aao
        const updatedChat = state.chats[chatIndex];
        state.chats.splice(chatIndex, 1);
        state.chats.unshift(updatedChat);
      }
    },
    clearChatState: (state) => {
      state.currentChat = null;
      state.messages = [];
    },
    clearError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // Get or Create Chat
      .addCase(getOrCreateChat.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getOrCreateChat.fulfilled, (state, action) => {
        state.loading = false;
        state.currentChat = action.payload.data;
        state.error = null;
      })
      .addCase(getOrCreateChat.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      // Get User Chats
      .addCase(getUserChats.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getUserChats.fulfilled, (state, action) => {
        state.loading = false;
        state.chats = action.payload.data;
        state.error = null;
      })
      .addCase(getUserChats.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      // Get Chat Messages
      .addCase(getChatMessages.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getChatMessages.fulfilled, (state, action) => {
        state.loading = false;
        state.messages = action.payload.data;
        state.error = null;
      })
      .addCase(getChatMessages.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      // Mark Messages as Read
      .addCase(markMessagesAsRead.pending, (state) => {
        state.loading = true;
      })
      .addCase(markMessagesAsRead.fulfilled, (state) => {
        state.loading = false;
        // Update messages read status locally
        state.messages.forEach(message => {
          if (!message.read) {
            message.read = true;
            message.readAt = new Date().toISOString();
          }
        });
      })
      .addCase(markMessagesAsRead.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  }
});

export const { 
  setSocketConnected, 
  addNewMessage, 
  setCurrentChat, 
  updateLastMessage,
  clearChatState,
  clearError
} = chatSlice.actions;

export default chatSlice.reducer;


