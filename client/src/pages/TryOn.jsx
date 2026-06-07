import React, { useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import useAuthStore from '../context/AuthContext';
import SelfieUploader from '../components/SelfieUploader';
import TryOnViewer from '../components/TryOnViewer';

const TryOn = () => {
  const { user } = useAuthStore();
  const [selfieUrl, setSelfieUrl] = useState(user?.selfie || '');
  const [selectedGarment, setSelectedGarment] = useState(null);
  const [tryOnResult, setTryOnResult] = useState(null);
  const [activePose, setActivePose] = useState('Stand');
  const [videoPreview, setVideoPreview] = useState(false);
  const [lighting, setLighting] = useState(75);
  const [activeScene, setActiveScene] = useState(0);
  const [activeColor, setActiveColor] = useState(0);

  const handleSelfieCapture = useCallback((url) => {
    setSelfieUrl(url);
  }, []);

  const handleTryOnComplete = useCallback((result) => {
    setTryOnResult(result);
  }, []);

  const scenes = [
    { bg: 'var(--stitch-surface)', border: 'var(--brand-primary)' },
    { bg: '#e2e8f0', border: 'transparent' },
    { bg: '#fffbeb', border: 'transparent' },
  ];

  const colorSwatches = [
    { color: '#00423c', name: 'Emerald' },
    { color: '#EDE4D9', name: 'Sand' },
    { color: '#1C1C19', name: 'Onyx' },
  ];

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--stitch-surface)' }}>
      {/* ─── Main Layout ──────────────────────────────────────── */}
      <main className="flex-1 relative flex flex-col md:flex-row overflow-hidden max-w-[1440px] mx-auto w-full">
        {/* ─── Try-On Canvas (70%) ────────────────────────────── */}
        <section className="relative flex-1 h-[614px] md:h-auto overflow-hidden group" style={{ background: 'var(--stitch-surface-dim)' }}>
          {selfieUrl && tryOnResult ? (
            <TryOnViewer
              originalImage={selfieUrl}
              tryOnImage={tryOnResult.resultImage}
              productName={tryOnResult.productName}
            />
          ) : selfieUrl ? (
            <img
              alt="Your selfie"
              className="w-full h-full object-cover"
              src={selfieUrl}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <img
                alt="Virtual Try-On Model"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida/AP1WRLuxrVsuXatS03Z1vf7eTmlrYfUeZiOYywM74S83B6MNTYMJ6hjYWkLS_LZ_IyYdurlnERKQWA_U-UpUIBWmmc3wX1CLwLm1JhAVr8A3rDos-8fLlRl00p3pvsib4Ed30jKwAm5z5TYNV1JMEwTtX98GnxKJ4dQ1UUhG16sc582Kw7ZnHF4WVkyNEYwEgXfkxCK3NqE5QrRrbodSo4AAJj1h6Xj34OxO8TharG9DF_e2l_rGIcd8jK_8Jg"
              />
            </div>
          )}

          {/* Canvas HUD: Item Info */}
          <div className="absolute top-6 left-6 right-6 flex justify-between items-start pointer-events-none">
            <div className="glass-card p-4 rounded-xl pointer-events-auto luxury-shadow">
              <span className="text-headline-md" style={{ color: 'var(--stitch-on-surface)' }}>
                {tryOnResult?.productName || 'Sculpted Silk Trench'}
              </span>
              <div className="flex items-center gap-3 mt-1">
                <span className="text-body-lg" style={{ color: 'var(--brand-primary)' }}>$895</span>
                <span className="h-4 w-px" style={{ background: 'rgba(108, 122, 119, 0.2)' }} />
                <button className="text-label-md underline flex items-center gap-1 hover:opacity-70"
                  style={{ color: 'var(--stitch-on-surface-variant)' }}>
                  <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>sync</span>
                  Change Item
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-2 pointer-events-auto">
              <div className="glass-card px-3 py-2 rounded-full flex items-center gap-2" style={{ color: 'var(--brand-primary)' }}>
                <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: 'var(--stitch-primary-container)' }} />
                <span className="text-label-sm uppercase tracking-wider">Fabric Physics: Active</span>
              </div>
              <div className="glass-card flex flex-col rounded-xl overflow-hidden divide-y" style={{ borderColor: 'rgba(108, 122, 119, 0.05)' }}>
                <button className="p-3 hover:opacity-70 transition-colors">
                  <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>add</span>
                </button>
                <button className="p-3 hover:opacity-70 transition-colors">
                  <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>remove</span>
                </button>
                <button className="p-3 hover:opacity-70 transition-colors">
                  <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>center_focus_strong</span>
                </button>
              </div>
            </div>
          </div>

          {/* Canvas Controls: Bottom Overlay */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-6 w-full px-6">
            <div className="glass-card p-4 rounded-2xl flex flex-wrap justify-center items-center gap-8 w-full max-w-2xl">
              {/* Pose Selector */}
              <div className="flex flex-col gap-2">
                <label className="text-label-sm uppercase text-center" style={{ color: 'var(--stitch-on-surface-variant)' }}>Movement Pose</label>
                <div className="flex gap-1 p-1 rounded-full" style={{ background: 'rgba(251, 234, 229, 0.5)' }}>
                  {['Stand', 'Walk', 'Turn'].map((pose) => (
                    <button
                      key={pose}
                      onClick={() => setActivePose(pose)}
                      className={`px-4 py-1.5 rounded-full text-label-md transition-all ${
                        activePose === pose ? 'text-white' : ''
                      }`}
                      style={{
                        background: activePose === pose ? 'var(--brand-primary)' : 'transparent',
                        color: activePose === pose ? 'white' : 'var(--stitch-on-surface-variant)',
                      }}
                    >
                      {pose}
                    </button>
                  ))}
                </div>
              </div>

              {/* Video Toggle */}
              <div className="flex flex-col gap-2 items-center">
                <label className="text-label-sm uppercase" style={{ color: 'var(--stitch-on-surface-variant)' }}>5s Preview</label>
                <button
                  onClick={() => setVideoPreview(!videoPreview)}
                  className="w-12 h-6 rounded-full relative transition-colors"
                  style={{ background: videoPreview ? 'var(--stitch-primary-container)' : 'var(--stitch-surface-dim)' }}
                >
                  <div
                    className="absolute top-1 w-4 h-4 rounded-full transition-transform"
                    style={{
                      background: 'var(--brand-primary)',
                      left: videoPreview ? '28px' : '4px',
                    }}
                  />
                </button>
              </div>

              {/* Lighting */}
              <div className="flex flex-col gap-2 flex-1 min-w-[140px]">
                <label className="text-label-sm uppercase flex justify-between" style={{ color: 'var(--stitch-on-surface-variant)' }}>
                  Studio Lighting <span>{lighting}%</span>
                </label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={lighting}
                  onChange={(e) => setLighting(e.target.value)}
                  className="w-full h-1 rounded-lg appearance-none cursor-pointer"
                  style={{ accentColor: 'var(--brand-primary)', background: 'var(--stitch-surface-container)' }}
                />
              </div>

              {/* Scene */}
              <div className="flex flex-col gap-2">
                <label className="text-label-sm uppercase text-center" style={{ color: 'var(--stitch-on-surface-variant)' }}>Scene</label>
                <div className="flex gap-2">
                  {scenes.map((scene, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveScene(i)}
                      className="w-8 h-8 rounded-full cursor-pointer transition-all"
                      style={{
                        background: scene.bg,
                        border: `2px solid ${activeScene === i ? scene.border : 'transparent'}`,
                        boxShadow: activeScene === i ? `0 0 0 2px rgba(0, 106, 97, 0.2)` : 'none',
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─── Sidebar Panel (30%) ────────────────────────────── */}
        <aside
          className="w-full md:w-[380px] h-full p-8 flex flex-col gap-8 overflow-y-auto"
          style={{
            background: 'var(--stitch-surface-container-low)',
            borderLeft: '1px solid rgba(108, 122, 119, 0.1)',
          }}
        >
          {/* Upload Section */}
          {!selfieUrl && (
            <section>
              <h3 className="text-headline-md mb-4 flex items-center gap-2" style={{ color: 'var(--stitch-on-surface)' }}>
                Upload Your Photo
                <span className="material-symbols-outlined" style={{ color: 'var(--brand-primary)', fontSize: '20px' }}>photo_camera</span>
              </h3>
              <SelfieUploader onCapture={handleSelfieCapture} />
            </section>
          )}

          {/* Fit Precision Section */}
          <section>
            <h3 className="text-headline-md mb-4 flex items-center gap-2" style={{ color: 'var(--stitch-on-surface)' }}>
              Fit Precision
              <span className="material-symbols-outlined filled" style={{ color: 'var(--brand-primary)', fontSize: '20px' }}>verified</span>
            </h3>
            <div className="glass-card p-6 rounded-2xl relative overflow-hidden shimmer-active">
              <div className="flex items-center justify-between mb-2">
                <span className="text-label-md" style={{ color: 'var(--stitch-on-surface-variant)' }}>AI Recommendation</span>
                <span className="text-headline-md" style={{ color: 'var(--brand-primary)' }}>94%</span>
              </div>
              <div className="w-full h-3 rounded-full overflow-hidden" style={{ background: 'var(--stitch-surface-dim)' }}>
                <div
                  className="h-full rounded-full"
                  style={{ width: '94%', background: 'linear-gradient(to right, var(--stitch-primary-container), var(--brand-primary))' }}
                />
              </div>
              <p className="mt-4 text-body-md leading-relaxed" style={{ color: 'var(--stitch-on-surface-variant)' }}>
                Based on your <strong>Body Profile</strong>, size <strong>Medium (FR 38)</strong> will provide a tailored
                editorial drape while maintaining movement comfort.
              </p>
              <button className="mt-4 text-label-md flex items-center gap-1 hover:gap-2 transition-all" style={{ color: 'var(--brand-primary)' }}>
                View Measurements
                <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>arrow_forward</span>
              </button>
            </div>
          </section>

          {/* Color Swatches */}
          <section>
            <label className="text-label-sm uppercase mb-3 block" style={{ color: 'var(--stitch-on-surface-variant)' }}>
              Available Palettes
            </label>
            <div className="grid grid-cols-3 gap-3">
              {colorSwatches.map((swatch, i) => (
                <button
                  key={swatch.name}
                  onClick={() => setActiveColor(i)}
                  className="flex flex-col items-center gap-2 p-3 rounded-xl transition-all"
                  style={{
                    border: `2px solid ${activeColor === i ? 'var(--brand-primary)' : 'transparent'}`,
                    background: activeColor === i ? 'var(--stitch-surface)' : 'rgba(255, 248, 246, 0.5)',
                  }}
                >
                  <div className="w-8 h-8 rounded-full shadow-inner" style={{ background: swatch.color }} />
                  <span className="text-label-sm">{swatch.name}</span>
                </button>
              ))}
            </div>
          </section>

          {/* Stylist Tip */}
          <section className="mt-auto">
            <div className="p-4 rounded-xl" style={{ background: 'rgba(0, 106, 97, 0.05)', border: '1px solid rgba(0, 106, 97, 0.1)' }}>
              <div className="flex items-center gap-2 mb-2" style={{ color: 'var(--brand-primary)' }}>
                <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>magic_button</span>
                <span className="text-label-md">Stylist Tip</span>
              </div>
              <p className="text-body-md italic" style={{ color: 'var(--stitch-on-surface-variant)' }}>
                "The emerald tone perfectly complements your skin tone. Pair with neutral heels to elongate the silhouette."
              </p>
            </div>
          </section>
        </aside>
      </main>

      {/* ─── Bottom Actions Bar ────────────────────────────────── */}
      <footer
        className="fixed bottom-0 w-full z-40"
        style={{
          background: 'rgba(255, 248, 246, 0.8)',
          backdropFilter: 'blur(40px)',
          borderTop: '1px solid rgba(108, 122, 119, 0.1)',
          boxShadow: '0 -20px 40px rgba(107, 95, 91, 0.08)',
        }}
      >
        <div className="max-w-[1440px] mx-auto px-5 md:px-20 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 md:gap-4">
            <button className="flex items-center gap-2 px-4 py-3 rounded-xl hover:opacity-70 transition-colors"
              style={{ color: 'var(--stitch-on-surface-variant)' }}>
              <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>layers</span>
              <span className="text-label-md hidden sm:inline">Add to Outfit</span>
            </button>
            <button className="flex items-center gap-2 px-4 py-3 rounded-xl hover:opacity-70 transition-colors"
              style={{ color: 'var(--stitch-on-surface-variant)' }}>
              <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>favorite</span>
              <span className="text-label-md hidden sm:inline">Save to Closet</span>
            </button>
            <button className="flex items-center gap-2 px-4 py-3 rounded-xl hover:opacity-70 transition-colors"
              style={{ color: 'var(--stitch-on-surface-variant)' }}>
              <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>share</span>
              <span className="text-label-md hidden sm:inline">Share Look</span>
            </button>
          </div>

          <div className="flex items-center gap-6 w-full md:w-auto">
            <div className="hidden lg:flex flex-col items-end">
              <span className="text-label-sm" style={{ color: 'var(--stitch-on-surface-variant)' }}>Cart Total</span>
              <span className="text-headline-md" style={{ color: 'var(--stitch-on-surface)' }}>$895.00</span>
            </div>
            <button
              className="flex-1 md:flex-none px-12 py-4 rounded-full text-headline-md shadow-xl hover:-translate-y-1 hover:shadow-2xl transition-all active:scale-95 flex items-center justify-center gap-3 text-white font-bold"
              style={{ background: 'var(--stitch-secondary-container)' }}
            >
              Buy Now
              <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>shopping_bag</span>
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default TryOn;
