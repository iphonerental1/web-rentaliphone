import axios from 'axios';
import { STORAGE_KEYS } from '../constants';

/**
 * Axios instance terpusat untuk komunikasi dengan REST API backend iRent.
 * Base URL diambil dari VITE_API_URL (default: http://localhost:5000/api/v1).
 */
const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000,
});

// Request interceptor: sisipkan JWT access token
axiosClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem(STORAGE_KEYS.accessToken);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor: normalisasi error & handle 401
axiosClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const status = error.response?.status;
    const isLoginRequest = error.config?.url?.includes('/auth/login');

    if (status === 401 && !isLoginRequest) {
      localStorage.removeItem(STORAGE_KEYS.accessToken);
      localStorage.removeItem(STORAGE_KEYS.user);
    }

    const message =
      error.response?.data?.message ||
      (error.code === 'ERR_NETWORK'
        ? 'Tidak dapat terhubung ke server backend. Pastikan backend berjalan di http://localhost:5000.'
        : error.message || 'Terjadi kesalahan pada server.');

    const normalized = new Error(message);
    normalized.status = status;
    normalized.data = error.response?.data;
    return Promise.reject(normalized);
  }
);

export default axiosClient;
