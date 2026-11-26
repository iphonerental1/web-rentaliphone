/**
 * AUTH API — terhubung ke endpoint backend `/api/v1/auth/*`.
 *   POST /api/v1/auth/login
 *   GET  /api/v1/auth/me
 *   PUT  /api/v1/auth/password
 */

import axiosClient from './axiosClient';
import { ROLES, STORAGE_KEYS } from '../constants';

const toFrontendAdmin = (admin) => ({
  id: admin.id,
  username: admin.username,
  email: admin.email,
  name: admin.name,
  fullName: admin.name,
  role: ROLES.ADMIN,
  createdAt: admin.createdAt,
});

export const authApi = {
  /**
   * POST /api/v1/auth/login
   * Mendukung format login(username, password) atau login({ username/email, password })
   */
  login: async (arg1, arg2) => {
    const username =
      typeof arg1 === 'object' && arg1 !== null
        ? String(arg1.username || arg1.email || '').trim()
        : String(arg1 || '').trim();
    const password =
      typeof arg1 === 'object' && arg1 !== null ? arg1.password : arg2;

    const res = await axiosClient.post('/auth/login', { username, password });
    const token = res.data?.token;
    const user = toFrontendAdmin(res.data?.admin || {});

    if (token) {
      localStorage.setItem(STORAGE_KEYS.accessToken, token);
      localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(user));
    }

    return {
      success: true,
      message: res.message || `Selamat datang, ${user.fullName}`,
      data: {
        accessToken: token,
        token,
        user,
      },
    };
  },

  /** GET /api/v1/auth/me */
  me: async () => {
    const res = await axiosClient.get('/auth/me');
    const user = toFrontendAdmin(res.data?.admin || {});
    localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(user));
    return { success: true, data: user };
  },

  /** PUT /api/v1/auth/password */
  updatePassword: async ({ oldPassword, newPassword }) => {
    return axiosClient.put('/auth/password', { oldPassword, newPassword });
  },

  /** Hapus sesi lokal admin */
  logout: async () => {
    localStorage.removeItem(STORAGE_KEYS.accessToken);
    localStorage.removeItem(STORAGE_KEYS.user);
    return { success: true, message: 'Berhasil keluar' };
  },
};
