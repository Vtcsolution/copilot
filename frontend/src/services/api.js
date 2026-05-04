// frontend/src/services/api.js
import axios from 'axios';

// API Base URL - change this when deploying
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // 10 seconds timeout
});

// Request interceptor (add loading, auth tokens, etc.)
apiClient.interceptors.request.use(
  (config) => {
    console.log(`📤 ${config.method.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    console.error('Request Error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor (handle errors globally)
apiClient.interceptors.response.use(
  (response) => {
    console.log(`📥 ${response.status} ${response.config.url}`);
    return response;
  },
  (error) => {
    if (error.response) {
      // Server responded with error status
      console.error('API Error:', error.response.data);
      throw error;
    } else if (error.request) {
      // Request sent but no response
      console.error('Network Error:', error.message);
      throw new Error('Cannot connect to server. Please check if backend is running.');
    } else {
      // Something else happened
      console.error('Error:', error.message);
      throw error;
    }
  }
);

// API Service Methods
const api = {
  // Save new user profile
  saveProfile: async (profileData) => {
    try {
      const response = await apiClient.post('/profile', profileData);
      return response;
    } catch (error) {
      throw error.response?.data || error;
    }
  },
  
  // Get profile by ID
  getProfile: async (profileId) => {
    try {
      const response = await apiClient.get(`/profile/${profileId}`);
      return response;
    } catch (error) {
      throw error.response?.data || error;
    }
  },
  
  // Get all profiles (for admin/testing)
  getAllProfiles: async () => {
    try {
      const response = await apiClient.get('/profile');
      return response;
    } catch (error) {
      throw error.response?.data || error;
    }
  },
  
  // Update profile
  updateProfile: async (profileId, updatedData) => {
    try {
      const response = await apiClient.put(`/profile/${profileId}`, updatedData);
      return response;
    } catch (error) {
      throw error.response?.data || error;
    }
  },
  
  // Delete profile
  deleteProfile: async (profileId) => {
    try {
      const response = await apiClient.delete(`/profile/${profileId}`);
      return response;
    } catch (error) {
      throw error.response?.data || error;
    }
  }
};

export default api;