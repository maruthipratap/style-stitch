import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { HiMail, HiLockClosed, HiOutlineSparkles, HiSparkles } from 'react-icons/hi';
import { toast } from 'react-hot-toast';
import useAuthStore from '../context/AuthContext';

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuthStore();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  // Determine redirect URL
  const from = location.state?.from?.pathname || new URLSearchParams(location.search).get('redirect') || '/';

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      return toast.error('Please fill in all details.');
    }

    setLoading(true);
    try {
      await login(email, password);
      toast.success('Welcome back to StyleStitch!');
      navigate(from, { replace: true });
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || 'Login failed. Invalid credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-mesh px-4">
      <div className="w-full max-w-md bg-white dark:bg-brand-surface-dark border border-gray-100 dark:border-gray-800 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
        {/* Soft floating background light */}
        <div className="absolute -top-12 -left-12 w-28 h-28 bg-brand-primary/10 rounded-full blur-xl pointer-events-none" />

        <div className="text-center space-y-2 relative z-10 mb-8">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-primary to-brand-accent flex items-center justify-center text-white shadow-md mx-auto">
            <HiSparkles className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-2xl font-black font-heading text-gray-950 dark:text-white leading-tight">
            Welcome Back
          </h1>
          <p className="text-xs text-brand-text-secondary">
            Log in to access your digital fitting room.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4 relative z-10">
          {/* Email input */}
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-brand-text-secondary uppercase">Email Address</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                <HiMail className="w-4.5 h-4.5" />
              </span>
              <input
                type="email"
                placeholder="yourname@domain.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input-field pl-10 text-xs py-2.5 shadow-xs"
                required
              />
            </div>
          </div>

          {/* Password input */}
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-brand-text-secondary uppercase">Password</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                <HiLockClosed className="w-4.5 h-4.5" />
              </span>
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input-field pl-10 text-xs py-2.5 shadow-xs"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full btn-primary py-3 rounded-xl font-bold text-sm shadow-md mt-6"
          >
            {loading ? 'Logging you in...' : 'Sign In'}
          </button>
        </form>

        <div className="text-center text-xs font-semibold text-brand-text-secondary mt-6 border-t border-gray-100 dark:border-gray-800 pt-4 relative z-10">
          Don't have an account?{' '}
          <Link to={`/register?redirect=${from}`} className="text-brand-primary font-bold hover:underline">
            Register for Free
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
