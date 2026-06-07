import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import useAuthStore from '../context/AuthContext';
import api from '../utils/api';

const Profile = () => {
  const { user, updateUser, logout } = useAuthStore();
  const [activeTab, setActiveTab] = useState('saved');
  const [stylePersonality, setStylePersonality] = useState('Minimalist');

  // Stitch design images
  const profileImage = user?.selfie || 'https://lh3.googleusercontent.com/aida/AP1WRLuU6TWSuyQGoAlevLRH_iZI-pgI5SsIMV6aj5SWMXg8CaN1oqftwxhJe4g9lafGDFssv4ichHB4CLOLqGsCdcDgfT8AA1ET_wsZtGCRg7WhKTPNuhgWWfIa4unszNrknjnJm05lsoyWm-vlQoesNm5CpccvmvXxCXiKzhM_9lOeLeSVJHuSSh5eDm7dFoMvfZjAOYhYrPHcFhSpd0hRVT8twU5d8F5b3LlCYvt0wGskUOZdfBt-IxPUAw';

  const savedLooks = [
    {
      large: true,
      image: 'https://lh3.googleusercontent.com/aida/AP1WRLs66rNIVH6a0K77jN9f1xNUjQTp_-6ZVBQ3ecUP_pUjxy3Z8N3WzNGzOpGqFRvzTUHt7GVQ_LIyvu-a8NTlP8eF8ItzmMDSh6jTJZQ7j8SpO_qYXWDO0FnEHI4aRIeN_jHrPmGzB1q7Xc5M6RDsXbozt9iAOdXlDPS2N8P6-e-RBr8BMM_wxw2UKuHhI8UwsvuyGp4YPzgYmDX_vB8qxNLhgvG6rqwWw-4KuDUWFUr6M-KEpusJ4uKZ14M',
      name: 'Satin Evening Gown',
      fitMatch: '98% Fit Match',
    },
    {
      video: true,
      image: 'https://lh3.googleusercontent.com/aida/AP1WRLs--asIhoVqhDFj1yPd10O9IKT6rBJ_yEdvPa9uyhl3FyW7JlHDlgGff4q_2WEX7sx4u83vrw625Orzpt6CDGe7GM7XhMEGBiz2cS-YW2Zr1r-Hwn9qqxmw6gPNoQj16lv5r6H_OOHwsg8CjvpGKeX8AFlVavL6TYq-wIQFzmvxnOmfVyI1xTctnvkIt8hZVP0nt0D2QRBa1izvJQ4Y8Cd9ALvoM0gxQLJKkUbOg54kHWw6yZScLAvSLFQ',
      name: 'Autumn Walk Reel',
    },
    {
      image: 'https://lh3.googleusercontent.com/aida/AP1WRLvzhSNzQ8y0DlUV3za6d5mLYtvKzHpALM-A5OT12MAukWoszs8tQSNDvV0QkFSkANahjE_WGsowrEbdBPgHA-wmoOie9kT9U1MtWvNJgAZi3XJ9v1Rfsl23tNaNxuo3YERqHgDPdYuAFUSFoOnzdw4EoxenyMRNcMlYujBcXYZoJHJgpVwoyNWlZwF-TBdzeuxyF_Eo-4O7jiwbC-iQaHkaVoGqTrXXCzi4TqVZeRIIvCnQDeUOCyy4nlk',
      name: 'Wool Statement Coat',
      category: 'Outerwear',
    },
    {
      image: 'https://lh3.googleusercontent.com/aida/AP1WRLstizwjuQdRNMif6j5g6Qc0Puin4OunBApvR9h8E7FKW7dGZS6m3QsxmBH68x10wQ7WK3gVGCpxJmOhez0ZzUaV5weucxpgod-KfldcltZfER688ULC0rVgT8hGn4YQPVydGLKt7MBRKBar2NxO4xVBVf5AI_MP3DSlaSr_-sLQnaBOGpDvp9hs3nFmGsVZ3hW1ubsprkWiK8-6M3U2Xjge9fZILPtDTDk4m-i2fnTMsdU4wW0TvKQg5Q0',
      name: 'Coral Twist Stiletto',
      category: 'Accessories',
    },
  ];

  const tabs = [
    { key: 'saved', icon: 'bookmark', label: 'Saved Looks' },
    { key: 'closet', icon: 'checkroom', label: 'My Closet' },
    { key: 'history', icon: 'history', label: 'Try-On History' },
    { key: 'journey', icon: 'auto_fix_high', label: 'Style Journey' },
  ];

  const personalities = ['Minimalist', 'Bohemian', 'Avant-Garde'];

  return (
    <div className="min-h-screen" style={{ background: 'var(--stitch-background)', color: 'var(--stitch-on-surface)' }}>
      <main className="pt-6 pb-32 md:pb-12 max-w-[1440px] mx-auto px-5 md:px-20">
        {/* ─── Profile Header ────────────────────────────── */}
        <section className="flex flex-col md:flex-row gap-8 mb-12 items-center md:items-start animate-fade-in">
          <div className="relative group">
            <div className="w-32 h-32 md:w-44 md:h-44 rounded-full overflow-hidden shadow-lg transition-transform group-hover:scale-105"
              style={{ border: '4px solid var(--stitch-surface-container-high)' }}>
              <img className="w-full h-full object-cover" src={profileImage} alt="Profile" />
            </div>
            <div className="absolute -bottom-2 -right-2 px-3 py-1 rounded-full text-label-sm shadow-md flex items-center gap-1"
              style={{
                background: 'var(--stitch-secondary-container)',
                color: 'white',
                border: '2px solid var(--stitch-surface)',
              }}>
              <span className="material-symbols-outlined" style={{ fontSize: '14px', fontVariationSettings: "'FILL' 1" }}>stars</span>
              Style Visionary
            </div>
          </div>

          <div className="flex-1 text-center md:text-left">
            <h1 className="text-headline-lg mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
              {user?.name || 'Julianne Sterling'}
            </h1>
            <p className="italic mb-6" style={{ color: 'var(--stitch-on-surface-variant)' }}>
              "Curating a conscious wardrobe that bridges timeless elegance with AI precision."
            </p>
            <div className="flex flex-wrap justify-center md:justify-start gap-4">
              {[
                { icon: 'straighten', label: 'Height', value: '172', unit: 'cm' },
                { icon: 'accessibility_new', label: 'Body Type', value: 'Hourglass' },
                { icon: 'palette', label: 'Skin Tone', value: 'Warm Beige' },
              ].map(stat => (
                <div key={stat.label} className="flex items-center gap-3 px-4 py-3 rounded-xl"
                  style={{ background: 'var(--stitch-surface-container-low)', border: '1px solid rgba(108,122,119,0.1)' }}>
                  <span className="material-symbols-outlined" style={{ color: 'var(--brand-primary)' }}>{stat.icon}</span>
                  <div>
                    <p className="text-label-sm uppercase tracking-wider" style={{ color: 'var(--stitch-outline)' }}>{stat.label}</p>
                    <p className="font-semibold">
                      {stat.value}{stat.unit && <span className="text-label-sm ml-0.5">{stat.unit}</span>}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── Main Content Grid ─────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: Tabs & Content */}
          <div className="lg:col-span-8 space-y-6">
            {/* Tabs */}
            <div className="flex overflow-x-auto pb-2 gap-4 sticky top-[72px] z-40" 
              style={{ borderBottom: '1px solid rgba(108,122,119,0.1)', background: 'var(--stitch-background)', scrollbarWidth: 'none' }}>
              {tabs.map(tab => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className="px-6 py-3 whitespace-nowrap text-label-md flex items-center gap-2 transition-colors"
                  style={{
                    color: activeTab === tab.key ? 'var(--brand-primary)' : 'var(--stitch-on-surface-variant)',
                    borderBottom: activeTab === tab.key ? '2px solid var(--brand-primary)' : '2px solid transparent',
                    fontWeight: activeTab === tab.key ? 'bold' : 'normal',
                  }}
                >
                  <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>{tab.icon}</span>
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Saved Looks Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {savedLooks.map((item, i) => (
                <div
                  key={i}
                  className={`${item.large ? 'col-span-2 row-span-2' : ''} relative rounded-2xl overflow-hidden glass-card group cursor-pointer`}
                  style={{ border: '1px solid rgba(108,122,119,0.1)', height: item.large ? undefined : item.video ? '16rem' : undefined }}
                >
                  <img
                    className={`w-full h-full object-cover transition-transform duration-700 ${item.large ? 'group-hover:scale-110' : ''}`}
                    src={item.image}
                    alt={item.name}
                    style={{ minHeight: item.video ? '16rem' : item.large ? undefined : '12rem' }}
                  />
                  {/* Large card overlay */}
                  {item.large && (
                    <>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                        <span className="self-start px-3 py-1 rounded-full text-label-sm mb-2 backdrop-blur-md"
                          style={{ background: 'rgba(0,106,97,0.8)', color: 'white' }}>
                          {item.fitMatch}
                        </span>
                        <h3 className="text-white font-semibold text-lg">{item.name}</h3>
                      </div>
                      <div className="absolute top-4 right-4 p-2 rounded-full" style={{ background: 'rgba(255,248,246,0.8)', backdropFilter: 'blur(8px)' }}>
                        <span className="material-symbols-outlined" style={{ color: 'var(--brand-primary)', fontVariationSettings: "'FILL' 1" }}>favorite</span>
                      </div>
                    </>
                  )}
                  {/* Video overlay */}
                  {item.video && (
                    <>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="p-3 rounded-full group-hover:scale-110 transition-transform"
                          style={{ background: 'rgba(0,106,97,0.2)', backdropFilter: 'blur(4px)', border: '1px solid rgba(255,255,255,0.3)' }}>
                          <span className="material-symbols-outlined text-white text-3xl">play_circle</span>
                        </div>
                      </div>
                      <div className="absolute bottom-4 left-4">
                        <p className="text-white text-label-sm font-semibold drop-shadow-md">{item.name}</p>
                      </div>
                    </>
                  )}
                  {/* Small product card */}
                  {!item.large && !item.video && item.category && (
                    <div className="p-3">
                      <p className="text-label-sm" style={{ color: 'var(--stitch-outline)' }}>{item.category}</p>
                      <p className="text-body-md font-semibold truncate">{item.name}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            {/* Gamification Card */}
            <div className="rounded-2xl p-6 shadow-sm text-white"
              style={{ background: 'linear-gradient(135deg, #006a61 0%, #ae3029 100%)', border: '1px solid rgba(108,122,119,0.1)' }}>
              <div className="flex justify-between items-start mb-6">
                <div>
                  <p className="text-label-sm opacity-80 uppercase tracking-widest">Style Loyalty</p>
                  <h2 className="text-headline-md">Style Points: 1250</h2>
                </div>
                <div className="p-2 rounded-xl" style={{ background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.3)' }}>
                  <span className="material-symbols-outlined text-2xl">trending_up</span>
                </div>
              </div>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-full flex items-center justify-center" style={{ border: '4px solid rgba(255,255,255,0.2)', background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(4px)' }}>
                  <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>local_fire_department</span>
                </div>
                <div>
                  <p className="text-label-sm opacity-80">Daily Streak</p>
                  <p className="text-body-lg font-bold">5 Days Active</p>
                </div>
              </div>
              <div className="space-y-4">
                <p className="text-label-sm opacity-80 pt-4 mb-2" style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}>Unlocked Badges</p>
                <div className="flex gap-3">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center shadow-lg"
                    style={{ background: 'var(--stitch-secondary)', color: 'white', border: '1px solid rgba(255,255,255,0.2)' }} title="Sustainable Shopper">
                    <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>eco</span>
                  </div>
                  <div className="w-10 h-10 rounded-full flex items-center justify-center shadow-lg"
                    style={{ background: 'var(--stitch-primary-container)', color: 'var(--stitch-on-primary-container)', border: '1px solid rgba(255,255,255,0.2)' }} title="Trend Setter">
                    <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>bolt</span>
                  </div>
                  <div className="w-10 h-10 rounded-full flex items-center justify-center shadow-lg"
                    style={{ background: 'rgba(255,248,246,0.2)', color: 'white', border: '1px solid rgba(255,255,255,0.2)' }}>
                    <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>more_horiz</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Settings Card */}
            <div className="rounded-2xl p-6" style={{ background: 'var(--stitch-surface-container)', border: '1px solid rgba(108,122,119,0.1)' }}>
              <h3 className="text-headline-md mb-6 flex items-center gap-2">
                <span className="material-symbols-outlined" style={{ color: 'var(--brand-primary)' }}>settings</span>
                Personalization
              </h3>
              <div className="space-y-6">
                {/* Style Personality */}
                <div>
                  <label className="block text-label-sm uppercase tracking-wider mb-2" style={{ color: 'var(--stitch-outline)' }}>Style Personality</label>
                  <div className="flex flex-wrap gap-2">
                    {personalities.map(p => (
                      <button
                        key={p}
                        onClick={() => setStylePersonality(p)}
                        className="px-4 py-1.5 rounded-full text-label-sm cursor-pointer transition-colors"
                        style={{
                          background: stylePersonality === p ? 'var(--brand-primary)' : 'var(--stitch-surface)',
                          color: stylePersonality === p ? 'white' : 'var(--stitch-on-surface-variant)',
                          border: `1px solid ${stylePersonality === p ? 'transparent' : 'rgba(108,122,119,0.2)'}`,
                        }}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Settings Links */}
                <div className="space-y-4 pt-4" style={{ borderTop: '1px solid rgba(108,122,119,0.1)' }}>
                  {[
                    { icon: 'square_foot', label: 'Precision Fit Settings', action: 'chevron_right' },
                    { icon: 'notifications', label: 'Personal Stylist Alerts', action: 'chevron_right' },
                    { icon: 'privacy_tip', label: 'Data & Body Privacy', action: 'verified', actionColor: 'var(--brand-primary)' },
                  ].map(item => (
                    <div key={item.label} className="flex justify-between items-center cursor-pointer p-2 rounded-xl transition-colors hover:opacity-80"
                      style={{ ':hover': { background: 'var(--stitch-surface-container-high)' } }}>
                      <div className="flex items-center gap-3">
                        <span className="material-symbols-outlined" style={{ color: 'var(--stitch-outline)' }}>{item.icon}</span>
                        <span className="text-body-md">{item.label}</span>
                      </div>
                      <span className="material-symbols-outlined" style={{ color: item.actionColor || 'var(--stitch-outline)' }}>{item.action}</span>
                    </div>
                  ))}
                </div>

                <button className="w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 mt-4 transition-colors hover:opacity-80"
                  style={{ border: '1.5px solid var(--brand-primary)', color: 'var(--brand-primary)' }}>
                  <span className="material-symbols-outlined">refresh</span>
                  Update Body Profile
                </button>
              </div>
            </div>

            {/* AI Stylist Tip */}
            <div className="rounded-2xl p-6 relative overflow-hidden" style={{ background: 'rgba(0,106,97,0.05)', border: '1px solid rgba(0,106,97,0.1)' }}>
              <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full blur-3xl" style={{ background: 'rgba(0,106,97,0.1)' }} />
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-2" style={{ color: 'var(--brand-primary)' }}>
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>lightbulb</span>
                  <span className="text-label-md font-bold uppercase tracking-widest">AI Stylist Tip</span>
                </div>
                <p className="text-body-md" style={{ color: 'var(--stitch-on-surface-variant)' }}>
                  Your current measurements suggest that wide-leg trousers in structured wool will enhance your <strong>Hourglass</strong> silhouette for the upcoming season.
                </p>
                <Link to="/shop" className="font-bold text-label-md mt-4 inline-block underline decoration-2 underline-offset-4" style={{ color: 'var(--brand-primary)' }}>
                  Browse Tailored Fits
                </Link>
              </div>
            </div>

            {/* Logout */}
            <button
              onClick={() => { logout(); }}
              className="w-full py-3 rounded-xl text-label-md font-semibold transition-colors hover:opacity-80"
              style={{ background: 'var(--stitch-error-container)', color: 'var(--stitch-on-error-container)' }}
            >
              Sign Out
            </button>
          </aside>
        </div>
      </main>
    </div>
  );
};

export default Profile;
