import { create } from 'zustand';
import api from '../utils/api';

const useBrandStore = create((set) => ({
  settings: null,
  darkMode: localStorage.getItem('darkMode') === 'true',

  fetchBrandSettings: async () => {
    try {
      const { data } = await api.get('/admin/brand');
      const s = data.data;
      set({ settings: s });

      // Apply CSS variables
      const root = document.documentElement;
      root.style.setProperty('--brand-primary', s.primaryColor);
      root.style.setProperty('--brand-accent', s.accentColor);
      root.style.setProperty('--brand-bg-light', s.bgLight);
      root.style.setProperty('--brand-bg-dark', s.bgDark);
      root.style.setProperty('--brand-surface-light', s.surfaceLight);
      root.style.setProperty('--brand-surface-dark', s.surfaceDark);
    } catch {
      // Use defaults — already set in CSS
    }
  },

  toggleDarkMode: () => {
    set((state) => {
      const newMode = !state.darkMode;
      localStorage.setItem('darkMode', newMode.toString());
      if (newMode) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      return { darkMode: newMode };
    });
  },

  initDarkMode: () => {
    const isDark = localStorage.getItem('darkMode') === 'true';
    if (isDark) {
      document.documentElement.classList.add('dark');
    }
    set({ darkMode: isDark });
  },
}));

export default useBrandStore;
