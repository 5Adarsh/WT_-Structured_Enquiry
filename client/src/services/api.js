import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Property API functions
export const propertyAPI = {
  // Get all properties
  getAll: () => api.get('/properties'),

  // Get property by ID
  getById: (id) => api.get(`/properties/${id}`),

  // Create new property
  create: (data) => api.post('/properties', data),

  // Update property
  update: (id, data) => api.put(`/properties/${id}`, data),

  // Delete property
  delete: (id) => api.delete(`/properties/${id}`),
};

export default api;
