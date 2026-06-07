import React, { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import useAuthStore from '../context/AuthContext';
import useCartStore from '../context/CartContext';
import DarkModeToggle from './DarkModeToggle';
import CreditBadge from './CreditBadge';

const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuthStore();
  const { items, setIsOpen: setCartOpen } = useCartStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  const totalCartItems = items.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
    { name: 'Collections', path: '/shop' },
    { name: 'Virtual Try-On', path: '/tryon' },
    { name: 'AI Stylist', path: '/stylist' },
  ];

  return (
    <>
      {/* ─── Desktop + Mobile Top Nav ─────────────────────────── */}
      <header
        className={`fixed top-0 w-full z-50 border-b transition-all duration-300 ${
          scrolled ? 'shadow-md' : 'shadow-sm'
        }`}
        style={{
          background: 'rgba(255, 248, 246, 0.7)',
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
          borderColor: 'rgba(108, 122, 119, 0.1)',
        }}
      >
        <nav className="flex justify-between items-center w-full px-5 md:px-20 py-4 max-w-[1440px] mx-auto">
          {/* Logo */}
          <Link to="/" className="font-heading text-headline-md tracking-tight" style={{ color: 'var(--brand-primary)' }}>
            StyleStitch
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `text-label-md transition-colors duration-300 ${
                    isActive
                      ? 'font-bold border-b-2'
                      : 'hover:opacity-80'
                  }`
                }
                style={({ isActive }) => ({
                  color: isActive ? 'var(--brand-primary)' : 'var(--stitch-on-surface-variant)',
                  borderColor: isActive ? 'var(--brand-primary)' : 'transparent',
                  paddingBottom: isActive ? '2px' : undefined,
                })}
              >
                {link.name}
              </NavLink>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            <CreditBadge />
            <DarkModeToggle />

            {/* Search */}
            <button
              className="material-symbols-outlined transition-colors hover:opacity-70"
              style={{ color: 'var(--stitch-on-surface-variant)', fontSize: '22px' }}
              aria-label="Search"
            >
              search
            </button>

            {/* Cart */}
            <button
              onClick={() => setCartOpen(true)}
              className="relative material-symbols-outlined transition-colors hover:opacity-70"
              style={{ color: 'var(--stitch-on-surface-variant)', fontSize: '22px' }}
              aria-label="Shopping Bag"
            >
              shopping_bag
              {totalCartItems > 0 && (
                <span
                  className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full text-white text-[10px] font-bold shadow-md animate-scale-in"
                  style={{ background: 'var(--brand-accent)' }}
                >
                  {totalCartItems}
                </span>
              )}
            </button>

            {/* Auth */}
            {isAuthenticated ? (
              <div className="relative">
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center gap-2 rounded-full hover:opacity-80 transition-all"
                >
                  <div className="w-9 h-9 rounded-full overflow-hidden border" style={{ borderColor: 'rgba(108, 122, 119, 0.2)' }}>
                    <img
                      src={user?.avatar || `https://api.dicebear.com/7.x/adventurer/svg?seed=${user?.name || 'User'}`}
                      alt={user?.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </button>

                {dropdownOpen && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setDropdownOpen(false)} />
                    <div
                      className="absolute right-0 mt-2 w-52 rounded-2xl border shadow-xl py-1 z-20 animate-slide-down"
                      style={{
                        background: 'var(--brand-surface-light)',
                        borderColor: 'rgba(108, 122, 119, 0.1)',
                      }}
                    >
                      <div className="px-4 py-3 border-b" style={{ borderColor: 'rgba(108, 122, 119, 0.1)' }}>
                        <p className="text-label-sm" style={{ color: 'var(--stitch-on-surface-variant)' }}>Logged in as</p>
                        <p className="text-label-md truncate" style={{ color: 'var(--stitch-on-surface)' }}>{user?.email}</p>
                      </div>
                      <Link
                        to="/profile"
                        onClick={() => setDropdownOpen(false)}
                        className="block px-4 py-2.5 text-body-md hover:opacity-70 transition-colors"
                        style={{ color: 'var(--stitch-on-surface)' }}
                      >
                        My Profile
                      </Link>
                      <Link
                        to="/closet"
                        onClick={() => setDropdownOpen(false)}
                        className="block px-4 py-2.5 text-body-md hover:opacity-70 transition-colors"
                        style={{ color: 'var(--stitch-on-surface)' }}
                      >
                        Digital Closet
                      </Link>
                      {user?.role === 'admin' && (
                        <Link
                          to="/admin"
                          onClick={() => setDropdownOpen(false)}
                          className="block px-4 py-2.5 text-body-md font-bold"
                          style={{ color: 'var(--brand-primary)' }}
                        >
                          Admin Dashboard
                        </Link>
                      )}
                      <button
                        onClick={handleLogout}
                        className="block w-full text-left px-4 py-2.5 text-body-md font-bold"
                        style={{ color: 'var(--brand-accent)' }}
                      >
                        Sign Out
                      </button>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <Link
                to="/login"
                className="hidden md:block px-6 py-2 rounded-full text-label-md text-white hover:-translate-y-0.5 transition-all active:scale-95 shadow-sm"
                style={{ background: 'var(--brand-primary)' }}
              >
                My Closet
              </Link>
            )}

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden material-symbols-outlined"
              style={{ color: 'var(--stitch-on-surface)', fontSize: '24px' }}
              aria-label="Menu"
            >
              {mobileMenuOpen ? 'close' : 'menu'}
            </button>
          </div>
        </nav>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div
            className="md:hidden border-t py-4 px-5 space-y-2 animate-slide-down"
            style={{
              background: 'var(--stitch-surface)',
              borderColor: 'rgba(108, 122, 119, 0.1)',
            }}
          >
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `block px-4 py-3 rounded-xl text-label-md transition-all ${
                    isActive ? 'font-bold' : ''
                  }`
                }
                style={({ isActive }) => ({
                  color: isActive ? 'var(--brand-primary)' : 'var(--stitch-on-surface-variant)',
                  background: isActive ? 'rgba(0, 184, 169, 0.1)' : 'transparent',
                })}
              >
                {link.name}
              </NavLink>
            ))}
            <hr style={{ borderColor: 'rgba(108, 122, 119, 0.1)' }} />
            {isAuthenticated ? (
              <div className="space-y-1">
                <div className="px-4 py-3 flex items-center gap-3">
                  <img
                    src={user?.avatar || `https://api.dicebear.com/7.x/adventurer/svg?seed=${user?.name || 'User'}`}
                    alt={user?.name}
                    className="w-10 h-10 rounded-full border object-cover"
                    style={{ borderColor: 'var(--brand-primary)' }}
                  />
                  <div>
                    <p className="font-bold text-body-md" style={{ color: 'var(--stitch-on-surface)' }}>{user?.name}</p>
                    <p className="text-label-sm truncate max-w-[180px]" style={{ color: 'var(--stitch-on-surface-variant)' }}>{user?.email}</p>
                  </div>
                </div>
                <Link to="/profile" onClick={() => setMobileMenuOpen(false)}
                  className="block px-4 py-3 rounded-xl text-body-md" style={{ color: 'var(--stitch-on-surface)' }}>
                  My Profile
                </Link>
                <Link to="/closet" onClick={() => setMobileMenuOpen(false)}
                  className="block px-4 py-3 rounded-xl text-body-md" style={{ color: 'var(--stitch-on-surface)' }}>
                  Digital Closet
                </Link>
                <button onClick={handleLogout}
                  className="block w-full text-left px-4 py-3 rounded-xl text-body-md font-bold" style={{ color: 'var(--brand-accent)' }}>
                  Sign Out
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2 pt-2">
                <Link to="/login" onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-3 rounded-xl text-center text-label-md" style={{ color: 'var(--brand-primary)' }}>
                  Log In
                </Link>
                <Link to="/register" onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-3 rounded-xl text-center text-label-md text-white" style={{ background: 'var(--brand-primary)' }}>
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        )}
      </header>

      {/* Spacer for fixed header */}
      <div className="h-[72px]" />

      {/* ─── Mobile Bottom Navigation (Stitch) ─────────────────── */}
      <nav
        className="md:hidden fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-4 pt-2 rounded-t-xl"
        style={{
          background: 'rgba(255, 248, 246, 0.8)',
          backdropFilter: 'blur(40px)',
          WebkitBackdropFilter: 'blur(40px)',
          borderTop: '1px solid rgba(108, 122, 119, 0.05)',
          boxShadow: '0 -20px 40px rgba(107, 95, 91, 0.08)',
        }}
      >
        <Link to="/" className="flex flex-col items-center justify-center rounded-full px-4 py-1 transition-all"
          style={{ color: 'var(--brand-primary)', background: 'rgba(0, 184, 169, 0.2)' }}>
          <span className="material-symbols-outlined filled" style={{ fontSize: '22px' }}>home</span>
          <span className="text-label-sm mt-1">Home</span>
        </Link>
        <Link to="/shop" className="flex flex-col items-center justify-center rounded-full px-2"
          style={{ color: 'rgba(60, 73, 71, 0.7)' }}>
          <span className="material-symbols-outlined" style={{ fontSize: '22px' }}>grid_view</span>
          <span className="text-label-sm mt-1">Browse</span>
        </Link>
        <Link to="/tryon" className="flex flex-col items-center justify-center rounded-full px-2"
          style={{ color: 'rgba(60, 73, 71, 0.7)' }}>
          <span className="material-symbols-outlined" style={{ fontSize: '22px' }}>auto_fix_high</span>
          <span className="text-label-sm mt-1">Try-On</span>
        </Link>
        <Link to="/closet" className="flex flex-col items-center justify-center rounded-full px-2"
          style={{ color: 'rgba(60, 73, 71, 0.7)' }}>
          <span className="material-symbols-outlined" style={{ fontSize: '22px' }}>checkroom</span>
          <span className="text-label-sm mt-1">Wardrobe</span>
        </Link>
      </nav>
    </>
  );
};

export default Navbar;
