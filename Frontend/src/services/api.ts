// services/api.ts
import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token interceptor
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const chatbotAPI = {
  sendMessage: async (message: string, userId: string) => {
    const response = await api.post('/chat', {
      user_id: userId,
      message: message,
      role: 'user'
    });
    return response.data;
  },
  
  getChatHistory: async (userId: string, limit = 50) => {
    const response = await api.get(`/chat/history/${userId}?limit=${limit}`);
    return response.data.messages;
  }
};

// Alias used by ChatbotPage — preserves existing import and call signature
export const chatAPI = {
  sendMessage: async (message: string) => chatbotAPI.sendMessage(message, '1'),
};

export const trackingAPI = {
  logSmoking: async (logData: any) => {
    const response = await api.post('/api/tracking/log', logData);
    return response.data;
  },
  
  logCraving: async (logData: any) => {
    const response = await api.post('/api/tracking/craving', logData);
    return response.data;
  },
  
  getSmokingLogs: async (limit = 50) => {
    const response = await api.get(`/api/tracking/logs?limit=${limit}`);
    return response.data;
  },
  
  getProgress: async (userId: string) => {
    const response = await api.get(`/api/tracking/progress?user_id=${userId}`);
    return response.data;
  }
};

export const authAPI = {
  login: async (username: string, password: string) => {
    const formData = new FormData();
    formData.append('username', username);
    formData.append('password', password);
    const response = await api.post('/api/users/token', formData);
    return response.data;
  },
  
  register: async (userData: any) => {
    const response = await api.post('/api/users/register', userData);
    return response.data;
  }
};
