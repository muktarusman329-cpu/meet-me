import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const getAuthHeader = () => {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

// Auth APIs
export const authAPI = {
  register: (data) => axios.post(`${API_URL}/auth/register`, data),
  login: (data) => axios.post(`${API_URL}/auth/login`, data),
};

// User APIs
export const userAPI = {
  getAllUsers: () =>
    axios.get(`${API_URL}/users`, { headers: getAuthHeader() }),
  getUserById: (userId) =>
    axios.get(`${API_URL}/users/${userId}`, { headers: getAuthHeader() }),
  searchUsers: (query) =>
    axios.get(`${API_URL}/users/search?query=${query}`, {
      headers: getAuthHeader(),
    }),
  updateProfile: (data) =>
    axios.put(`${API_URL}/users/profile`, data, { headers: getAuthHeader() }),
  updateStatus: (status) =>
    axios.put(`${API_URL}/users/status`, { status }, { headers: getAuthHeader() }),
};

// Conversation APIs
export const conversationAPI = {
  getAll: () =>
    axios.get(`${API_URL}/conversations`, { headers: getAuthHeader() }),
  createOrGet: (participantId) =>
    axios.post(
      `${API_URL}/conversations/create`,
      { participantId },
      { headers: getAuthHeader() }
    ),
  getMessages: (conversationId, page = 1, limit = 20) =>
    axios.get(`${API_URL}/conversations/${conversationId}/messages?page=${page}&limit=${limit}`, {
      headers: getAuthHeader(),
    }),
  delete: (conversationId) =>
    axios.delete(`${API_URL}/conversations/${conversationId}`, {
      headers: getAuthHeader(),
    }),
};

// Message APIs
export const messageAPI = {
  send: (data) =>
    axios.post(`${API_URL}/messages/send`, data, { headers: getAuthHeader() }),
  edit: (messageId, content) =>
    axios.put(`${API_URL}/messages/${messageId}`, { content }, { headers: getAuthHeader() }),
  delete: (messageId) =>
    axios.delete(`${API_URL}/messages/${messageId}`, { headers: getAuthHeader() }),
  markAsRead: (messageId) =>
    axios.put(`${API_URL}/messages/${messageId}/read`, {}, { headers: getAuthHeader() }),
  addReaction: (messageId, emoji) =>
    axios.put(
      `${API_URL}/messages/${messageId}/reaction`,
      { emoji },
      { headers: getAuthHeader() }
    ),
};

export default axios;
