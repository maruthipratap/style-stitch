import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { HiSparkles, HiOutlineSparkles, HiShoppingBag } from 'react-icons/hi';
import api from '../utils/api';
import TryOnViewer from '../components/TryOnViewer';
import LoadingSpinner from '../components/LoadingSpinner';

const SharedTryOn = () => {
  const { shareToken } = useParams();
  const [tryOn, setTryOn] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchShared = async () => {
      setLoading(true);
      try {
        const { data } = await api.get(`/tryon/share/${shareToken}`);
        setTryOn(data.data);
      } catch (err) {
        console.error('Failed to retrieve shared try-on:', err);
        setError('Shared try-on result not found or expired.');
      } finally {
        setLoading(false);
      }
    };
    fetchShared();
  }, [shareToken]);

  if (loading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center bg-brand-bg-light dark:bg-brand-bg-dark">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error || !tryOn) {
    return (
      <div className="max-w-md mx-auto text-center py-20 px-4 space-y-6">
        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto text-red-500 text-2xl font-bold">
          !
        </div>
        <h2 className="text-xl font-bold text-gray-950 dark:text-white">{error}</h2>
        <Link to="/" className="btn-primary py-2.5 px-6 text-sm font-semibold inline-block">
          Go to Homepage
        </Link>
      </div>
    );
  }

  const { selfieUrl, resultImageUrl, resultVideoUrl, productId } = tryOn;

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 space-y-8 text-center">
      {/* Header logo & teaser */}
      <div className="space-y-3">
        <div className="inline-flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-semibold bg-brand-primary/10 border border-brand-primary/20 text-brand-primary">
          <HiSparkles className="w-3.5 h-3.5 text-brand-primary animate-pulse" />
          <span>Shared Style Look from StyleStitch</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black font-heading text-gray-950 dark:text-white leading-tight">
          Check Out My Virtual Fitting!
        </h1>
        {productId && (
          <p className="text-xs text-brand-text-secondary">
            Outfit: <strong className="text-brand-primary">{productId.name}</strong> by <strong>{productId.brand}</strong>
          </p>
        )}
      </div>

      {/* Main interactive comparison slider */}
      <div className="bg-white dark:bg-brand-surface-dark border border-gray-150 dark:border-gray-800 rounded-3xl p-6 shadow-xl">
        <TryOnViewer
          selfieUrl={selfieUrl}
          resultImageUrl={resultImageUrl}
          resultVideoUrl={resultVideoUrl}
          product={productId}
        />
      </div>

      {/* Landing page call to action block */}
      <div className="bg-gradient-to-tr from-brand-primary/5 to-brand-accent/5 border border-gray-100 dark:border-gray-800 rounded-3xl p-8 space-y-6 max-w-xl mx-auto">
        <div className="space-y-2">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white">Want to see how clothes look on you?</h3>
          <p className="text-xs text-brand-text-secondary leading-relaxed">
            Create a free StyleStitch profile, upload a selfie, and try on any of our catalog jackets, tees, trousers, or dresses instantly!
          </p>
        </div>

        <div className="flex flex-col sm:flex-row justify-center gap-3">
          {productId && (
            <Link
              to={`/tryon?product=${productId._id || productId}`}
              className="btn-accent py-2.5 px-6 text-sm font-bold flex items-center justify-center gap-1.5 shadow-md shadow-brand-accent/20"
            >
              <HiOutlineSparkles className="w-4.5 h-4.5 animate-pulse text-white" />
              Try On This Garment
            </Link>
          )}
          <Link
            to="/register"
            className="btn-primary py-2.5 px-6 text-sm font-bold flex items-center justify-center"
          >
            Create Free Account
          </Link>
        </div>
      </div>
    </div>
  );
};

export default SharedTryOn;
