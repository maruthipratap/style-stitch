import React from 'react';
import { HiSun, HiMoon } from 'react-icons/hi';
import useBrandStore from '../context/BrandContext';

const DarkModeToggle = () => {
  const { darkMode, toggleDarkMode } = useBrandStore();

  return (
    <button
      onClick={toggleDarkMode}
      className="p-2 rounded-xl bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-brand-primary"
      aria-label="Toggle Dark Mode"
    >
      {darkMode ? (
        <HiSun className="w-5 h-5 text-amber-400 animate-spin-slow" />
      ) : (
        <HiMoon className="w-5 h-5 text-indigo-600 hover:text-indigo-700" />
      )}
    </button>
  );
};

export default DarkModeToggle;
