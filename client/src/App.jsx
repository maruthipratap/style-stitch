import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

// Stores
import useAuthStore from './context/AuthContext';
import useBrandStore from './context/BrandContext';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import ProtectedRoute from './components/ProtectedRoute';
import AdminRoute from './components/AdminRoute';

// Pages
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import TryOn from './pages/TryOn';
import Closet from './pages/Closet';
import AIStylist from './pages/AIStylist';
import Profile from './pages/Profile';
import Cart from './pages/Cart';
import AdminDashboard from './pages/AdminDashboard';
import Login from './pages/Login';
import Register from './pages/Register';
import SharedTryOn from './pages/SharedTryOn';
import OrderConfirmed from './pages/OrderConfirmed';
import TrackStitch from './pages/TrackStitch';
import Unboxing from './pages/Unboxing';
import MobileAR from './pages/MobileAR';
import MerchantConsole from './pages/MerchantConsole';

function App() {
  const { checkAuth } = useAuthStore();
  const { initDarkMode, fetchBrandSettings } = useBrandStore();

  useEffect(() => {
    // Check authentication on app load
    checkAuth();
    // Initialize dark/light mode from localStorage
    initDarkMode();
    // Load custom dynamic brand color settings
    fetchBrandSettings();
  }, []);

  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-brand-bg-light dark:bg-brand-bg-dark text-gray-900 dark:text-gray-100 transition-colors duration-300">
        {/* Global sticky navigation header */}
        <Navbar />

        {/* Main Content Router panel */}
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/products/:id" element={<ProductDetail />} />
            
            {/* Authenticated guards */}
            <Route 
              path="/tryon" 
              element={
                <ProtectedRoute>
                  <TryOn />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/closet" 
              element={
                <ProtectedRoute>
                  <Closet />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/stylist" 
              element={
                <ProtectedRoute>
                  <AIStylist />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/profile" 
              element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/order-confirmed" 
              element={
                <ProtectedRoute>
                  <OrderConfirmed />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/track" 
              element={
                <ProtectedRoute>
                  <TrackStitch />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/unboxing" 
              element={
                <ProtectedRoute>
                  <Unboxing />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/ar-mirror" 
              element={
                <ProtectedRoute>
                  <MobileAR />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/merchant" 
              element={
                <ProtectedRoute>
                  <MerchantConsole />
                </ProtectedRoute>
              } 
            />
            
            {/* Admin only guard */}
            <Route 
              path="/admin" 
              element={
                <AdminRoute>
                  <AdminDashboard />
                </AdminRoute>
              } 
            />

            {/* Public/Auth routes */}
            <Route path="/cart" element={<Cart />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/tryon/share/:shareToken" element={<SharedTryOn />} />

            {/* Fallback redirect */}
            <Route path="*" element={<Home />} />
          </Routes>
        </main>

        {/* Global footer layout */}
        <Footer />

        {/* Slidable Cart overlay drawer */}
        <CartDrawer />

        {/* React Hot Toast Notifications portal */}
        <Toaster 
          position="bottom-right"
          toastOptions={{
            duration: 3500,
            style: {
              background: 'var(--brand-surface-light, #FFFFFF)',
              color: 'var(--brand-text-primary, #1A1A1A)',
              borderRadius: '1rem',
              border: '1px solid rgba(0, 0, 0, 0.05)',
              fontSize: '13px',
              fontWeight: '600',
              boxShadow: '0 10px 30px rgba(0,0,0,0.08)',
            },
            success: {
              iconTheme: {
                primary: '#00B8A9',
                secondary: '#FFFFFF',
              },
            },
            error: {
              iconTheme: {
                primary: '#FF6B5E',
                secondary: '#FFFFFF',
              },
            },
          }}
        />
      </div>
    </BrowserRouter>
  );
}

export default App;
