import { create } from 'zustand';
import api from '../utils/api';

const useAuthStore = create((set, get) => ({
  user: null,
  isAuthenticated: false,
  loading: true,

  // Check if user is already logged in (on app load)
  checkAuth: async () => {
    try {
      const { data } = await api.get('/auth/me');
      set({ user: data.data, isAuthenticated: true, loading: false });
    } catch {
      set({ user: null, isAuthenticated: false, loading: false });
    }
  },

  register: async (name, email, password) => {
    const { data } = await api.post('/auth/register', { name, email, password });
    set({ user: data.data, isAuthenticated: true });
    return data;
  },

  login: async (email, password) => {
    const { data } = await api.post('/auth/login', { email, password });
    set({ user: data.data, isAuthenticated: true });
    return data;
  },

  logout: async () => {
    await api.post('/auth/logout');
    set({ user: null, isAuthenticated: false });
  },

  updateProfile: async (profileData) => {
    const { data } = await api.put('/auth/profile', profileData);
    set({ user: data.data });
    return data;
  },

  uploadSelfie: async (file) => {
    const formData = new FormData();
    formData.append('selfie', file);
    const { data } = await api.post('/auth/selfie', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    // Update user's selfie URL
    const currentUser = get().user;
    set({ user: { ...currentUser, selfieUrl: data.data.selfieUrl } });
    return data;
  },
}));

export default useAuthStore;
