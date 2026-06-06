import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { HiSparkles, HiOutlineSparkles, HiOutlineArrowRight, HiShieldCheck, HiCube, HiLightningBolt } from 'react-icons/hi';
import api from '../utils/api';
import ProductCard from '../components/ProductCard';
import LoadingSpinner from '../components/LoadingSpinner';
import Modal from '../components/Modal';
import PersonalityQuiz from '../components/PersonalityQuiz';
import useAuthStore from '../context/AuthContext';

const Home = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated, updateProfile } = useAuthStore();
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [quizOpen, setQuizOpen] = useState(false);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const { data } = await api.get('/products?limit=4');
        setFeaturedProducts(data.data || []);
      } catch (err) {
        console.error('Failed to fetch products:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  const handleQuizComplete = async (quizAnswers) => {
    try {
      if (isAuthenticated) {
        await updateProfile({ personalityProfile: quizAnswers });
      }
      setQuizOpen(false);
      // Redirect to AI Stylist with instructions
      navigate('/stylist', { state: { quizSubmitted: true } });
    } catch (err) {
      console.error('Failed to save quiz profile:', err);
      setQuizOpen(false);
      navigate('/stylist');
    }
  };

  const steps = [
    {
      icon: <HiSparkles className="w-6 h-6 text-brand-primary" />,
      title: 'Snap a Selfie',
      desc: 'Take a portrait or upload a photo with standard lighting to calibrate your body avatar.',
    },
    {
      icon: <HiCube className="w-6 h-6 text-brand-accent" />,
      title: 'Select Garments',
      desc: 'Browse hundreds of designer jackets, tees, trousers, or dresses in our shop catalog.',
    },
    {
      icon: <HiLightningBolt className="w-6 h-6 text-brand-primary" />,
      title: 'Virtual Try-On',
      desc: 'Our AI simulates fabric draping, shadows, and body fit in under 5 seconds.',
    },
  ];

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 md:pt-20 bg-mesh pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Hero copy */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center space-x-2 bg-brand-primary/10 border border-brand-primary/20 text-brand-primary px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider animate-pulse">
              <HiOutlineSparkles className="w-4 h-4" />
              <span>Next-Gen Virtual Fitting Room</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black font-heading tracking-tight leading-none text-gray-950 dark:text-white">
              Stitch the <br />
              <span className="text-gradient">Perfect Look</span> <br />
              On You Instantly
            </h1>

            <p className="text-base sm:text-lg text-brand-text-secondary max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Upload a selfie and instantly see how any outfit, accessory, or style looks on your body. Experience realistic drape, lighting match, and custom video try-ons in seconds.
            </p>

            <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
              <Link
                to="/tryon"
                className="btn-primary py-3 px-8 text-sm font-bold flex items-center justify-center gap-1.5 shadow-xl"
              >
                Start Virtual Try-On
                <HiOutlineArrowRight className="w-4 h-4 text-white" />
              </Link>
              <button
                onClick={() => setQuizOpen(true)}
                className="btn-outline py-3 px-8 text-sm font-bold bg-white/50 dark:bg-transparent"
              >
                Find Your Style Vibe
              </button>
            </div>

            {/* Quick trust metrics */}
            <div className="pt-6 grid grid-cols-3 gap-4 border-t border-gray-100 dark:border-gray-800/80 max-w-md mx-auto lg:mx-0">
              <div>
                <p className="text-2xl font-black text-brand-primary">99.2%</p>
                <p className="text-[10px] uppercase font-bold text-brand-text-secondary">AI Accuracy</p>
              </div>
              <div>
                <p className="text-2xl font-black text-brand-accent">10k+</p>
                <p className="text-[10px] uppercase font-bold text-brand-text-secondary">Garments Fitted</p>
              </div>
              <div>
                <p className="text-2xl font-black text-brand-primary">&lt;5s</p>
                <p className="text-[10px] uppercase font-bold text-brand-text-secondary">Render Time</p>
              </div>
            </div>
          </div>

          {/* Right Hero Visuals */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            {/* Background elements */}
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-primary/10 to-brand-accent/10 rounded-full blur-3xl" />
            
            {/* Visual Card */}
            <div className="relative glass-card border border-white/20 rounded-3xl p-4 w-full max-w-sm shadow-2xl animate-float">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden relative group">
                <img
                  src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=500&q=80"
                  alt="Styling Demo"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-4 left-4 right-4 bg-black/60 backdrop-blur-xs p-3.5 rounded-xl border border-white/10 text-white space-y-1">
                  <p className="text-xs font-bold flex items-center gap-1">
                    <HiOutlineSparkles className="text-brand-primary" />
                    Interactive Dressing Room
                  </p>
                  <p className="text-[10px] text-gray-300">Compare fabrics, sizing and style instantly.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it works section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-3">
          <h2 className="text-3xl font-black font-heading text-gray-950 dark:text-white">
            How StyleStitch Works
          </h2>
          <p className="text-sm text-brand-text-secondary max-w-md mx-auto">
            Get fitted in three simple steps. No tape measures, no fitting rooms.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((st, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-brand-surface-dark border border-gray-100 dark:border-gray-800 rounded-3xl p-6 text-center space-y-4 hover:shadow-lg transition-shadow duration-300"
            >
              <div className="w-12 h-12 rounded-2xl bg-gray-50 dark:bg-gray-800 flex items-center justify-center mx-auto shadow-sm">
                {st.icon}
              </div>
              <h3 className="font-bold text-lg text-gray-900 dark:text-white">
                {idx + 1}. {st.title}
              </h3>
              <p className="text-xs text-brand-text-secondary leading-relaxed">
                {st.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <h2 className="text-3xl font-black font-heading text-gray-950 dark:text-white">
              Trending Closet Additions
            </h2>
            <p className="text-sm text-brand-text-secondary">
              Virtual try-on compatible garments handpicked for you.
            </p>
          </div>
          <Link
            to="/shop"
            className="btn-outline text-xs px-5 py-2.5 flex items-center gap-1.5"
          >
            Explore Catalog
            <HiOutlineArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {loading ? (
          <div className="py-20 flex justify-center">
            <LoadingSpinner size="lg" />
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {featuredProducts.map((prod) => (
              <ProductCard key={prod._id} product={prod} />
            ))}
          </div>
        )}
      </section>

      {/* Style Quiz Modal */}
      <Modal
        isOpen={quizOpen}
        onClose={() => setQuizOpen(false)}
        title="Discover Your Custom Style Profile"
        size="md"
      >
        <PersonalityQuiz onComplete={handleQuizComplete} />
      </Modal>
    </div>
  );
};

export default Home;
