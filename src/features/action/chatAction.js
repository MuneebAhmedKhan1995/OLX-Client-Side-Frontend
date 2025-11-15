import { createAsyncThunk } from '@reduxjs/toolkit';

// Get or create chat
export const getOrCreateChat = createAsyncThunk(
  'chat/getOrCreateChat',
  async (productId, { rejectWithValue }) => {
    try {
      // ✅ Absolute URL use karo like other actions
      const response = await fetch(`https://olx-client-side-backend.vercel.app/api/chat/product/${productId}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json'
        },
        credentials: 'include' // ✅ Cookies include karo
      });

      if (!response.ok) {
        const errorData = await response.json();
        return rejectWithValue(errorData);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to start chat');
    }
  }
);

// Get user chats
export const getUserChats = createAsyncThunk(
  'chat/getUserChats',
  async (_, { rejectWithValue }) => {
    try {
      // ✅ Absolute URL use karo
      const response = await fetch('https://olx-client-side-backend.vercel.app/api/chat/my-chats', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json'
        },
        credentials: 'include' // ✅ Cookies include karo
      });

      if (!response.ok) {
        const errorData = await response.json();
        return rejectWithValue(errorData);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to fetch chats');
    }
  }
);

// Get chat messages
export const getChatMessages = createAsyncThunk(
  'chat/getChatMessages',
  async (chatId, { rejectWithValue }) => {
    try {
      // ✅ Absolute URL use karo
      const response = await fetch(`https://olx-client-side-backend.vercel.app/api/chat/messages/${chatId}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json'
        },
        credentials: 'include' // ✅ Cookies include karo
      });

      if (!response.ok) {
        const errorData = await response.json();
        return rejectWithValue(errorData);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to fetch messages');
    }
  }
);

// Mark messages as read
export const markMessagesAsRead = createAsyncThunk(
  'chat/markMessagesAsRead',
  async (chatId, { rejectWithValue }) => {
    try {
      // ✅ Absolute URL use karo
      const response = await fetch(`https://olx-client-side-backend.vercel.app/api/chat/messages/${chatId}/read`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        credentials: 'include' // ✅ Cookies include karo
      });

      if (!response.ok) {
        const errorData = await response.json();
        return rejectWithValue(errorData);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to mark messages as read');
    }
  }
);