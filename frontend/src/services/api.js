// frontend/src/services/api.js
import axios from 'axios';

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Profile APIs
export const profileAPI = {
  // Save new user profile
  saveProfile: (profileData) => api.post('/api/profile', profileData),
  
  // Get profile by ID
  getProfile: (profileId) => api.get(`/api/profile/${profileId}`),
  
  // Get all profiles
  getAllProfiles: () => api.get('/api/profile'),
  
  // Update profile
  updateProfile: (profileId, updatedData) => api.put(`/api/profile/${profileId}`, updatedData),
  
  // Delete profile
  deleteProfile: (profileId) => api.delete(`/api/profile/${profileId}`),
};

export default api;