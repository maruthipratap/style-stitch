import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import api from '../utils/api';
import LoadingSpinner from '../components/LoadingSpinner';

const Unboxing = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const canvasRef = useRef(null);
  
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isOpening, setIsOpening] = useState(false);
  const [isOpened, setIsOpened] = useState(false);

  // Fallbacks for the unboxing screen
  const defaultModelImage = 'https://lh3.googleusercontent.com/aida/AP1WRLtfUChKlh6OqYK68ruGg1tSLQPisv1krLJIMsuduO6K0cZrYJikqpJm-1bMvidsiO-E6a8ZXipkeOdKS2gxZLUxLZaLtzU3BIPbUWfuqiUPqs8QQU2EflLsg_FHVpH4wcXgYnDptDBrt_zqYX5ho_XNPIG7mMJ2mW5caJl-hqhpn5bSRdF1zr0qDyhW1DdpEbwfEl7J7bhwof2HzSLYYL9H_LOQOPtqiSX0YMxtYsnlc1WUE_mV44062Q';
  const defaultItemName = 'The Ethereal Silk Slip';
  const editorialBackground = 'https://lh3.googleusercontent.com/aida/AP1WRLt_E-jkoDV37_4zmQG8pZ0GE5BAm2skWNue53bSRk3IqHjVBCQ5iziPk9ATwqu9LT98HEADrrEKgzTukQQ01-vCmB_cQoPH2MCx5oR5lEYf81_t1Sl0jTg4_kzo0Xc6cyI4ENhYwMCV58LNWZrySWMagQ26ZEkaEJhRTpaM5_GIkBbqbicTk8hKF-FU37PvBEmOW2cf0kCGhemfBlCoR5PAEAueaZPu5tASHaC6n8CyMs-px4Whmrz5I6U';

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        if (orderId) {
          const { data } = await api.get(`/orders/${orderId}`);
          setOrder(data.data);
        }
      } catch (err) {
        console.warn('Failed to load order, showing demo unboxing.', err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrder();
  }, [orderId]);

  // Particle sparkle burst system using HTML5 Canvas
  useEffect(() => {
    if (!isOpening) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    // Resize canvas
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    const colors = ['#00b8a9', '#fbeae5', '#fc695c', '#6df8e7']; // Teal, Cream, Peach, Light Teal
    const count = 60;
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 8 + 3;
      particles.push({
        x: centerX,
        y: centerY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: Math.random() * 6 + 2,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: 1,
        decay: Math.random() * 0.015 + 0.01,
        rotation: Math.random() * 360,
        rotationSpeed: Math.random() * 4 - 2
      });
    }

    let animationFrame;
    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      let active = false;
      particles.forEach((p) => {
        if (p.alpha > 0) {
          active = true;
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.02; // slight gravity
          p.alpha -= p.decay;
          p.rotation += p.rotationSpeed;

          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate((p.rotation * Math.PI) / 180);
          ctx.globalAlpha = Math.max(0, p.alpha);
          ctx.fillStyle = p.color;
          
          // Draw star/sparkle
          ctx.beginPath();
          for (let j = 0; j < 5; j++) {
            ctx.lineTo(0, -p.size);
            ctx.rotate((36 * Math.PI) / 180);
            ctx.lineTo(0, -p.size / 2);
            ctx.rotate((36 * Math.PI) / 180);
          }
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        }
      });

      if (active) {
        animationFrame = requestAnimationFrame(render);
      }
    };

    render();
    return () => cancelAnimationFrame(animationFrame);
  }, [isOpening]);

  const handleOpenBox = () => {
    if (isOpening) return;
    setIsOpening(true);

    // Play a rustling/unlocking sound if available (mocked)
    try {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(440, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, audioCtx.currentTime + 0.5);
      gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.5);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.5);
    } catch (e) {
      // AudioContext blocked or not supported
    }

    setTimeout(() => {
      setIsOpened(true);
    }, 1200);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--stitch-surface)' }}>
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  const firstItem = order?.items?.[0];
  const garmentName = firstItem?.name || defaultItemName;
  const garmentImage = firstItem?.image || defaultModelImage;
  const garmentColor = firstItem?.color || 'Emerald Green';

  return (
    <div className="min-h-screen relative flex flex-col items-center justify-center overflow-hidden" style={{ background: 'var(--stitch-surface)' }}>
      
      {/* Canvas for Sparkles */}
      <canvas ref={canvasRef} className="absolute inset-0 z-40 pointer-events-none w-full h-full" />

      {/* Editorial Parallax Background */}
      <div className="absolute inset-0 z-0 select-none">
        <img
          alt="Editorial background"
          className="w-full h-full object-cover opacity-15 grayscale transition-transform duration-[10s] ease-in-out scale-105"
          src={editorialBackground}
        />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(255, 248, 246, 0.4) 0%, var(--stitch-surface) 100%)' }} />
      </div>

      {/* Header Bar */}
      <header className="fixed top-0 w-full z-50 bg-surface/70 backdrop-blur-xl px-6 md:px-20 py-5 flex justify-between items-center border-b border-outline/5" style={{ background: 'rgba(255,248,246,0.8)', borderColor: 'rgba(108,122,119,0.08)' }}>
        <div className="font-bold text-xl text-primary tracking-tight" style={{ fontFamily: "'Playfair Display', serif", color: 'var(--brand-primary)' }}>StyleStitch</div>
        <button onClick={() => navigate('/shop')} className="material-symbols-outlined text-primary hover:opacity-85" style={{ color: 'var(--brand-primary)' }}>shopping_bag</button>
      </header>

      {/* Stage Area */}
      <main className="relative z-10 w-full max-w-2xl flex flex-col items-center px-6 pt-24 pb-16">
        
        {/* CLOSED BOX STATE */}
        {!isOpened && (
          <div
            onClick={handleOpenBox}
            className={`cursor-pointer group relative flex flex-col items-center justify-center transition-all duration-700 ${isOpening ? 'scale-110 opacity-30 blur-xs' : 'hover:scale-[1.02]'}`}
          >
            {/* Box Object */}
            <div 
              className="relative w-64 h-64 md:w-80 md:h-80 rounded-2xl bg-surface-container-low flex flex-col items-center justify-center border border-outline/10 overflow-hidden shadow-2xl transition-all duration-[1.2s]"
              style={{
                background: 'var(--stitch-surface-container-low)',
                borderColor: 'rgba(108,122,119,0.15)',
                boxShadow: isOpening ? '0 0 80px rgba(0, 106, 97, 0.3)' : '0 20px 50px rgba(107,95,91,0.08)'
              }}
            >
              {/* Shimmer layout */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/25 to-transparent pointer-events-none" />

              {/* Box Top (Lid) */}
              <div
                className={`absolute top-0 w-full h-1/2 bg-surface-container-low border-b border-outline/5 z-20 flex items-end justify-center pb-2 transition-transform duration-[1.2s] ease-in-out ${isOpening ? '-translate-y-full opacity-0' : ''}`}
                style={{ background: 'var(--stitch-surface-container-low)' }}
              >
                <div className="font-bold text-2xl tracking-widest text-primary opacity-80" style={{ fontFamily: "'Playfair Display', serif", color: 'var(--brand-primary)' }}>StyleStitch</div>
                
                {/* Vertical Ribbon */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-full bg-secondary/10 backdrop-blur-xs pointer-events-none" style={{ backgroundColor: 'rgba(174,48,41,0.08)' }} />
              </div>

              {/* Box Bottom (Base) */}
              <div
                className={`absolute bottom-0 w-full h-1/2 bg-surface-container-low border-t border-outline/5 z-10 flex items-start justify-center pt-2 transition-transform duration-[1.2s] ease-in-out ${isOpening ? 'translate-y-full opacity-0' : ''}`}
                style={{ background: 'var(--stitch-surface-container-low)' }}
              >
                <div className="h-0.5 w-12 bg-primary/30" style={{ backgroundColor: 'rgba(0,106,97,0.2)' }} />
                
                {/* Vertical Ribbon */}
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-full bg-secondary/10 backdrop-blur-xs pointer-events-none" style={{ backgroundColor: 'rgba(174,48,41,0.08)' }} />
                
                {/* Horizontal Ribbon */}
                <div className="absolute top-0 left-0 w-full h-8 bg-secondary/10 backdrop-blur-xs -translate-y-1/2 pointer-events-none" style={{ backgroundColor: 'rgba(174,48,41,0.08)' }} />
              </div>
            </div>

            {/* Tap to Open CTA */}
            <div className="mt-8 text-center animate-bounce">
              <button className="font-bold text-sm text-primary uppercase tracking-[0.2em] flex items-center gap-2 mx-auto" style={{ color: 'var(--brand-primary)' }}>
                Tap to Open
                <span className="material-symbols-outlined text-sm">keyboard_double_arrow_up</span>
              </button>
            </div>
          </div>
        )}

        {/* OPENED REVEAL STATE */}
        {isOpened && (
          <div className="w-full flex flex-col items-center space-y-8 animate-fade-in">
            
            {/* Visual Avatar Card */}
            <div 
              className="relative w-72 h-[450px] md:w-96 md:h-[580px] rounded-3xl overflow-hidden shadow-2xl border-4 border-primary-container/20 group hover:scale-[1.01] transition-all"
              style={{ borderColor: 'rgba(0,184,169,0.2)' }}
            >
              <img
                alt="Avatar unboxing reveal"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                src={garmentImage}
              />
              
              {/* Glassmorphic overlay info card */}
              <div 
                className="absolute bottom-0 left-0 w-full glass-card p-6 border-x-0 border-b-0 border-t"
                style={{ background: 'rgba(255, 248, 246, 0.75)', backdropFilter: 'blur(20px)', borderColor: 'rgba(108,122,119,0.1)' }}
              >
                <span className="text-[10px] font-bold tracking-widest text-primary uppercase" style={{ color: 'var(--brand-primary)' }}>Tailored Delivery</span>
                <h1 className="text-2xl font-bold mt-1" style={{ fontFamily: "'Playfair Display', serif", color: 'var(--stitch-on-surface)' }}>Your Stitch has Arrived.</h1>
                <p className="text-sm italic mt-0.5" style={{ color: 'var(--stitch-on-surface-variant)' }}>
                  {garmentName} — {garmentColor}
                </p>
              </div>

              {/* Glowing active outline */}
              <div className="absolute inset-0 pointer-events-none border-[6px] border-primary-container rounded-2xl opacity-30 animate-pulse" style={{ borderColor: 'var(--stitch-primary-container)' }} />
            </div>

            {/* Action Buttons cluster */}
            <div className="flex flex-wrap justify-center gap-4 w-full">
              <button 
                onClick={() => navigate('/tryon')}
                className="bg-gradient-to-r from-primary to-primary-container text-white font-bold text-sm px-8 py-4 rounded-full shadow-lg hover:scale-[1.02] active:scale-95 transition-all flex items-center gap-2"
                style={{ background: 'linear-gradient(135deg, var(--brand-primary) 0%, var(--stitch-primary-container) 100%)' }}
              >
                <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>magic_button</span>
                Try on Now
              </button>
              
              <button 
                onClick={() => {
                  navigator.clipboard.writeText(window.location.href);
                  toast.success('Link copied to share unboxing!');
                }}
                className="bg-white dark:bg-brand-surface-dark border border-outline/20 text-on-surface font-bold text-sm px-8 py-4 rounded-full hover:bg-gray-50 transition-all flex items-center gap-2"
                style={{ borderColor: 'rgba(108,122,119,0.2)', color: 'var(--stitch-on-surface)' }}
              >
                <span className="material-symbols-outlined text-[18px]">share</span>
                Share Unboxing
              </button>

              <button 
                onClick={() => {
                  toast.success('Garment saved to Wardrobe closet.');
                  navigate('/closet');
                }}
                className="bg-primary-container/10 text-primary font-bold text-sm px-8 py-4 rounded-full hover:bg-primary-container/20 transition-all flex items-center gap-2"
                style={{ background: 'rgba(0,184,169,0.08)', color: 'var(--brand-primary)' }}
              >
                <span className="material-symbols-outlined text-[18px]">add_to_photos</span>
                Add to Closet
              </button>
            </div>
          </div>
        )}

      </main>

      {/* Footer Identity */}
      <footer className="fixed bottom-0 w-full py-6 flex justify-center items-center z-10 bg-gradient-to-t from-surface to-transparent pointer-events-none">
        <p className="text-[10px] font-semibold text-on-surface-variant/40 uppercase tracking-widest pointer-events-auto" style={{ color: 'var(--stitch-on-surface-variant)', opacity: 0.4 }}>
          © 2026 StyleStitch AI. Conscious Fashion.
        </p>
      </footer>
    </div>
  );
};

export default Unboxing;
