/**
 * src/api/api.js
 *
 * Central Axios instance — import this wherever you need to call
 * your Express/Node.js backend.
 *
 * Usage:
 *   import api from '../api/api';
 *   const { data } = await api.get('/hospitals');
 *   const { data } = await api.post('/appointments', payload);
 */

import axios from 'axios';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000/api',
  headers: { 'Content-Type': 'application/json' },
  timeout: 15000,
});

// ── Request interceptor — attach JWT token if present ──
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('omni_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ── Response interceptor — handle 401 globally ──
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('omni_token');
      window.location.href = '/login'; // redirect to login on token expiry
    }
    return Promise.reject(error);
  }
);

export default api;
