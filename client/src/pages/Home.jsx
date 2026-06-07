import React, { useEffect, useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../utils/api';
import Modal from '../components/Modal';
import PersonalityQuiz from '../components/PersonalityQuiz';
import useAuthStore from '../context/AuthContext';

const Home = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated, updateProfile } = useAuthStore();
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [quizOpen, setQuizOpen] = useState(false);
  const glassCardsRef = useRef([]);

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

  // IntersectionObserver for glass card fade-in (matching Stitch micro-interactions)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('opacity-100', 'translate-y-0');
            entry.target.classList.remove('opacity-0', 'translate-y-6');
          }
        });
      },
      { threshold: 0.1 }
    );

    const cards = document.querySelectorAll('.animate-on-scroll');
    cards.forEach((card) => observer.observe(card));

    return () => cards.forEach((card) => observer.unobserve(card));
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
    <div className="pb-20">
      {/* ─── Hero Section (Stitch Exact) ─────────────────────────── */}
      <section className="relative min-h-[700px] md:min-h-[920px] flex items-center overflow-hidden px-5 md:px-20 py-12">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center w-full">
          {/* Left: Copy */}
          <div className="z-10 space-y-6">
            <span className="text-label-md tracking-widest uppercase" style={{ color: 'var(--brand-primary)' }}>
              The Future of Fitting
            </span>
            <h1 className="text-display-lg text-4xl sm:text-5xl md:text-[64px] leading-[1.1] tracking-tight" style={{ color: 'var(--stitch-on-surface)' }}>
              Stitch the Perfect Look{' '}
              <span className="italic font-normal">on You</span>
            </h1>
            <p className="text-body-lg max-w-lg" style={{ color: 'var(--stitch-on-surface-variant)' }}>
              Experience high-fashion with AI precision. Our virtual dressing room lets you try on any garment
              with realistic textures, lighting, and fit—tailored to your unique silhouette.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link
                to="/tryon"
                className="iridescent-gradient text-white px-8 py-4 rounded-full text-label-md hover:shadow-lg transition-all hover:-translate-y-1 text-center font-semibold"
              >
                Create My Avatar
              </Link>
              <button
                onClick={() => setQuizOpen(true)}
                className="border border-gray-300 hover:border-brand-primary px-8 py-4 rounded-full text-label-md transition-all text-center font-semibold"
                style={{ color: 'var(--stitch-on-surface)' }}
              >
                Take Style Quiz
              </button>
            </div>
          </div>

          {/* Right: Hero Image with Overlay */}
          <div className="relative group">
            <div
              className="absolute -inset-4 rounded-[40px] blur-3xl transition-colors duration-1000"
              style={{ background: 'rgba(0, 184, 169, 0.1)' }}
            />
            <div className="relative rounded-[32px] overflow-hidden shadow-2xl aspect-[4/5] md:aspect-auto">
              <img
                alt="Diverse models in high-fashion"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida/AP1WRLtxR07Ze9_N7xUAx_CYAmU79Fo6v13Xx6oh3qdlJXzpHS0Pr_EMbDqJGkoAx-DtLfu8yUUJA-zZfBzS179ChIIVG25IlgkTTNlW7ypzrQPJGhNcHGyqgIkY3DU_buzCdKa2UqVsrUPbt0N_NOlAuow0sUtUAakzxz9_8RL8N0xdBvNK2sJm5MeV7V9rrs0xEI0tVRTjrb5G_RQoK6_JAKur6bCG4S33xV5Ta0A1d-Bq9Xrf9FFl0I5Rrho"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              {/* Glassmorphic overlay card */}
              <div className="absolute bottom-6 left-6 right-6 glass-card p-6 rounded-2xl flex items-center justify-between">
                <div>
                  <p className="text-label-sm" style={{ color: 'var(--stitch-on-surface-variant)' }}>Active Model</p>
                  <p className="text-headline-md" style={{ color: 'var(--brand-primary)' }}>Fit Precision: 99.2%</p>
                </div>
                <div className="w-12 h-12 rounded-full iridescent-gradient flex items-center justify-center">
                  <span className="material-symbols-outlined text-white filled">magic_button</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Looks Made For You (Personalized Grid) ──────────────── */}
      <section className="py-12" style={{ background: 'rgba(255, 241, 236, 0.5)' }}>
        <div className="max-w-[1440px] mx-auto px-5 md:px-20">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
            <div className="space-y-2">
              <h2 className="text-headline-lg font-heading" style={{ color: 'var(--stitch-on-surface)' }}>
                Looks Made for You
              </h2>
              <p className="text-body-md" style={{ color: 'var(--stitch-on-surface-variant)' }}>
                Curated based on your body profile and color palette preferences.
              </p>
            </div>
            <Link
              to="/shop"
              className="text-label-md flex items-center gap-2 group"
              style={{ color: 'var(--brand-primary)' }}
            >
              Explore Wardrobe{' '}
              <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform text-[18px]">
                arrow_forward
              </span>
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {/* Card 1 */}
            <div className="group cursor-pointer animate-on-scroll opacity-0 translate-y-6 transition-all duration-700">
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden mb-4" style={{ background: 'var(--stitch-surface-container)' }}>
                <img
                  alt="Celestial Silk Slip"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  src="https://lh3.googleusercontent.com/aida/AP1WRLvFFoy91OziCn9P6NPM2SLxh2pYQ_5rhcwjW72aQc9_GsrX5cA1wJ6mK5_JBln4Z2pNvyLeLb_C60JoZA1pwViTpCPP9RqfrBZS3rr0w6s0J4yLN98fygU0axDHLduDdwaB0yG-4QLfrA-qsazWTaa7910uGe2-pyyXGfVKV0sbBAwIPvjZclzERlT2VjcbW4YXB5Pj0lfKjr_L-kfrUQFo2ZOMWSq5hEgq8da4bxzgHSd_TDEtkoPjrD8"
                />
                <div className="absolute top-4 right-4 bg-white/80 backdrop-blur-md p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="material-symbols-outlined" style={{ color: 'var(--brand-primary)', fontSize: '20px' }}>favorite</span>
                </div>
              </div>
              <h3 className="text-label-md" style={{ color: 'var(--stitch-on-surface)' }}>Celestial Silk Slip</h3>
              <p className="text-label-sm" style={{ color: 'var(--stitch-on-surface-variant)' }}>$280.00</p>
            </div>

            {/* Card 2 (offset + stitching border) */}
            <div className="group cursor-pointer translate-y-8 animate-on-scroll opacity-0 transition-all duration-700" style={{ transitionDelay: '0.1s' }}>
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden mb-4 stitching-border" style={{ background: 'var(--stitch-surface-container)' }}>
                <img
                  alt="Sunset Structured Blazer"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  src="https://lh3.googleusercontent.com/aida/AP1WRLtcJy_MNgN0bp1RaXV1rGPSRwT_Qnml1RWQ0NqUgsRahNznHza7X0-3gv6txcCXONaH4Yy4h9ElzIJ6Ks5svhwXdex2r11nzz_3LFfInxeMC6zhLaOcKR1iBh3zSqKOyS-G41Uof5WnnKrgMIABwGlvAVxV5DH1SVARvtua_GOD-fd0DvPqGBJXfTjoPjbCNpUvn7xGogxd6kGL8CEwf5RiqNGk481jYSzavfp6rxXy8m1ldJ_QWW70mQ"
                />
                <div className="absolute bottom-0 w-full glass-card py-2 text-center">
                  <span className="text-[10px] tracking-widest uppercase font-bold" style={{ color: 'var(--brand-primary)' }}>
                    AI Perfect Match
                  </span>
                </div>
              </div>
              <h3 className="text-label-md" style={{ color: 'var(--stitch-on-surface)' }}>Sunset Structured Blazer</h3>
              <p className="text-label-sm" style={{ color: 'var(--stitch-on-surface-variant)' }}>$450.00</p>
            </div>

            {/* Card 3 */}
            <div className="group cursor-pointer animate-on-scroll opacity-0 translate-y-6 transition-all duration-700" style={{ transitionDelay: '0.2s' }}>
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden mb-4" style={{ background: 'var(--stitch-surface-container)' }}>
                <img
                  alt="Ocean Mist Linen Set"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  src="https://lh3.googleusercontent.com/aida/AP1WRLtgONG1UBaLJNOzjWOFNa5umumt8DtVnpHvZ6p4dZPREAz1saSoGlWilqJnYWgDHaor5-InRLsgGXzoHaopJPDAlTz02RNQLZfMkPqVZw3MLO2gNak3iqlSyyqcXghuETNujcuWD5eZge47Xfdr1OV4370JZ0dgtFJJUl_9jV2c2Wgu7dknos0MED_anu8UEP0edyHO5p-i6kmHnAQuraaxWD13hQhg0RXMi5tgLIdaOJKwT_wKMo7QOso"
                />
              </div>
              <h3 className="text-label-md" style={{ color: 'var(--stitch-on-surface)' }}>Ocean Mist Linen Set</h3>
              <p className="text-label-sm" style={{ color: 'var(--stitch-on-surface-variant)' }}>$195.00</p>
            </div>

            {/* Card 4 (offset) */}
            <div className="group cursor-pointer translate-y-8 animate-on-scroll opacity-0 transition-all duration-700" style={{ transitionDelay: '0.3s' }}>
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden mb-4" style={{ background: 'var(--stitch-surface-container)' }}>
                <img
                  alt="Onyx Modular Trench"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  src="https://lh3.googleusercontent.com/aida/AP1WRLucQ3OqTZ_MhfvWRwUUidcR9O-8dqUtWsVZCmBmaBQj6kee8MpVjJj6DgOomURlHPOqCtVanAS8wNqo8643V2rOXs9ZF7-bbBmKeUSIVsY5g-2gLkNqRxQjthh3Gz-iyEgBe9iuuVgWhl2bofQszJr1qRi3pEc2NfpSiTC_tnc_pjg0lwQgttfgqluGn_lT5stxjAKw0OSAV7qF7cKX2qyeeJeJTT6n5jrE-kPYzCObm-vUpXY834M0ag"
                />
              </div>
              <h3 className="text-label-md" style={{ color: 'var(--stitch-on-surface)' }}>Onyx Modular Trench</h3>
              <p className="text-label-sm" style={{ color: 'var(--stitch-on-surface-variant)' }}>$520.00</p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── The Science of Fit (Glassmorphism Cards) ────────────── */}
      <section className="py-12 relative">
        <div className="max-w-[1440px] mx-auto px-5 md:px-20">
          <div className="text-center mb-12 space-y-4">
            <h2 className="text-headline-lg font-heading" style={{ color: 'var(--stitch-on-surface)' }}>
              The Science of Fit
            </h2>
            <p className="text-body-lg max-w-2xl mx-auto" style={{ color: 'var(--stitch-on-surface-variant)' }}>
              Three steps to a digital twin that understands your style as well as you do.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Step 1 */}
            <div className="animate-on-scroll opacity-0 translate-y-6 transition-all duration-700 glass-card p-8 rounded-3xl border flex flex-col gap-6 hover:-translate-y-2 cursor-default"
              style={{ borderColor: 'var(--stitch-outline-variant)', borderWidth: '1px' }}>
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center" style={{ background: 'rgba(0, 184, 169, 0.2)' }}>
                <span className="material-symbols-outlined text-3xl" style={{ color: 'var(--brand-primary)' }}>accessibility_new</span>
              </div>
              <div className="space-y-2">
                <h3 className="text-headline-md" style={{ color: 'var(--stitch-on-surface)' }}>1. Scan & Map</h3>
                <p className="text-body-md" style={{ color: 'var(--stitch-on-surface-variant)' }}>
                  Our AI analyzes your body proportions from a single photo to create a precise 3D avatar with 98.5% accuracy.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="animate-on-scroll opacity-0 translate-y-6 transition-all duration-700 glass-card p-8 rounded-3xl border flex flex-col gap-6 hover:-translate-y-2 cursor-default"
              style={{ borderColor: 'var(--stitch-outline-variant)', borderWidth: '1px', transitionDelay: '0.15s' }}>
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center" style={{ background: 'rgba(252, 105, 92, 0.2)' }}>
                <span className="material-symbols-outlined text-3xl" style={{ color: 'var(--brand-accent)' }}>checkroom</span>
              </div>
              <div className="space-y-2">
                <h3 className="text-headline-md" style={{ color: 'var(--stitch-on-surface)' }}>2. Virtual Stitch</h3>
                <p className="text-body-md" style={{ color: 'var(--stitch-on-surface-variant)' }}>
                  Garments are dynamically draped over your avatar, simulating real fabric physics and lighting conditions.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="animate-on-scroll opacity-0 translate-y-6 transition-all duration-700 glass-card p-8 rounded-3xl border flex flex-col gap-6 hover:-translate-y-2 cursor-default"
              style={{ borderColor: 'var(--stitch-outline-variant)', borderWidth: '1px', transitionDelay: '0.3s' }}>
              <div className="w-14 h-14 rounded-2xl iridescent-gradient flex items-center justify-center">
                <span className="material-symbols-outlined text-3xl text-white">magic_button</span>
              </div>
              <div className="space-y-2">
                <h3 className="text-headline-md" style={{ color: 'var(--stitch-on-surface)' }}>3. Confidence Fit</h3>
                <p className="text-body-md" style={{ color: 'var(--stitch-on-surface-variant)' }}>
                  See exactly how sizes and fabrics will feel before you buy. No more guessing, just perfect style.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Trending Now (Dark Bento Grid) ──────────────────────── */}
      <section className="py-12 overflow-hidden" style={{ background: 'var(--stitch-on-surface)', color: 'white' }}>
        <div className="max-w-[1440px] mx-auto px-5 md:px-20">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-headline-lg font-heading text-white">Trending Now</h2>
            <Link
              to="/shop"
              className="text-label-md border-b pb-1"
              style={{ color: 'var(--stitch-primary-fixed)', borderColor: 'var(--stitch-primary-fixed)' }}
            >
              View Global Feed
            </Link>
          </div>

          <div className="grid grid-cols-4 grid-rows-2 gap-4 h-[400px] md:h-[700px]">
            {/* Main (spans 2 cols, 2 rows) */}
            <div className="col-span-2 row-span-2 relative rounded-3xl overflow-hidden group">
              <img
                alt="Main Trend"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                src="https://lh3.googleusercontent.com/aida/AP1WRLtC5Wg5EL_hhfs2tJnkhYDKY61sNZtAARdvcChCpVPt0S_IyYXihnD5viRyonuXTQ660jilp7lt5o7FOP1g7XcSvf2RI_DpUAAZ8TFJI-ZZ3xYtGCY_myP_0FI4qDawTS6jay_THMrxaWY_CxjdwaaWTAqpxa0mT3koi_oXr35npjFdz6rVT5Jybe2KEEXU8xtHCaARuUB13hkD27TzjHIW9lgryxGoTQOYi_yX2j67OSIkb78GKTt5ao0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-8 left-8">
                <span className="px-3 py-1 rounded-full text-label-sm mb-2 inline-block text-white" style={{ background: 'rgba(0, 106, 97, 0.9)' }}>
                  Top Trend
                </span>
                <h4 className="text-headline-md font-heading text-white mt-2">The Glass-Fabric Revolution</h4>
              </div>
            </div>

            {/* Top right */}
            <div className="col-span-2 row-span-1 relative rounded-3xl overflow-hidden group">
              <img
                alt="Trend Item"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                src="https://lh3.googleusercontent.com/aida/AP1WRLv7uzfcxVlHUeQwXf47-4xvmTaGLmpSImtWe_9wRG0WiVeH2N9miB4172NhI1VGehFhY1gqprlXaF81zMM5Dvr18BTNJDnJeozY-W2W7IIinVQWRKEtqGNTjtwsKzgMxQ5b-gIBPfSjPdXIhw3GyUUorp_daKyX7PHXQXsDu_Gp-GYSc7hXpsOSuhfa2KdaoKDFBcdr5BWgeZgvh3l66kHAVmaMsjz9qi-Bobp3J6iq9pIMjRYbf9ysxRY"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </div>

            {/* Bottom left */}
            <div className="col-span-1 row-span-1 relative rounded-3xl overflow-hidden group">
              <img
                alt="Trend Fabric"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                src="https://lh3.googleusercontent.com/aida/AP1WRLuEzkAjq2h_9zl2nyl_YqU8jLJsLT2cQo0ENr3naf7d2leNDo8-irrrhPfwkaGuOZmiiiqJpvs7YpM3WgfoLhu-R9EPkPoHJWBqIUCn-3BSuvcxTYeEk0PSecliZeaicjfOPbncmgGfe1V5bABIv3EjC9dz9aZJqh3otgaCVJHnTw1jfbb-aTGC2PnJQrqDetJuH6HaB1HjF3NSHerGoSgQwmuu2GIgTKa_7KewyvKqufOsHOx7qxS2a0c"
              />
            </div>

            {/* Bottom right */}
            <div className="col-span-1 row-span-1 relative rounded-3xl overflow-hidden group">
              <img
                alt="Trend Portrait"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                src="https://lh3.googleusercontent.com/aida/AP1WRLt1hl2vMnCApamKQTPa9TakdQemPbTPXT9oRWyjRYibgbePbRuB8p4dng-udpOAK0rF902cREt7G5D-7zNve3L5Y9ZExQ9IcqGCS4RiEWp_A3awNyAAn8jK3MVanmjbz6k0tlHKGNVOtmrrX_aiuhZgxDFeizGGjyk3nUwRyoW96b2xE8Hu8XpTMNjD1hxPxTEFonAjhRJZnBvUdegExl2LTcD5OSaLmOwEfBjdZx7exKzsgEgxbM1qHyE"
              />
            </div>
          </div>
        </div>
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
