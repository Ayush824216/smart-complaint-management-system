// src/services/api.js
// Centralized Axios instance for all API calls

import axios from 'axios';

// Base URL — change this when deploying to Render
const API_BASE = process.env.REACT_APP_API_URL || 'https://employee-backend-8ere.onrender.com';

// Create Axios instance with base URL
const api = axios.create({
  baseURL: API_BASE,
});

// Attach JWT token to every request automatically
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
