import React, { useState, useEffect } from 'react';
import { useSearchParams, Link, useNavigate } from 'react-router-dom';
import { HiSparkles, HiChevronRight, HiOutlineSparkles, HiCamera, HiUpload } from 'react-icons/hi';
import { toast } from 'react-hot-toast';
import useAuthStore from '../context/AuthContext';
import useTryOnStore from '../context/TryOnContext';
import api from '../utils/api';
import SelfieUploader from '../components/SelfieUploader';
import TryOnViewer from '../components/TryOnViewer';
import LoadingSpinner from '../components/LoadingSpinner';
import Modal from '../components/Modal';

const TryOn = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user, isAuthenticated, uploadSelfie } = useAuthStore();
  const { startTryOn, currentTryOn, loading, error, clearCurrent } = useTryOnStore();

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selfieModalOpen, setSelfieModalOpen] = useState(false);
  const [catalogModalOpen, setCatalogModalOpen] = useState(false);
  const [catalogProducts, setCatalogProducts] = useState([]);
  const [catalogLoading, setCatalogLoading] = useState(false);

  // Read product ID from query parameter
  const queryProductId = searchParams.get('product');

  useEffect(() => {
    // If user is not authenticated, save intent and redirect
    if (!isAuthenticated) {
      toast.error('Please log in or sign up to use the AI Virtual Try-On Fitting Room.');
      navigate('/login?redirect=/tryon');
      return;
    }

    const loadQueryProduct = async () => {
      if (queryProductId) {
        try {
          const { data } = await api.get(`/products/${queryProductId}`);
          setSelectedProduct(data.data);
        } catch (err) {
          console.error('Failed to load query product:', err);
        }
      }
    };
    loadQueryProduct();
  }, [queryProductId, isAuthenticated, navigate]);

  // Load catalog list for selection modal
  const openCatalog = async () => {
    setCatalogModalOpen(true);
    setCatalogLoading(true);
    try {
      const { data } = await api.get('/products?tryOnCompatible=true');
      setCatalogProducts(data.data || []);
    } catch (err) {
      console.error('Failed to load catalog:', err);
      toast.error('Failed to load products list.');
    } finally {
      setCatalogLoading(false);
    }
  };

  const handleSelfieUpload = async (file) => {
    try {
      await uploadSelfie(file);
      setSelfieModalOpen(false);
    } catch (err) {
      console.error('Selfie upload failed:', err);
      throw err;
    }
  };

  const handleTriggerTryOn = async () => {
    if (!user?.selfieUrl) {
      setSelfieModalOpen(true);
      toast.error('Please upload a selfie photo first.');
      return;
    }
    if (!selectedProduct) {
      openCatalog();
      toast.error('Please select a garment to try on.');
      return;
    }

    try {
      await startTryOn(selectedProduct._id);
      toast.success('Try-on render completed!');
    } catch (err) {
      console.error('Try-on failed:', err);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Page Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <h1 className="text-3xl sm:text-4xl font-black font-heading text-gray-950 dark:text-white leading-none">
          AI Fitting Room
        </h1>
        <p className="text-sm text-brand-text-secondary">
          Upload your portrait, choose an outfit, and see how it fits you instantly using deep generative models.
        </p>
      </div>

      {currentTryOn ? (
        /* Results View */
        <div className="space-y-6">
          <div className="text-center">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center justify-center gap-2">
              <HiSparkles className="text-brand-primary animate-pulse" />
              Your Fitting Result
            </h2>
          </div>
          <TryOnViewer
            selfieUrl={user?.selfieUrl}
            resultImageUrl={currentTryOn.resultImageUrl}
            resultVideoUrl={currentTryOn.resultVideoUrl}
            product={selectedProduct}
            onReset={() => {
              clearCurrent();
            }}
          />
        </div>
      ) : loading ? (
        /* Dynamic Loading State */
        <div className="max-w-md mx-auto bg-white dark:bg-brand-surface-dark border border-gray-100 dark:border-gray-800 rounded-3xl p-8 shadow-xl text-center space-y-6">
          <LoadingSpinner size="lg" />
          <div className="space-y-2">
            <h3 className="font-bold text-gray-900 dark:text-white text-base">Running AI Try-On Engine</h3>
            <div className="space-y-1.5 text-xs text-brand-text-secondary max-w-[280px] mx-auto">
              <p className="animate-pulse">✨ Calibrating body avatar shapes...</p>
              <p className="text-gray-400">✨ Aligning garment seam lines...</p>
              <p className="text-gray-400">✨ Lighting and shading correction...</p>
            </div>
          </div>
        </div>
      ) : (
        /* Preparation Editor View */
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
          {/* Left Panel: The Model/Selfie */}
          <div className="md:col-span-6 flex flex-col justify-between bg-white dark:bg-brand-surface-dark border border-gray-100 dark:border-gray-800 p-6 rounded-3xl shadow-xl min-h-[400px]">
            <div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
                Step 1: Your Selfie
              </h3>
              <p className="text-xs text-brand-text-secondary">
                This image will act as your virtual fitting avatar.
              </p>
            </div>

            <div className="flex-1 my-6 flex flex-col items-center justify-center">
              {user?.selfieUrl ? (
                <div className="relative aspect-[3/4] w-56 rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-800 shadow-md">
                  <img src={user.selfieUrl} alt="Selfie avatar" className="w-full h-full object-cover" />
                  <button
                    onClick={() => setSelfieModalOpen(true)}
                    className="absolute bottom-3 right-3 bg-black/60 text-white backdrop-blur-xs px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1 hover:bg-black/80 transition-colors"
                  >
                    <HiCamera className="w-3.5 h-3.5" />
                    Change
                  </button>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center p-8 text-center border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-2xl w-full max-w-[280px] aspect-[3/4] bg-gray-50 dark:bg-brand-bg-dark">
                  <span className="text-4xl mb-3">📸</span>
                  <p className="text-sm font-bold text-gray-900 dark:text-white">No selfie uploaded</p>
                  <p className="text-xs text-brand-text-secondary mt-1">
                    Upload a portrait to start trying on outfits.
                  </p>
                  <button
                    onClick={() => setSelfieModalOpen(true)}
                    className="btn-primary text-xs py-2 px-4 mt-4"
                  >
                    Set Fitting Portrait
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Right Panel: Selected Garment */}
          <div className="md:col-span-6 flex flex-col justify-between bg-white dark:bg-brand-surface-dark border border-gray-100 dark:border-gray-800 p-6 rounded-3xl shadow-xl min-h-[400px]">
            <div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
                Step 2: Choose Garment
              </h3>
              <p className="text-xs text-brand-text-secondary">
                Select any compatible top, bottom, or dress from our catalog.
              </p>
            </div>

            <div className="flex-1 my-6 flex flex-col items-center justify-center">
              {selectedProduct ? (
                <div className="flex flex-col items-center space-y-4">
                  <div className="relative aspect-[3/4] w-48 rounded-2xl overflow-hidden border border-gray-150 dark:border-gray-800 shadow-md">
                    <img
                      src={selectedProduct.images?.[0]?.url || selectedProduct.images?.[0] || 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=400&q=80'}
                      alt={selectedProduct.name}
                      className="w-full h-full object-cover"
                    />
                    <button
                      onClick={openCatalog}
                      className="absolute bottom-3 right-3 bg-black/60 text-white backdrop-blur-xs px-3 py-1.5 rounded-xl text-xs font-bold hover:bg-black/80 transition-colors"
                    >
                      Change Look
                    </button>
                  </div>
                  <div className="text-center">
                    <h4 className="font-bold text-sm text-gray-900 dark:text-white line-clamp-1">{selectedProduct.name}</h4>
                    <p className="text-xs text-brand-primary font-bold mt-0.5">{selectedProduct.brand} • ₹{selectedProduct.price}</p>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center p-8 text-center border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-2xl w-full max-w-[280px] aspect-[3/4] bg-gray-50 dark:bg-brand-bg-dark">
                  <span className="text-4xl mb-3">👗</span>
                  <p className="text-sm font-bold text-gray-900 dark:text-white">No garment selected</p>
                  <p className="text-xs text-brand-text-secondary mt-1">
                    Select a style from our catalog list to drape.
                  </p>
                  <button
                    onClick={openCatalog}
                    className="btn-primary text-xs py-2 px-4 mt-4"
                  >
                    Select Garment
                  </button>
                </div>
              )}
            </div>

            {/* Run Button */}
            <button
              onClick={handleTriggerTryOn}
              disabled={loading}
              className="w-full btn-accent flex items-center justify-center gap-2 py-3.5 rounded-xl font-bold shadow-lg shadow-brand-accent/25"
            >
              <HiOutlineSparkles className="w-5 h-5 text-white animate-pulse" />
              <span>Generate Virtual Try-On</span>
            </button>
          </div>
        </div>
      )}

      {/* Selfie Uploader Modal */}
      <Modal
        isOpen={selfieModalOpen}
        onClose={() => setSelfieModalOpen(false)}
        title="Set Your Portrait"
        size="md"
      >
        <SelfieUploader onUploadSuccess={handleSelfieUpload} currentSelfieUrl={user?.selfieUrl} />
      </Modal>

      {/* Catalog Selector Modal */}
      <Modal
        isOpen={catalogModalOpen}
        onClose={() => setCatalogModalOpen(false)}
        title="Select Try-On Garment"
        size="lg"
      >
        {catalogLoading ? (
          <div className="py-20 flex justify-center">
            <LoadingSpinner size="md" />
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 max-h-[500px] overflow-y-auto p-1">
            {catalogProducts.map((prod) => (
              <div
                key={prod._id}
                onClick={() => {
                  setSelectedProduct(prod);
                  setCatalogModalOpen(false);
                }}
                className="group border border-gray-150 dark:border-gray-800 bg-gray-50 dark:bg-brand-bg-dark rounded-2xl overflow-hidden cursor-pointer hover:border-brand-primary hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div className="aspect-[3/4] w-full overflow-hidden bg-white">
                  <img
                    src={prod.images?.[0]?.url || prod.images?.[0] || 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=300&q=80'}
                    alt={prod.name}
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
                  />
                </div>
                <div className="p-3">
                  <h4 className="font-bold text-xs text-gray-900 dark:text-white line-clamp-1">{prod.name}</h4>
                  <p className="text-[10px] text-brand-primary font-bold mt-0.5">₹{prod.price}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </Modal>
    </div>
  );
};

export default TryOn;
