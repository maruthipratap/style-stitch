import React, { useEffect, useState } from 'react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import api from '../utils/api';
import useCartStore from '../context/CartContext';

const Shop = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { addItem } = useCartStore();
  const [activeFilter, setActiveFilter] = useState('Material');

  const category = searchParams.get('category') || '';
  const subcategory = searchParams.get('subcategory') || '';

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        let url = '/products?';
        if (category) url += `category=${category}&`;
        if (subcategory) url += `subcategory=${subcategory}&`;
        const { data } = await api.get(url);
        setProducts(data.data || []);
      } catch (err) {
        console.error('Failed to fetch products:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [category, subcategory]);

  const filters = [
    { icon: 'body_fat', label: 'Silhouette' },
    { icon: 'eco', label: 'Material' },
    { icon: 'psychology_alt', label: 'Eco-Score' },
    { icon: 'straighten', label: 'Fit' },
    { icon: 'auto_awesome', label: 'Trending' },
  ];

  const chips = ['Body Type: Athletic', 'Skin Tone', 'Minimalist Vibe', 'Occasion', 'Sustainability'];

  // Fallback products when API returns empty
  const fallbackProducts = [
    {
      _id: '1',
      name: 'Structured Wool Overcoat',
      price: 1250,
      images: ['https://lh3.googleusercontent.com/aida/AP1WRLuLN12XWfSmSezGF81g2WggbIxDWk2Jl21fnd969L3u29zeXKrN2AG6pmLfkwWuW43kU1TJozCMhEsSJ5J01jvss-k6kj1sMQ41aSJ_EGLENHCimyert2RWAk-T5yrOs_lUoMoXBlx-lF-jQ-MgweoGswj7-FB8IxqtVXO9dnzi5DIb2-vR0MoItKhNyOHsVDD3BWsF5ohd8uzE1-edvH_cYD1tJBFWy1d7997bWCW9tqjA6pMgd6cq5Eg'],
      ecoScore: '9.8',
    },
    {
      _id: '2',
      name: 'Silk Cascade Evening Dress',
      price: 890,
      images: ['https://lh3.googleusercontent.com/aida/AP1WRLtEJUytrWmKmVQ0PjsZlFnUD2Y5H7kCYfCFgIet3Simpr9ooko974CZPMg9mUUVdtJhIb2BiFV5zcc7LwsS1cFZxrNumTxydlr9tTHZKNlscV3nSc8pumWXgIrCO8jzol-gyu4YIemEpkknntshFgnLbJMxYXBiDTZV32yEV1_yU-QEBXiqw7cwoQZxBBMENAvYglxQqDbMjXfXqF7eq02wNW7jgIL5bLYJk5uDduALmt7IgHwPPfssnbI'],
      ecoScore: 'Trending Now',
      isFavorited: true,
    },
    {
      _id: '3',
      name: 'Architectural Navy Blazer',
      price: 640,
      images: ['https://lh3.googleusercontent.com/aida/AP1WRLv2ofQL2LidQ1anqZYxG1tB2PVc6V-sb4tnCchqGPiEXGsA8T-0F81G-0yo-zhUJDtwqKhRL97h4p-zFs79SHMxDM3_dCcrHAOEK4BnPVoi7tL-adgGSmToJzFTykETQ1m6p1JwyRLhUYTozpNAyPxgfsp3AxVk3XHJOkfIkmlune4VPPIJZ7WYiPclSeO0AHuBeWW4DfIwKSMRs8MtBMB0D_eTLvrI1cPjHLwgmfWzrhkafg56kXldQ6U'],
      ecoScore: 'Precision Tailored',
      aiPerfectFit: true,
    },
    {
      _id: '4',
      name: 'Organic Cashmere Knit',
      price: 450,
      images: ['https://lh3.googleusercontent.com/aida/AP1WRLtgnKHNV02mpzKB0Mr_BFN2dInEJsEv5v6JHsE_ADargpPj6Gw-s4PmAesBCMm8Fh9wzjaIMP8pnY03pmTE02MSLtz843htB-cqaiI1-0K0waGKL3jZNzJ4WMKHtr7XaztwerRH6Vwq3X6bIRCsMf4YKl1AaWGZxYm2-OX5WSUooo-xchCOIoCCgVvT-KWzgETKiB91HkhqPIN_N_mb2SZcj7ROKENKSXpgjJqoT18SmYnMGFPdyEf3Zg'],
      ecoScore: 'Carbon Neutral',
    },
  ];

  const displayProducts = products.length > 0 ? products : fallbackProducts;

  return (
    <div className="min-h-screen" style={{ background: 'var(--stitch-surface)' }}>
      {/* ─── Side Navigation / Filters ────────────────────────── */}
      <aside
        className="fixed left-0 top-0 h-full w-64 z-30 hidden lg:flex flex-col gap-6 p-6 pt-24"
        style={{
          background: 'rgba(255, 241, 236, 0.8)',
          backdropFilter: 'blur(24px)',
          borderRight: '1px solid rgba(108, 122, 119, 0.05)',
          boxShadow: '20px 0 40px rgba(107, 95, 91, 0.05)',
        }}
      >
        <div className="mb-4">
          <div className="flex items-center gap-3 mb-1">
            <span className="material-symbols-outlined" style={{ color: 'var(--brand-primary)', fontSize: '20px' }}>tune</span>
            <h3 className="text-[18px] font-semibold" style={{ color: 'var(--brand-primary)' }}>Advanced Curation</h3>
          </div>
          <p className="text-label-sm" style={{ color: 'var(--stitch-on-surface-variant)' }}>AI Fit & Ethics</p>
        </div>

        <div className="flex flex-col gap-2">
          {filters.map((f) => (
            <button
              key={f.label}
              onClick={() => setActiveFilter(f.label)}
              className={`flex items-center gap-4 p-3 rounded-xl transition-all ${
                activeFilter === f.label ? 'font-bold' : 'hover:translate-x-1'
              }`}
              style={{
                color: activeFilter === f.label ? 'var(--brand-primary)' : 'var(--stitch-on-surface-variant)',
                background: activeFilter === f.label ? 'rgba(0, 184, 169, 0.3)' : 'transparent',
              }}
            >
              <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>{f.icon}</span>
              <span className="text-label-sm">{f.label}</span>
            </button>
          ))}
        </div>

        <div className="mt-auto">
          <button
            className="w-full py-3 rounded-full text-label-md text-white luxury-shadow hover:scale-[1.02] active:scale-95 transition-all"
            style={{ background: 'var(--brand-accent)' }}
          >
            Save Preferences
          </button>
        </div>
      </aside>

      {/* ─── Main Content ─────────────────────────────────────── */}
      <main className="pt-4 lg:ml-64 px-5 md:px-10 pb-24">
        {/* Header */}
        <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-headline-lg font-heading mb-2" style={{ color: 'var(--stitch-on-surface)' }}>
              New Arrivals
            </h1>
            <p className="text-body-md" style={{ color: 'var(--stitch-on-surface-variant)' }}>
              {displayProducts.length} items curated for your silhouette
            </p>
          </div>

          {/* Quick Filter Chips */}
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {chips.map((chip, i) => (
              <button
                key={chip}
                className={`px-4 py-2 rounded-full text-label-sm whitespace-nowrap border transition-colors ${
                  i === 0 ? 'font-bold' : ''
                }`}
                style={{
                  background: i === 0 ? 'var(--stitch-primary-container)' : 'var(--stitch-surface)',
                  color: i === 0 ? 'var(--stitch-on-primary-container)' : 'var(--stitch-on-surface)',
                  borderColor: i === 0 ? 'rgba(0, 106, 97, 0.2)' : 'rgba(108, 122, 119, 0.2)',
                }}
              >
                {chip}
              </button>
            ))}
          </div>
        </header>

        {/* Product Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-8">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="animate-pulse space-y-4">
                <div className="aspect-[3/4] rounded-xl shimmer" />
                <div className="h-4 w-2/3 rounded shimmer" />
                <div className="h-3 w-1/3 rounded shimmer" />
              </div>
            ))}
          </div>
        ) : (
          <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-8">
            {displayProducts.map((product, index) => (
              <div
                key={product._id}
                className="group relative flex flex-col"
                style={{ animation: `staggerIn 0.8s ease-out ${index * 0.1}s forwards`, opacity: 0 }}
              >
                <Link to={`/products/${product._id}`}>
                  <div
                    className={`aspect-[3/4] rounded-xl overflow-hidden mb-4 relative luxury-shadow ${
                      product.aiPerfectFit ? 'border-2 shimmer-active' : ''
                    }`}
                    style={{
                      background: 'var(--stitch-surface-container)',
                      borderColor: product.aiPerfectFit ? 'rgba(0, 106, 97, 0.3)' : 'transparent',
                    }}
                  >
                    <img
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      src={product.images?.[0] || '/placeholder.jpg'}
                    />

                    {/* Favorite */}
                    <button
                      className="absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center text-white hover:opacity-80 transition-all"
                      style={{ background: 'rgba(255, 255, 255, 0.2)', backdropFilter: 'blur(8px)' }}
                      onClick={(e) => e.preventDefault()}
                    >
                      <span
                        className={`material-symbols-outlined ${product.isFavorited ? 'filled' : ''}`}
                        style={{ fontSize: '20px' }}
                      >
                        favorite
                      </span>
                    </button>

                    {/* AI Perfect Fit Badge */}
                    {product.aiPerfectFit && (
                      <div
                        className="absolute top-3 left-3 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest flex items-center gap-1 text-white"
                        style={{ background: 'var(--brand-primary)' }}
                      >
                        <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>bolt</span>
                        AI Perfect Fit
                      </div>
                    )}

                    {/* Hover Pulse Overlay */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none"
                      style={{ background: 'rgba(0, 106, 97, 0.1)' }}>
                      <div className="w-20 h-20 rounded-full border-2 border-white/50 animate-pulse" />
                    </div>
                  </div>
                </Link>

                <div className="flex flex-col gap-1">
                  <h3 className="text-label-md tracking-tight" style={{ color: 'var(--stitch-on-surface)' }}>
                    {product.name}
                  </h3>
                  <div className="flex justify-between items-center">
                    <p className="text-body-md font-bold" style={{ color: 'var(--brand-primary)' }}>
                      ${product.price?.toLocaleString() || '0'}
                    </p>
                    <span className="text-label-sm" style={{ color: 'var(--stitch-on-surface-variant)' }}>
                      {product.ecoScore || 'Eco-Rated'}
                    </span>
                  </div>

                  {/* Try on Me Button */}
                  <Link
                    to="/tryon"
                    className="mt-4 w-full py-3 rounded-xl text-label-md luxury-shadow hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 text-white"
                    style={{ background: 'linear-gradient(to right, var(--brand-primary), var(--stitch-primary-container))' }}
                  >
                    <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>auto_fix</span>
                    Try on Me
                  </Link>
                </div>
              </div>
            ))}
          </section>
        )}

        {/* Loading Indicator */}
        <div className="mt-16 flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 rounded-full animate-spin" style={{ borderColor: 'rgba(0, 106, 97, 0.2)', borderTopColor: 'var(--brand-primary)' }} />
          <p className="text-label-sm tracking-widest uppercase" style={{ color: 'var(--stitch-on-surface-variant)' }}>
            Loading More Curations
          </p>
        </div>
      </main>

      {/* ─── Floating AI Stylist FAB ──────────────────────────── */}
      <button
        onClick={() => navigate('/stylist')}
        className="fixed bottom-24 md:bottom-10 right-10 w-16 h-16 rounded-full flex items-center justify-center text-white shadow-2xl z-40 group hover:scale-110 active:scale-95 transition-all"
        style={{ background: 'linear-gradient(135deg, var(--brand-primary), var(--brand-accent))' }}
      >
        <span className="material-symbols-outlined filled text-[32px] group-hover:rotate-12 transition-transform">
          temp_preferences_eco
        </span>
        <div
          className="absolute -top-12 right-0 px-4 py-2 rounded-lg text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-xl"
          style={{ background: 'var(--stitch-inverse-surface)', color: 'var(--stitch-inverse-on-surface)' }}
        >
          Ask Your AI Stylist
        </div>
      </button>
    </div>
  );
};

export default Shop;
