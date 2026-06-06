import React, { useState, useEffect } from 'react';
import { HiUser, HiLightningBolt, HiCheckCircle, HiCalendar, HiClock, HiOutlineSparkles, HiTrash, HiExternalLink, HiPencil } from 'react-icons/hi';
import { toast } from 'react-hot-toast';
import useAuthStore from '../context/AuthContext';
import useTryOnStore from '../context/TryOnContext';
import api from '../utils/api';
import LoadingSpinner from '../components/LoadingSpinner';
import Modal from '../components/Modal';
import TryOnViewer from '../components/TryOnViewer';
import SelfieUploader from '../components/SelfieUploader';
import PersonalityQuiz from '../components/PersonalityQuiz';

const Profile = () => {
  const { user, isAuthenticated, checkAuth, updateProfile, uploadSelfie } = useAuthStore();
  const { getHistory, history } = useTryOnStore();

  const [activeTab, setActiveTab] = useState('history'); // 'history', 'settings', 'billing'
  const [loadingHistory, setLoadingHistory] = useState(true);
  const [profileName, setProfileName] = useState(user?.name || '');
  const [profilePassword, setProfilePassword] = useState('');
  const [isUpdatingProfile, setIsUpdatingProfile] = useState(false);

  // Modals
  const [selfieOpen, setSelfieOpen] = useState(false);
  const [quizOpen, setQuizOpen] = useState(false);
  const [historyViewerOpen, setHistoryViewerOpen] = useState(false);
  const [selectedHistoryItem, setSelectedHistoryItem] = useState(null);

  useEffect(() => {
    const loadHistory = async () => {
      try {
        await getHistory();
      } catch (err) {
        console.error('Failed to load history:', err);
      } finally {
        setLoadingHistory(false);
      }
    };
    if (isAuthenticated) {
      loadHistory();
    }
  }, [isAuthenticated]);

  const handleUpdateInfo = async (e) => {
    e.preventDefault();
    if (!profileName.trim()) return toast.error('Name cannot be empty.');

    setIsUpdatingProfile(true);
    try {
      const payload = { name: profileName };
      if (profilePassword.trim()) {
        payload.password = profilePassword;
      }
      await updateProfile(payload);
      setProfilePassword('');
      toast.success('Profile updated successfully!');
    } catch (err) {
      toast.error('Failed to update profile.');
    } finally {
      setIsUpdatingProfile(false);
    }
  };

  const handleSelfieUpload = async (file) => {
    try {
      await uploadSelfie(file);
      setSelfieOpen(false);
    } catch (err) {
      console.error(err);
      throw err;
    }
  };

  const handleQuizComplete = async (quizAnswers) => {
    try {
      await updateProfile({ personalityProfile: quizAnswers });
      setQuizOpen(false);
      toast.success('Style personality updated!');
    } catch (err) {
      toast.error('Failed to update style personality.');
    }
  };

  const handleBuyCredits = async (creditsAmount, price) => {
    try {
      // 1. Create Order in backend
      const { data } = await api.post('/orders', {
        items: [], // empty items indicates it is a credits purchase
        creditsToBuy: creditsAmount,
        price,
      });

      const orderData = data.data;

      // 2. Open Razorpay checkout
      const options = {
        key: process.env.REACT_APP_RAZORPAY_KEY_ID || 'rzp_test_placeholder', // Key ID passed from frontend env
        amount: orderData.totalAmount * 100, // amount in paisa
        currency: 'INR',
        name: 'StyleStitch',
        description: `Buy ${creditsAmount} Try-On Credits`,
        order_id: orderData.razorpayOrderId,
        handler: async function (response) {
          try {
            // Verify payment on backend
            const verifyPayload = {
              razorpayOrderId: response.razorpay_order_id,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpaySignature: response.razorpay_signature,
            };
            const verifyRes = await api.post('/orders/verify-payment', verifyPayload);
            if (verifyRes.data.success) {
              toast.success('Payment verified! Credits added.');
              checkAuth(); // Refresh user profile (credits)
            } else {
              toast.error('Payment verification failed.');
            }
          } catch (err) {
            toast.error('Failed to verify payment server-side.');
          }
        },
        prefill: {
          name: user?.name,
          email: user?.email,
        },
        theme: {
          color: '#00B8A9',
        },
      };

      // Open Razorpay SDK
      if (window.Razorpay) {
        const rzp = new window.Razorpay(options);
        rzp.open();
      } else {
        toast.error('Razorpay SDK failed to load. Please refresh page.');
      }
    } catch (err) {
      console.error(err);
      toast.error('Failed to initiate credits order.');
    }
  };

  const openHistoryItem = (item) => {
    setSelectedHistoryItem(item);
    setHistoryViewerOpen(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Top Banner Profile overview */}
      <div className="bg-white dark:bg-brand-surface-dark border border-gray-100 dark:border-gray-800 rounded-3xl p-6 md:p-8 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
        {/* Soft radial background */}
        <div className="absolute inset-0 bg-gradient-to-tr from-brand-primary/5 to-transparent pointer-events-none" />

        <div className="flex flex-col md:flex-row items-center gap-5 relative z-10">
          {/* Selfie Avatar display */}
          <div className="relative group cursor-pointer" onClick={() => setSelfieOpen(true)}>
            <img
              src={user?.selfieUrl || `https://api.dicebear.com/7.x/adventurer/svg?seed=${user?.name}`}
              alt={user?.name}
              className="w-24 h-24 rounded-full border-4 border-brand-primary bg-white object-cover"
            />
            <div className="absolute inset-0 rounded-full bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white transition-opacity">
              <HiPencil className="w-5 h-5" />
            </div>
          </div>

          <div className="text-center md:text-left space-y-1">
            <h1 className="text-2xl font-black text-gray-900 dark:text-white leading-tight">
              {user?.name}
            </h1>
            <p className="text-xs text-brand-text-secondary">{user?.email}</p>
            <div className="pt-2 flex flex-wrap justify-center md:justify-start gap-2">
              <span className="badge badge-primary text-[10px] font-bold uppercase">
                Tier: {user?.subscriptionTier || 'Free'}
              </span>
              <span className="badge badge-accent text-[10px] font-bold uppercase flex items-center gap-1">
                <HiLightningBolt className="w-3.5 h-3.5 animate-pulse text-brand-accent" />
                {user?.tryOnCredits ?? 0} Credits
              </span>
            </div>
          </div>
        </div>

        {/* Style quiz summaries */}
        <div className="relative z-10 border border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-800/40 p-4 rounded-2xl w-full md:max-w-xs space-y-2">
          <p className="text-[10px] font-black uppercase text-brand-primary tracking-wider flex items-center gap-1">
            <HiOutlineSparkles className="w-4 h-4 animate-spin-slow" />
            Style Profile
          </p>
          {user?.personalityProfile ? (
            <div className="text-xs text-gray-700 dark:text-gray-300 space-y-1">
              <p>Style: <strong className="capitalize">{user.personalityProfile.style}</strong></p>
              <p>Fit: <strong className="capitalize">{user.personalityProfile.fit}</strong></p>
              <p>Colors: <strong className="capitalize">{user.personalityProfile.colors}</strong></p>
              <button
                onClick={() => setQuizOpen(true)}
                className="text-[10px] text-brand-primary font-bold hover:underline block pt-1"
              >
                Retake Style Quiz
              </button>
            </div>
          ) : (
            <div className="text-xs text-brand-text-secondary space-y-2">
              <p>Find your personal style vibe.</p>
              <button
                onClick={() => setQuizOpen(true)}
                className="btn-primary py-1 px-3 text-[10px] font-bold"
              >
                Take Style Quiz
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Tabs navigation */}
      <div className="flex border-b border-gray-100 dark:border-gray-800 gap-6">
        <button
          onClick={() => setActiveTab('history')}
          className={`pb-3 font-bold text-sm border-b-2 transition-all ${
            activeTab === 'history'
              ? 'border-brand-primary text-brand-primary'
              : 'border-transparent text-brand-text-secondary hover:text-brand-text-primary'
          }`}
        >
          Try-On Fitting History
        </button>
        <button
          onClick={() => setActiveTab('settings')}
          className={`pb-3 font-bold text-sm border-b-2 transition-all ${
            activeTab === 'settings'
              ? 'border-brand-primary text-brand-primary'
              : 'border-transparent text-brand-text-secondary hover:text-brand-text-primary'
          }`}
        >
          Account Settings
        </button>
        <button
          onClick={() => setActiveTab('billing')}
          className={`pb-3 font-bold text-sm border-b-2 transition-all ${
            activeTab === 'billing'
              ? 'border-brand-primary text-brand-primary'
              : 'border-transparent text-brand-text-secondary hover:text-brand-text-primary'
          }`}
        >
          Credits & Upgrades
        </button>
      </div>

      {/* Tab Panels */}
      <div>
        {activeTab === 'history' && (
          loadingHistory ? (
            <div className="py-20 flex justify-center"><LoadingSpinner size="md" /></div>
          ) : history.length === 0 ? (
            <div className="bg-white dark:bg-brand-surface-dark border border-gray-100 dark:border-gray-800 rounded-3xl p-16 text-center space-y-4">
              <span className="text-4xl">📸</span>
              <h3 className="font-bold text-gray-900 dark:text-white">No try-on history</h3>
              <p className="text-xs text-brand-text-secondary mt-1 max-w-xs mx-auto">
                Generate your first AI virtual try-on to display results inside this log.
              </p>
              <Link to="/tryon" className="btn-primary text-xs py-2 px-5 inline-block">
                Go to Fitting Room
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
              {history.map((item) => (
                <div
                  key={item._id}
                  onClick={() => openHistoryItem(item)}
                  className="group bg-white dark:bg-brand-surface-dark border border-gray-100 dark:border-gray-800 rounded-2xl overflow-hidden shadow-xs hover:shadow-md cursor-pointer transition-all duration-300"
                >
                  <div className="aspect-[3/4] bg-gray-50 dark:bg-brand-bg-dark overflow-hidden relative">
                    <img
                      src={item.resultImageUrl || 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=400&q=80'}
                      alt="Result preview"
                      className="w-full h-full object-cover group-hover:scale-103 transition-transform"
                    />
                    <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <HiExternalLink className="w-7 h-7 text-white" />
                    </div>
                  </div>
                  <div className="p-3 flex items-center justify-between border-t border-gray-50 dark:border-gray-800/80">
                    <div>
                      <p className="text-[10px] font-bold text-brand-primary line-clamp-1">{item.productId?.name || 'Garment'}</p>
                      <p className="text-[9px] text-gray-400 mt-0.5">
                        {new Date(item.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )
        )}

        {activeTab === 'settings' && (
          <form
            onSubmit={handleUpdateInfo}
            className="bg-white dark:bg-brand-surface-dark border border-gray-100 dark:border-gray-800 rounded-3xl p-6 md:p-8 max-w-lg shadow-sm space-y-6"
          >
            <h2 className="text-lg font-bold text-gray-900 dark:text-white">General Information</h2>

            <div className="space-y-2">
              <label className="text-xs font-bold text-brand-text-secondary uppercase">Full Name</label>
              <input
                type="text"
                value={profileName}
                onChange={(e) => setProfileName(e.target.value)}
                className="input-field text-sm"
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-brand-text-secondary uppercase">Password (Leave blank to keep current)</label>
              <input
                type="password"
                placeholder="••••••••"
                value={profilePassword}
                onChange={(e) => setProfilePassword(e.target.value)}
                className="input-field text-sm"
              />
            </div>

            <button
              type="submit"
              disabled={isUpdatingProfile}
              className="btn-primary rounded-xl py-3 px-6 text-sm font-semibold shadow-md"
            >
              {isUpdatingProfile ? 'Saving updates...' : 'Save Profile Settings'}
            </button>
          </form>
        )}

        {activeTab === 'billing' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
            {/* 10 Credits */}
            <div className="bg-white dark:bg-brand-surface-dark border border-gray-100 dark:border-gray-800 p-6 rounded-3xl flex flex-col justify-between shadow-xs">
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-xl bg-brand-primary/10 flex items-center justify-center text-brand-primary">
                  <HiLightningBolt className="w-6 h-6 text-brand-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-950 dark:text-white">Credits Pack</h3>
                  <p className="text-xs text-brand-text-secondary mt-0.5">Top-up 10 try-ons.</p>
                </div>
                <div className="text-3xl font-black text-gray-950 dark:text-white">
                  ₹99
                </div>
              </div>
              <button
                onClick={() => handleBuyCredits(10, 99)}
                className="w-full btn-outline py-2.5 rounded-xl text-xs font-bold mt-6"
              >
                Purchase Credits
              </button>
            </div>

            {/* Pro Tier (50 Credits) */}
            <div className="bg-white dark:bg-brand-surface-dark border-2 border-brand-primary p-6 rounded-3xl flex flex-col justify-between shadow-md relative">
              <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-brand-primary text-white text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full shadow-md">
                Popular Option
              </span>
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-xl bg-brand-accent/10 flex items-center justify-center text-brand-accent">
                  <HiLightningBolt className="w-6 h-6 text-brand-accent animate-pulse" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-950 dark:text-white">Pro Style Tier</h3>
                  <p className="text-xs text-brand-text-secondary mt-0.5">50 try-on render credits.</p>
                </div>
                <div className="text-3xl font-black text-gray-950 dark:text-white">
                  ₹499
                </div>
              </div>
              <button
                onClick={() => handleBuyCredits(50, 499)}
                className="w-full btn-primary py-2.5 rounded-xl text-xs font-bold mt-6 shadow-md"
              >
                Upgrade to Pro
              </button>
            </div>

            {/* Unlimited Tier */}
            <div className="bg-white dark:bg-brand-surface-dark border border-gray-100 dark:border-gray-800 p-6 rounded-3xl flex flex-col justify-between shadow-xs">
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-xl bg-brand-primary/10 flex items-center justify-center text-brand-primary">
                  <HiOutlineSparkles className="w-6 h-6 text-brand-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-950 dark:text-white">Style Infinite</h3>
                  <p className="text-xs text-brand-text-secondary mt-0.5">Unlimited try-ons, priority speed.</p>
                </div>
                <div className="text-3xl font-black text-gray-950 dark:text-white">
                  ₹999
                </div>
              </div>
              <button
                onClick={() => handleBuyCredits(99999, 999)}
                className="w-full btn-outline py-2.5 rounded-xl text-xs font-bold mt-6"
              >
                Go Unlimited
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Selfie Uploader Modal */}
      <Modal
        isOpen={selfieOpen}
        onClose={() => setSelfieOpen(false)}
        title="Upload Selfie Fitting Avatar"
        size="md"
      >
        <SelfieUploader onUploadSuccess={handleSelfieUpload} currentSelfieUrl={user?.selfieUrl} />
      </Modal>

      {/* Quiz Modal */}
      <Modal
        isOpen={quizOpen}
        onClose={() => setQuizOpen(false)}
        title="Find Your Custom Style Personality"
        size="md"
      >
        <PersonalityQuiz onComplete={handleQuizComplete} />
      </Modal>

      {/* History Detail Modal */}
      <Modal
        isOpen={historyViewerOpen}
        onClose={() => {
          setHistoryViewerOpen(false);
          setSelectedHistoryItem(null);
        }}
        title="Virtual Try-On Look"
        size="lg"
      >
        {selectedHistoryItem && (
          <TryOnViewer
            selfieUrl={user?.selfieUrl}
            resultImageUrl={selectedHistoryItem.resultImageUrl}
            resultVideoUrl={selectedHistoryItem.resultVideoUrl}
            product={selectedHistoryItem.productId}
          />
        )}
      </Modal>
    </div>
  );
};

export default Profile;
