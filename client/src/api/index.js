import axios from 'axios';
import { auth } from '../config/firebase';

// Base API instance
const api = axios.create({
  baseURL: '/api',
});

/**
 * Axios request interceptor.
 * Gets a fresh Firebase ID token before every request.
 * If the user is not logged in, no Authorization header is sent
 * (public routes work fine; protected routes will get 401 from server).
 */
api.interceptors.request.use(
  async (config) => {
    const currentUser = auth.currentUser;
    if (currentUser) {
      // getIdToken(true) forces a refresh if the token is expired (>1h)
      const token = await currentUser.getIdToken(/* forceRefresh */ false);
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ── API endpoints ──────────────────────────────────────────────────────────────

export const projectService = {
  getAll: () => api.get('/projects'),
  getById: (id) => api.get(`/projects/${id}`),
  create: (data) => api.post('/projects', data, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
  update: (id, data) => api.put(`/projects/${id}`, data, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
  delete: (id) => api.delete(`/projects/${id}`),
};

export const contactService = {
  submit: (data) => api.post('/contact', data),
  getAll: () => api.get('/contact'), // Admin only
};

// adminService.login removed — use Firebase signInWithEmailAndPassword directly

export default api;
