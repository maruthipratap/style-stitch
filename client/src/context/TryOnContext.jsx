import { create } from 'zustand';
import api from '../utils/api';

const useTryOnStore = create((set) => ({
  currentTryOn: null,
  history: [],
  loading: false,
  error: null,

  startTryOn: async (productId, pose = 'front') => {
    set({ loading: true, error: null });
    try {
      const { data } = await api.post('/tryon', { productId, pose, lightingMatch: true });
      set({ currentTryOn: data.data, loading: false });
      return data;
    } catch (err) {
      set({ error: err.message, loading: false });
      throw err;
    }
  },

  getTryOn: async (id) => {
    const { data } = await api.get(`/tryon/${id}`);
    set({ currentTryOn: data.data });
    return data;
  },

  getHistory: async (page = 1) => {
    const { data } = await api.get(`/tryon/user/history?page=${page}`);
    set({ history: data.data });
    return data;
  },

  shareTryOn: async (id) => {
    const { data } = await api.post(`/tryon/${id}/share`);
    return data;
  },

  clearCurrent: () => set({ currentTryOn: null, error: null }),
}));

export default useTryOnStore;
