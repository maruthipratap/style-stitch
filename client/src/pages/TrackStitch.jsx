import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../utils/api';
import LoadingSpinner from '../components/LoadingSpinner';

const TrackStitch = () => {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  // Simulated countdown timer states
  const [days, setDays] = useState(2);
  const [hours, setHours] = useState(14);
  const [minutes, setMinutes] = useState(45);
  const [seconds, setSeconds] = useState(59);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const { data } = await api.get(`/orders/${orderId}`);
        setOrder(data.data);
      } catch (err) {
        console.error('Failed to load order tracker, using mock order:', err);
      } finally {
        setLoading(false);
      }
    };
    if (orderId) {
      fetchOrder();
    } else {
      setLoading(false);
    }
  }, [orderId]);

  // Countdown timer logic
  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds((prevSec) => {
        if (prevSec > 0) {
          return prevSec - 1;
        } else {
          setMinutes((prevMin) => {
            if (prevMin > 0) {
              return prevMin - 1;
            } else {
              setHours((prevHour) => {
                if (prevHour > 0) {
                  return prevHour - 1;
                } else {
                  setDays((prevDay) => {
                    if (prevDay > 0) {
                      return prevDay - 1;
                    } else {
                      clearInterval(timer);
                      return 0;
                    }
                  });
                  return 23;
                }
              });
              return 59;
            }
          });
          return 59;
        }
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--stitch-surface)' }}>
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  const orderNum = order?._id || orderId || 'SS-892341';

  return (
    <div className="min-h-screen pt-24 pb-20" style={{ background: 'var(--stitch-surface)' }}>
      <main className="max-w-[1440px] mx-auto px-5 md:px-20">
        
        {/* Header & Countdown */}
        <section className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
          <div>
            <span className="text-primary font-bold text-label-sm uppercase tracking-widest mb-2 block" style={{ color: 'var(--brand-primary)' }}>
              Order #{orderNum.substring(orderNum.length - 8).toUpperCase()}
            </span>
            <h2 className="text-display-lg text-4xl" style={{ color: 'var(--stitch-on-surface)' }}>Track My Stitch</h2>
          </div>

          <div className="glass-card p-6 rounded-2xl border flex flex-col items-center md:items-end">
            <p className="text-label-sm text-outline uppercase tracking-wider mb-2" style={{ color: 'var(--stitch-on-surface-variant)' }}>Estimated Arrival</p>
            <div className="flex gap-4 items-center">
              <div className="text-center">
                <span className="text-headline-md font-bold block" style={{ color: 'var(--brand-primary)' }}>
                  {days < 10 ? `0${days}` : days}
                </span>
                <span className="text-[10px] uppercase font-bold tracking-tighter opacity-60">Days</span>
              </div>
              <span className="text-headline-md font-bold opacity-20">:</span>
              <div className="text-center">
                <span className="text-headline-md font-bold block" style={{ color: 'var(--brand-primary)' }}>
                  {hours < 10 ? `0${hours}` : hours}
                </span>
                <span className="text-[10px] uppercase font-bold tracking-tighter opacity-60">Hrs</span>
              </div>
              <span className="text-headline-md font-bold opacity-20">:</span>
              <div className="text-center">
                <span className="text-headline-md font-bold block" style={{ color: 'var(--brand-primary)' }}>
                  {minutes < 10 ? `0${minutes}` : minutes}
                </span>
                <span className="text-[10px] uppercase font-bold tracking-tighter opacity-60">Mins</span>
              </div>
              <span className="text-headline-md font-bold opacity-20">:</span>
              <div className="text-center">
                <span className="text-headline-md font-bold block" style={{ color: 'var(--brand-primary)' }}>
                  {seconds < 10 ? `0${seconds}` : seconds}
                </span>
                <span className="text-[10px] uppercase font-bold tracking-tighter opacity-60">Secs</span>
              </div>
            </div>
          </div>
        </section>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left: Journey Timeline */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-white dark:bg-brand-surface-dark border p-8 rounded-3xl relative overflow-hidden" style={{ borderColor: 'rgba(108, 122, 119, 0.1)' }}>
              <h3 className="text-headline-md mb-8" style={{ color: 'var(--stitch-on-surface)' }}>Journey Progress</h3>
              <div className="space-y-12 relative">
                
                {/* Connector Line */}
                <div className="absolute left-[15px] top-2 bottom-2 w-0.5 bg-gray-200" />
                <div className="absolute left-[15px] top-2 h-[60%] w-0.5" style={{ background: 'var(--brand-primary)' }} />

                {/* Sourcing */}
                <div className="flex gap-6 relative z-10">
                  <div className="w-8 h-8 rounded-full text-white flex items-center justify-center" style={{ background: 'var(--brand-primary)' }}>
                    <span className="material-symbols-outlined text-[14px]">check</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-body-md" style={{ color: 'var(--stitch-on-surface)' }}>Sourcing Material</h4>
                    <p className="text-label-sm" style={{ color: 'var(--stitch-on-surface-variant)' }}>Como, Italy • March 12</p>
                  </div>
                </div>

                {/* Crafting */}
                <div className="flex gap-6 relative z-10">
                  <div className="w-8 h-8 rounded-full text-white flex items-center justify-center" style={{ background: 'var(--brand-primary)' }}>
                    <span className="material-symbols-outlined text-[14px]">check</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-body-md" style={{ color: 'var(--stitch-on-surface)' }}>Artisan Crafting</h4>
                    <p className="text-label-sm" style={{ color: 'var(--stitch-on-surface-variant)' }}>Florence, Italy • March 14</p>
                  </div>
                </div>

                {/* Stitching */}
                <div className="flex gap-6 relative z-10">
                  <div className="w-8 h-8 rounded-full text-white flex items-center justify-center status-active-pulse" style={{ background: 'var(--brand-primary)' }}>
                    <span className="material-symbols-outlined text-[14px]">apparel</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-body-md" style={{ color: 'var(--brand-primary)' }}>Quality Stitching</h4>
                    <p className="text-label-sm" style={{ color: 'var(--stitch-on-surface-variant)' }}>Milan Hub • In Progress</p>
                  </div>
                </div>

                {/* Transit */}
                <div className="flex gap-6 relative z-10 opacity-40">
                  <div className="w-8 h-8 rounded-full bg-gray-200 border flex items-center justify-center" />
                  <div>
                    <h4 className="font-bold text-body-md" style={{ color: 'var(--stitch-on-surface)' }}>In Transit</h4>
                    <p className="text-label-sm" style={{ color: 'var(--stitch-on-surface-variant)' }}>International Cargo</p>
                  </div>
                </div>

                {/* Delivery */}
                <div className="flex gap-6 relative z-10 opacity-40">
                  <div className="w-8 h-8 rounded-full bg-gray-200 border flex items-center justify-center" />
                  <div>
                    <h4 className="font-bold text-body-md" style={{ color: 'var(--stitch-on-surface)' }}>Out for Delivery</h4>
                    <p className="text-label-sm" style={{ color: 'var(--stitch-on-surface-variant)' }}>Local Boutique Courier</p>
                  </div>
                </div>

              </div>
            </div>

            <div className="flex flex-col gap-3">
              <button className="w-full py-4 rounded-xl border text-label-md font-semibold flex items-center justify-center gap-2 hover:bg-surface-container transition-all"
                style={{ color: 'var(--brand-primary)', borderColor: 'var(--brand-primary)' }}>
                <span className="material-symbols-outlined text-lg">support_agent</span> Contact Concierge
              </button>
              <button className="w-full py-4 rounded-xl text-label-md font-semibold flex items-center justify-center gap-2 hover:opacity-85 transition-opacity"
                style={{ background: 'var(--stitch-surface-variant)', color: 'var(--stitch-on-surface-variant)' }}>
                <span className="material-symbols-outlined text-lg">edit_location_alt</span> Delivery Options
              </button>
            </div>
          </aside>

          {/* Right: Live Map & Outfit Pre-game */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Live Map */}
            <div className="relative rounded-3xl h-[400px] overflow-hidden border shadow-lg" style={{ borderColor: 'rgba(108, 122, 119, 0.1)' }}>
              <img
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida/AP1WRLs4oXMrmgaIW3Rgs06PuHdsFwLloP_7OFfQJs437H9LkXeNuWxelfX15vsTYFz9F72DZak5dOl9v1T1yePeXdlJrPu6KQhEYrULriWNM_Pt1mptR6p4aCjhDhsnldg4ARZ4anz6RXQlAqKvhDb37qjbWURwyYPfPpgTSP_LxjsEnKpVGHDiJUVeK6qdPqTfaEECepKnpYuEyvCylIrdDzp_nQCdw9brD69Cv9nbnda4TIwW29tUvdbxlKs"
                alt="Track map"
              />
              <div className="absolute inset-0 bg-primary/5 pointer-events-none" />

              {/* Floating Map Panel */}
              <div className="absolute bottom-6 left-6 right-6 md:right-auto glass-panel p-4 rounded-2xl flex items-center gap-4 max-w-sm">
                <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background: 'rgba(0, 106, 97, 0.1)', color: 'var(--brand-primary)' }}>
                  <span className="material-symbols-outlined">flight_takeoff</span>
                </div>
                <div>
                  <p className="font-bold text-body-md" style={{ color: 'var(--stitch-on-surface)' }}>Currently in Milan Hub</p>
                  <p className="text-label-sm" style={{ color: 'var(--stitch-on-surface-variant)' }}>Completing structural scan audits.</p>
                </div>
              </div>

              {/* SVG Overlay path */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 800 400">
                <path
                  className="needle-path"
                  d="M200,300 Q400,100 600,200"
                  fill="none"
                  stroke="url(#jade-grad)"
                  strokeWidth="3"
                />
                <defs>
                  <linearGradient id="jade-grad" x1="0%" x2="100%" y1="0%" y2="0%">
                    <stop offset="0%" style={{ stopColor: '#006a61', stopOpacity: 1 }} />
                    <stop offset="100%" style={{ stopColor: '#4bdbcb', stopOpacity: 1 }} />
                  </linearGradient>
                </defs>
                <circle cx="200" cy="300" fill="#006a61" r="5" />
                <circle cx="600" cy="200" fill="#4bdbcb" r="8" className="animate-pulse" />
              </svg>
            </div>

            {/* Virtual Pre-game outfits builder suggestions */}
            <section className="space-y-6">
              <div>
                <h3 className="text-headline-md font-heading" style={{ color: 'var(--stitch-on-surface)' }}>Virtual Pre-game</h3>
                <p className="text-body-md" style={{ color: 'var(--stitch-on-surface-variant)' }}>While you wait, see how to style your new pieces with your closet.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="group cursor-pointer">
                  <div className="aspect-[3/4] rounded-2xl overflow-hidden mb-4 relative bg-white border" style={{ borderColor: 'rgba(108, 122, 119, 0.1)' }}>
                    <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida/AP1WRLvi-EBEqR7QzT3j8ycfwxsC-dTAX5QfXdteLMeJYHZSbOoxHFTr4CClmZsFMWYd8bOv-c2UZEB2vPmhqciDuRdrCwbppgzMIeht9dLTEkMfUmyJW6K70PUAOYDLhxJTkCof55djdfs-2iZmfYH-PiDee6dbmOOqmORbjPgdcsRu_VZ75DsJsUkv6oSi_IJ8ymQI_vrhcsN3pfK-PnKAGqpLeFZLTvZ0qlKkLUOouaAZjF8zCxjTS2ZZx4A" alt="Pre-game outfit 1" />
                    <div className="absolute top-4 left-4 bg-primary text-on-primary px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest" style={{ background: 'var(--brand-primary)' }}>Perfect Match</div>
                  </div>
                  <h4 className="font-bold text-label-md" style={{ color: 'var(--stitch-on-surface)' }}>The Urban Professional</h4>
                  <p className="text-label-sm" style={{ color: 'var(--stitch-on-surface-variant)' }}>New Blouse + Silk Slacks</p>
                </div>

                <div className="group cursor-pointer">
                  <div className="aspect-[3/4] rounded-2xl overflow-hidden mb-4 relative bg-white border" style={{ borderColor: 'rgba(108, 122, 119, 0.1)' }}>
                    <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida/AP1WRLt-Z8Aa9I1hBJvfwAumrswIT3IV6WBZLTxL0jGr_NThSJBzyVrmvuomoyXo623HUzXLWJENLEhJTintmA9rzbaH-O0Gp4YhO-MEa53_nqS9lqYIy3XpuWkO4JYr5uYxineIftEPcRr9t0dLnVQv0wSNTbENfMH2OCf_xwrhzFTWJjen5JYQddq7zReSF6Cfasocr4J9HyIGtWHO-b0zbDkNNRkZinlZmRHk3K_UNZ2inmtegGUSjSufB-s" alt="Pre-game outfit 2" />
                  </div>
                  <h4 className="font-bold text-label-md" style={{ color: 'var(--stitch-on-surface)' }}>Weekend Sophisticate</h4>
                  <p className="text-label-sm" style={{ color: 'var(--stitch-on-surface-variant)' }}>New Jacket + Casual Denim</p>
                </div>

                <div className="group cursor-pointer">
                  <div className="aspect-[3/4] rounded-2xl overflow-hidden mb-4 relative bg-white border" style={{ borderColor: 'rgba(108, 122, 119, 0.1)' }}>
                    <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida/AP1WRLsbZYgPOewKqQ7IdQOu0Hf_iEX5iTFUVMBkvEN0A8EcSre1aBf6m_1jYyTbjF5fH5NZVBiDNSEwhyl7tsKQyBQiwnmHNNLUXLGG4tucB-dHhdvuwZpUPUalmxScXAOuVKNp6invf56U8zyJMMnZqlLMWS7p4RVhH9fRn0HZKLSr1MTPzfptJg2hprAR1HiaFXvv2fsuk577ihmxDuTQEgLs5Ombh4HSUJgPDBoWNEJx9TPOv9LqAdL1MbI" alt="Pre-game outfit 3" />
                    <div className="absolute bottom-0 w-full glass-card py-2 text-center">
                      <span className="text-[10px] tracking-widest uppercase font-bold" style={{ color: 'var(--brand-primary)' }}>Try On Virtual Avatar</span>
                    </div>
                  </div>
                  <h4 className="font-bold text-label-md" style={{ color: 'var(--stitch-on-surface)' }}>Sunset Soirée</h4>
                  <p className="text-label-sm" style={{ color: 'var(--stitch-on-surface-variant)' }}>New Blazer + Slip Dress</p>
                </div>
              </div>
            </section>
          </div>

        </div>
      </main>
    </div>
  );
};

export default TrackStitch;
