import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { HiMenu, HiX, HiShoppingCart, HiChevronDown, HiSparkles } from 'react-icons/hi';
import useAuthStore from '../context/AuthContext';
import useCartStore from '../context/CartContext';
import DarkModeToggle from './DarkModeToggle';
import CreditBadge from './CreditBadge';

const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuthStore();
  const { items, setIsOpen: setCartOpen } = useCartStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const navigate = useNavigate();

  const totalCartItems = items.reduce((sum, item) => sum + item.quantity, 0);

  const handleLogout = async () => {
    try {
      await logout();
      setDropdownOpen(false);
      navigate('/');
    } catch (err) {
      console.error('Logout failed:', err);
    }
  };

  const navLinks = [
    { name: 'Shop', path: '/shop' },
    { name: 'Virtual Try-On', path: '/tryon' },
    { name: 'My Closet', path: '/closet' },
    { name: 'AI Stylist', path: '/stylist' },
  ];

  return (
    <nav className="sticky top-0 z-40 w-full backdrop-blur-md bg-white/75 dark:bg-brand-bg-dark/75 border-b border-gray-100 dark:border-gray-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo & Brand */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-brand-primary to-brand-accent flex items-center justify-center text-white shadow-md shadow-brand-primary/25">
                <HiSparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-black tracking-tight text-gradient font-heading">
                StyleStitch
              </span>
            </Link>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `text-sm font-semibold tracking-wide transition-colors ${
                    isActive
                      ? 'text-brand-primary font-bold'
                      : 'text-brand-text-primary/70 dark:text-gray-300 hover:text-brand-primary dark:hover:text-brand-primary'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>

          {/* User actions */}
          <div className="hidden md:flex items-center space-x-4">
            <CreditBadge />
            <DarkModeToggle />

            {/* Shopping Cart Trigger */}
            <button
              onClick={() => setCartOpen(true)}
              className="relative p-2 rounded-xl text-brand-text-primary/80 dark:text-gray-300 hover:text-brand-primary dark:hover:text-brand-primary hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-300"
            >
              <HiShoppingCart className="w-6 h-6" />
              {totalCartItems > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-brand-accent text-white text-[10px] font-bold shadow-md shadow-brand-accent/25 animate-scale-in">
                  {totalCartItems}
                </span>
              )}
            </button>

            {/* Auth Dropdown / Buttons */}
            {isAuthenticated ? (
              <div className="relative">
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center space-x-2 p-1.5 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-300 text-sm font-semibold"
                >
                  <img
                    src={user?.avatar || `https://api.dicebear.com/7.x/adventurer/svg?seed=${user?.name || 'User'}`}
                    alt={user?.name}
                    className="w-8 h-8 rounded-full border-2 border-brand-primary bg-white object-cover"
                  />
                  <span className="max-w-[100px] truncate text-gray-700 dark:text-gray-200">
                    {user?.name}
                  </span>
                  <HiChevronDown className="w-4 h-4 text-gray-500" />
                </button>

                {dropdownOpen && (
                  <>
                    <div
                      className="fixed inset-0 z-10"
                      onClick={() => setDropdownOpen(false)}
                    />
                    <div className="absolute right-0 mt-2 w-48 rounded-xl bg-white dark:bg-brand-surface-dark border border-gray-100 dark:border-gray-800 shadow-xl py-1 z-20 animate-slide-down">
                      <div className="px-4 py-2 border-b border-gray-100 dark:border-gray-800">
                        <p className="text-xs text-brand-text-secondary">Logged in as</p>
                        <p className="text-sm font-bold truncate text-gray-900 dark:text-white">
                          {user?.email}
                        </p>
                      </div>
                      <Link
                        to="/profile"
                        onClick={() => setDropdownOpen(false)}
                        className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 font-medium"
                      >
                        My Profile
                      </Link>
                      <Link
                        to="/closet"
                        onClick={() => setDropdownOpen(false)}
                        className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 font-medium"
                      >
                        Digital Closet
                      </Link>
                      {user?.role === 'admin' && (
                        <Link
                          to="/admin"
                          onClick={() => setDropdownOpen(false)}
                          className="block px-4 py-2 text-sm text-brand-primary hover:bg-gray-100 dark:hover:bg-gray-800 font-bold"
                        >
                          Admin Dashboard
                        </Link>
                      )}
                      <button
                        onClick={handleLogout}
                        className="block w-full text-left px-4 py-2 text-sm text-brand-accent hover:bg-gray-100 dark:hover:bg-gray-800 font-bold"
                      >
                        Sign Out
                      </button>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <Link
                  to="/login"
                  className="px-4 py-2 rounded-xl text-sm font-semibold text-brand-primary hover:bg-brand-primary/10 transition-all duration-300"
                >
                  Log In
                </Link>
                <Link
                  to="/register"
                  className="btn-primary text-xs px-4 py-2 shadow-sm"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center md:hidden space-x-3">
            <CreditBadge />
            <DarkModeToggle />
            <button
              onClick={() => setCartOpen(true)}
              className="relative p-1.5 rounded-lg text-gray-700 dark:text-gray-300"
            >
              <HiShoppingCart className="w-6 h-6" />
              {totalCartItems > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-brand-accent text-white text-[9px] font-bold">
                  {totalCartItems}
                </span>
              )}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              {mobileMenuOpen ? <HiX className="w-6 h-6" /> : <HiMenu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-gray-100 dark:border-gray-800 bg-white dark:bg-brand-bg-dark transition-colors duration-300 py-3 px-4 space-y-2">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) =>
                `block px-3 py-2 rounded-xl text-base font-semibold transition-colors ${
                  isActive
                    ? 'bg-brand-primary/10 text-brand-primary'
                    : 'text-brand-text-primary/70 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-brand-primary'
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
          <hr className="border-gray-100 dark:border-gray-800 my-2" />
          {isAuthenticated ? (
            <div className="space-y-1">
              <div className="px-3 py-2 flex items-center space-x-3">
                <img
                  src={user?.avatar || `https://api.dicebear.com/7.x/adventurer/svg?seed=${user?.name || 'User'}`}
                  alt={user?.name}
                  className="w-10 h-10 rounded-full border border-brand-primary bg-white object-cover"
                />
                <div>
                  <h4 className="font-bold text-gray-900 dark:text-white leading-tight">{user?.name}</h4>
                  <p className="text-xs text-brand-text-secondary truncate max-w-[180px]">{user?.email}</p>
                </div>
              </div>
              <Link
                to="/profile"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-xl text-base font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800"
              >
                My Profile
              </Link>
              <Link
                to="/closet"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-xl text-base font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800"
              >
                Digital Closet
              </Link>
              {user?.role === 'admin' && (
                <Link
                  to="/admin"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-xl text-base font-bold text-brand-primary hover:bg-gray-50 dark:hover:bg-gray-800"
                >
                  Admin Dashboard
                </Link>
              )}
              <button
                onClick={handleLogout}
                className="block w-full text-left px-3 py-2 rounded-xl text-base font-bold text-brand-accent hover:bg-gray-50 dark:hover:bg-gray-800"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-2 pt-2">
              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 rounded-xl text-center text-sm font-semibold text-brand-primary hover:bg-brand-primary/10 transition-all duration-300"
              >
                Log In
              </Link>
              <Link
                to="/register"
                onClick={() => setMobileMenuOpen(false)}
                className="btn-primary text-center text-sm py-2.5 shadow-sm"
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
