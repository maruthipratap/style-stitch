import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { HiSparkles, HiOutlineSparkles, HiArrowRight, HiOutlinePhotograph, HiChevronRight, HiLightningBolt } from 'react-icons/hi';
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
      navigate('/stylist', { state: { quizSubmitted: true } });
    } catch (err) {
      console.error('Failed to save quiz profile:', err);
      setQuizOpen(false);
      navigate('/stylist');
    }
  };

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section from Stitch */}
      <section className="relative min-h-[750px] md:min-h-[850px] flex items-center px-4 sm:px-8 md:px-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://lh3.googleusercontent.com/aida/AP1WRLu1lSHCM8ij453o-juB5sWtbUkQ4PUVR__WBptZVPoUqjPIAarg8cA8S42qmU2qsk0UvivRZz5wgU4j0mX7EqWr79jkvWovZeffSDh9nVu2orHKw8Ohy7vgVilff2PpbQf7fM2YKYp_RtrJnTwwCgwI1Rsdj1atl6i28xweQER7ANFiKVSLPt_0H2MVc0Ptd8mD3kLvBQBkYiSoVC-x5a0HRh3UX-m57L5XR4EN6TP9qK2SReMhav9jZOs"
            alt="Editorial high-fashion models"
            className="w-full h-full object-cover transition-transform duration-1000 scale-102"
          />
          {/* Surface Overlay Gradient matching Stitch Design System */}
          <div className="absolute inset-0 bg-gradient-to-r from-brand-bg-light via-brand-bg-light/50 to-transparent dark:from-brand-bg-dark dark:via-brand-bg-dark/60" />
        </div>

        <div className="relative z-10 max-w-2xl space-y-6 pt-16">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-brand-primary">
            Future of Fitting
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl md:text-[64px] font-bold leading-[1.15] text-gray-950 dark:text-white tracking-tight">
            Stitch the <br /> Perfect Look on You
          </h1>
          <p className="text-base sm:text-lg text-brand-text-secondary max-w-md leading-relaxed">
            Experience virtual couture powered by AI. Transform your wardrobe by trying on premium styles instantly from your own home.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Link
              to="/tryon"
              className="px-8 py-4 iridescent-gradient text-white rounded-full font-semibold flex items-center justify-center gap-3 hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all shadow-md"
            >
              <HiOutlinePhotograph className="w-5 h-5" />
              Upload Selfie
            </Link>
            <button
              onClick={() => setQuizOpen(true)}
              className="px-8 py-4 bg-white dark:bg-brand-surface-dark border border-gray-150 dark:border-gray-800 text-gray-950 dark:text-white rounded-full font-semibold flex items-center justify-center gap-3 hover:bg-gray-50 dark:hover:bg-gray-800 transition-all shadow-sm"
            >
              <HiOutlineSparkles className="w-5 h-5 text-brand-primary" />
              Create Avatar from Quiz
            </button>
          </div>
        </div>
      </section>

      {/* Onboarding Quiz Teaser Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="bg-gradient-to-tr from-brand-primary/5 to-brand-accent/5 dark:from-brand-primary/10 dark:to-transparent border border-brand-primary/10 rounded-[32px] p-8 md:p-12 shadow-sm text-center max-w-4xl mx-auto space-y-6 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1.5 bg-gray-100 dark:bg-gray-800 overflow-hidden">
            <div className="h-full bg-brand-primary w-2/5 animate-pulse rounded-full" />
          </div>

          <span className="text-xs font-bold text-brand-primary uppercase tracking-widest">
            Interactive Stylist
          </span>
          <h2 className="text-3xl font-bold font-heading text-gray-950 dark:text-white">
            Discover Your Vibe
          </h2>
          <p className="text-sm text-brand-text-secondary max-w-md mx-auto">
            Let our AI Stylist understand your unique preferences in 5 simple questions to personalize your recommendations.
          </p>
          <button
            onClick={() => setQuizOpen(true)}
            className="px-8 py-3.5 iridescent-gradient text-white rounded-full font-bold shadow-md hover:shadow-xl hover:-translate-y-0.5 transition-all inline-flex items-center gap-2"
          >
            Start Style Quiz
            <HiArrowRight className="w-4.5 h-4.5" />
          </button>
        </div>
      </section>

      {/* Personalized Section: Looks Made For You */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex justify-between items-end">
          <div>
            <h2 className="text-3xl font-bold font-heading text-gray-950 dark:text-white">
              Looks Made For You
            </h2>
            <p className="text-xs text-brand-text-secondary mt-0.5">
              Based on your recent browsing and body profile.
            </p>
          </div>
          <Link
            to="/shop"
            className="text-xs font-bold text-brand-primary flex items-center gap-1 hover:underline"
          >
            Explore Wardrobe
            <HiChevronRight className="w-4.5 h-4.5" />
          </Link>
        </div>

        {/* Outfit Recommendations Horizontal scroll list */}
        <div className="flex gap-6 overflow-x-auto pb-6 custom-scrollbar snap-x scroll-smooth">
          {/* Card 1 */}
          <div className="snap-start flex-shrink-0 w-[280px] md:w-[320px] group border border-gray-100 dark:border-gray-800 rounded-[24px] overflow-hidden bg-white dark:bg-brand-surface-dark p-3 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300">
            <div className="relative aspect-[3/4] rounded-[20px] overflow-hidden mb-3">
              <img
                src="https://lh3.googleusercontent.com/aida/AP1WRLtbUcMDKYTYtm-ex4ctlfGYUr0fgJuB3UWtCDFyHnDdZK1yhiXOmIV_OvuUftF3A4MUJqqhmXN-ZJ3zicmaIEAiF80gCWRtB1DMolxCBQ-p2ymhg9sqlo9kv93IBISb94ZoqdHW0i7hYrf40YL_A-_VLTCzwBtizKyshJyYkToiYqKun0kQkc9D18M7ueRhGmZV_9ENKjN5zmB47txa8YuwR4l9L2-ICMA_kn0azzNi2N1NypPjwZ6M4Q"
                alt="Jade Plisse Look"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-103"
              />
              <div className="absolute inset-x-0 bottom-0 p-3 bg-black/40 backdrop-blur-xs m-2 rounded-xl flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity">
                <div>
                  <p className="text-xs font-bold text-white">Jade Plissé Look</p>
                  <p className="text-[9px] text-gray-300">98% Fit Match</p>
                </div>
                <Link
                  to="/tryon"
                  className="w-7 h-7 rounded-full bg-brand-primary text-white flex items-center justify-center hover:scale-105 transition-transform"
                >
                  <HiOutlineSparkles className="w-4 h-4 text-white" />
                </Link>
              </div>
            </div>
            <h4 className="font-bold text-sm text-gray-950 dark:text-white truncate">Jade Plissé Look</h4>
            <p className="text-xs font-bold text-brand-primary mt-0.5">₹15,499</p>
          </div>

          {/* Card 2 */}
          <div className="snap-start flex-shrink-0 w-[280px] md:w-[320px] group border-2 border-brand-primary rounded-[24px] overflow-hidden bg-white dark:bg-brand-surface-dark p-3 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300">
            <div className="relative aspect-[3/4] rounded-[20px] overflow-hidden mb-3">
              <img
                src="https://lh3.googleusercontent.com/aida/AP1WRLv9fxAzS8JIVXBPEquVutiYwgmtu0INmmAgcVeQt77L7HDx_WFMT0mVWFUxutpDY8gM9GutRH6FPQ-d1SUiBY3CuUbFbV4hwOfT4F-xO9gNeOa_T3EtBA-3ZZ540N-vWpJcS4KSU6ZJhtZVmQR4Y9STNns45mh28mjp9IUqJEwqNxS8dnDZ9Tv9Tu6sE2NQ1IcQ3zp56_03He4TwzgE6jaChJVlz4bm8UljGXGsKMGuX1vLwnFtQSBSgg"
                alt="Oatmeal Structure"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-103"
              />
              <span className="absolute top-3 left-3 bg-brand-primary text-white text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full shadow-md">
                AI Selected
              </span>
              <div className="absolute inset-x-0 bottom-0 p-3 bg-black/40 backdrop-blur-xs m-2 rounded-xl flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity">
                <div>
                  <p className="text-xs font-bold text-white">Loomed Minimalism</p>
                  <p className="text-[9px] text-gray-300">Precision Fit</p>
                </div>
                <Link
                  to="/tryon"
                  className="w-7 h-7 rounded-full bg-brand-primary text-white flex items-center justify-center"
                >
                  <HiOutlineSparkles className="w-4 h-4 text-white" />
                </Link>
              </div>
            </div>
            <h4 className="font-bold text-sm text-gray-950 dark:text-white truncate">Oatmeal Structure</h4>
            <p className="text-xs font-bold text-brand-primary mt-0.5">₹34,500</p>
          </div>

          {/* Card 3 */}
          <div className="snap-start flex-shrink-0 w-[280px] md:w-[320px] group border border-gray-100 dark:border-gray-800 rounded-[24px] overflow-hidden bg-white dark:bg-brand-surface-dark p-3 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300">
            <div className="relative aspect-[3/4] rounded-[20px] overflow-hidden mb-3">
              <img
                src="https://lh3.googleusercontent.com/aida/AP1WRLsISLJGbtkCOKlX54iyvb9d9IBrNMWq4Uvw3VQEpgUkAMnDg1Kau0pvE4ommAVHspuF0dDhw5tzFdcDSmZbzY5rh1Ep1uY96MIKwFTrEBmU21YR9UG7Z_6ULsfgmo0yIjjq8L4XggaWEpcVW5hEuo1Si2RV1BD04qPrq_C-x99jaC2O893gL2kS6Yt_BRhnHdbFjRRhH4gYpu8vbddW0UGXEbvT321PTvkU8DDqq2AwqhvpqsM2nfxz1A"
                alt="Botanical Wrap"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-103"
              />
              <div className="absolute inset-x-0 bottom-0 p-3 bg-black/40 backdrop-blur-xs m-2 rounded-xl flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity">
                <div>
                  <p className="text-xs font-bold text-white">Abstract Wrap Dress</p>
                  <p className="text-[9px] text-gray-300">Event Vibe</p>
                </div>
                <Link
                  to="/tryon"
                  className="w-7 h-7 rounded-full bg-brand-primary text-white flex items-center justify-center"
                >
                  <HiOutlineSparkles className="w-4 h-4 text-white" />
                </Link>
              </div>
            </div>
            <h4 className="font-bold text-sm text-gray-950 dark:text-white truncate">Botanical Wrap</h4>
            <p className="text-xs font-bold text-brand-primary mt-0.5">₹17,999</p>
          </div>

          {/* Card 4 */}
          <div className="snap-start flex-shrink-0 w-[280px] md:w-[320px] group border border-gray-100 dark:border-gray-800 rounded-[24px] overflow-hidden bg-white dark:bg-brand-surface-dark p-3 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300">
            <div className="relative aspect-[3/4] rounded-[20px] overflow-hidden mb-3">
              <img
                src="https://lh3.googleusercontent.com/aida/AP1WRLuxOEdNe78TcbVpqgDGtv_DU0N5t3vKQESRQtEizm9A3qAf6ltJyDYjTposgFmEXKepygpq2zAGHFBb3eSFILe4bQVUAk03FFYKlhz632MrNEsXPBLHka83swoTxrtUNaFqaByfXmw5lb3gHIR8xBo46SbU0rWMhxNqrnALgQc0wXCinb3UBrPVRH0mUGduVdBKDrfA2IrAW0EcD8mWk2nJVCUh2eoDUgmMv4M1kiC9Z98Z0BrIIvtvRg"
                alt="Modular Loungewear"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-103"
              />
              <div className="absolute inset-x-0 bottom-0 p-3 bg-black/40 backdrop-blur-xs m-2 rounded-xl flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity">
                <div>
                  <p className="text-xs font-bold text-white">Lounge Couture</p>
                  <p className="text-[9px] text-gray-300">Daily Fit</p>
                </div>
                <Link
                  to="/tryon"
                  className="w-7 h-7 rounded-full bg-brand-primary text-white flex items-center justify-center"
                >
                  <HiOutlineSparkles className="w-4 h-4 text-white" />
                </Link>
              </div>
            </div>
            <h4 className="font-bold text-sm text-gray-950 dark:text-white truncate">Modular Loungewear</h4>
            <p className="text-xs font-bold text-brand-primary mt-0.5">₹12,500</p>
          </div>
        </div>
      </section>

      {/* Trending Section: Bento Grid Layout */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 py-10">
        <div>
          <h2 className="text-3xl font-bold font-heading text-gray-950 dark:text-white">
            Trending &amp; Popular This Week
          </h2>
          <p className="text-xs text-brand-text-secondary mt-0.5">
            Curated bestsellers across the globe.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 md:grid-rows-2 gap-4 h-[500px] md:h-[650px]">
          {/* Big Bento Left */}
          <div className="col-span-2 row-span-1 md:row-span-2 relative rounded-[32px] overflow-hidden group">
            <img
              src="https://lh3.googleusercontent.com/aida/AP1WRLsx4bO1tn_f52PErcUYyMOCU7iNClxzx8IYJm8PzAjV2Zys8Ywp_F4sEEx7y11UIGxFYQFQDIEOy_ym2Zx0oWmmtEpg5yH16D7pgPlLJVhCF8lc7PaD8VT_Uhx9OLWSqotXzxvmvxrbBfe2GebqpH1AF16kPiFl7ZQ22RduOgM96v1P_NhH4yhMuuckY7raT8eI7jOlHolJ3l7d2S03RkStgRcRPh8j-ROdXBJScnesjKNCEm5XsXLY3ls"
              alt="Blazer tailoring campaign"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent flex flex-col justify-end p-6 md:p-8 text-white space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-brand-primary">
                The Power Edit
              </span>
              <h3 className="font-heading text-xl md:text-3xl font-bold">Summer Suiting</h3>
              <Link
                to="/shop?category=women&subcategory=formal"
                className="w-max px-6 py-2 bg-white text-black hover:bg-brand-primary hover:text-white rounded-full text-xs font-bold transition-all"
              >
                Shop Now
              </Link>
            </div>
          </div>

          {/* Top Right Bento 1 */}
          <div className="col-span-1 row-span-1 relative rounded-[32px] overflow-hidden group bg-brand-surface-light dark:bg-brand-surface-dark border border-gray-100 dark:border-gray-800">
            <img
              src="https://lh3.googleusercontent.com/aida/AP1WRLtjXy7lB1_DarODvsKwR7aoD6F_x6K7ZFcGcMQj8V4iDyvC_ZksKP6m_4t9UXsNDY8FkeJ7qfg13cqqZQKkbDj0KLZk48sHQ26eRbnF7MZRJtvRF0RwVDNr-S7ljDWU_KQrqv5uFA9heL9-cSRW1IQ9MhSOTzqlpyjuDH3TUMMjf79lb5ztfnYj8BM7LmR0vp2y1AtjIiQB6jJ9fmy3J6tkBqukYKav0Dg0OzOV2YI6Z53Fx-A7rLelgw"
              alt="Artisanal Knits"
              className="w-full h-full object-cover transition-transform duration-750 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors duration-300" />
            <div className="absolute bottom-4 left-4 text-white">
              <p className="font-bold text-xs md:text-sm">Artisanal Knits</p>
            </div>
          </div>

          {/* Top Right Bento 2 */}
          <div className="col-span-1 row-span-1 relative rounded-[32px] overflow-hidden group bg-brand-surface-light dark:bg-brand-surface-dark border border-gray-100 dark:border-gray-800">
            <img
              src="https://lh3.googleusercontent.com/aida/AP1WRLumIrnlhNsDvA-O50ghzGJcf-c9PGo4Kphr35j79nXpmtjV8kF-jw_LQHBbZmDvNE3rt_wULKDZruR3YnHz2P9qhpIKCoowqgHLB9sORo3pABxXce0VYbtJbjrgERnjlVAQaU01z4Vh6IpbPfE-D_APhmUoRJ8PC-7s_U8G6cSmPjOE7R_KM3fWPKoPV2nGo2c8nHAclddvXgqtnFEp9dcTdKIl59bFdMrN5ooaoakjYgypbFz_Wcb9HlI"
              alt="Statement Accessories"
              className="w-full h-full object-cover transition-transform duration-750 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors duration-300" />
            <div className="absolute bottom-4 left-4 text-white">
              <p className="font-bold text-xs md:text-sm">Statement Accessories</p>
            </div>
          </div>

          {/* Bottom Right Bento 3 */}
          <div className="col-span-2 row-span-1 relative rounded-[32px] overflow-hidden group bg-brand-surface-light dark:bg-brand-surface-dark border border-gray-100 dark:border-gray-800">
            <img
              src="https://lh3.googleusercontent.com/aida/AP1WRLv-j2qypemBYFObnLvuJl5ZtOlRiECxg4iICxxt1GWYeF8XTQcg1_sArlZRCYX3XNNcpnG-Ol5kCaUKS7klZKQpLejumlKCL-Hu9rIK9HhKWaxOa0gaS_-WS5aqZfdy0e8gZSCzKuqWjeB45mk2ayoVRsmR2E6a2eKkWPVFSz08zcIUW_1VhkgWmJfO-C0bQpgIZHuRjhrD0_0VY5SkEMQBUYauMeco15q_cGfgH8gC-hTFel-nSSdtFQ"
              alt="Activewear details"
              className="w-full h-full object-cover transition-transform duration-750 group-hover:scale-103"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6" />
            <div className="absolute bottom-6 left-6 text-white">
              <h3 className="font-bold text-sm md:text-base">The Dynamic Capsule</h3>
            </div>
          </div>
        </div>
      </section>

      {/* Dynamic Style Quiz Modal */}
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
