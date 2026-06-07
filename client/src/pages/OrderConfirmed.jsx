import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import api from '../utils/api';

const OrderConfirmed = () => {
  const [searchParams] = useSearchParams();
  const orderId = searchParams.get('orderId');
  const [order, setOrder] = useState(null);

  // Stitch design image
  const celebrationImage = 'https://lh3.googleusercontent.com/aida/AP1WRLuPMmG4_ffQclLZWdEKST7OldOQ-4bKTanD8r9fdYtUdK21bZwjXRnoHF7Yo3FtOiiWdL3M0VVHT9m79RbbxbULxBsM1jXzDh8oSQIBDjqc04qzUqLu_fkFA90dA35JE9pYXKVAnHWSU-LG9DJ-xXM2Rgz1b-hzXaN8Lon0M1IE2CPctBUqFsGKweUXa4LmYsenIGO9Uowxp2rRpOHGRfpyHcnTrd2I3LHqEHgo0BufR67F1PBYLHNzhoo';
  const itemImage = 'https://lh3.googleusercontent.com/aida/AP1WRLv1jOgA4p-IC0g_8cRj8px12Q7bQWPkiIJSZktjY5JG6BeQUifzLpAVM2ljr9X-NtwuLzYmXwHpew5jlCxKUCNQkOinmikqh_YaNnFixXGDCrT6Q8oAqy2j0E8rjNAdlSqp_ZiOg3lUocPPV6zjVjlPd8v3-Uhv8A108efLLVV_13KIzLhaozG_ofLRwrqYHo48pijemosxDmcoMqGQTwTyEaoUAVDQY3u4mt7s_PMwsEYhPA5aWjfiWA';

  useEffect(() => {
    if (orderId) {
      api.get(`/orders/${orderId}`)
        .then(res => setOrder(res.data.data))
        .catch(() => {});
    }
  }, [orderId]);

  const [pointsCount, setPointsCount] = useState(1270);

  useEffect(() => {
    let current = 1270;
    const target = 1420;
    const increment = Math.ceil((target - current) / 60);
    const timer = setTimeout(() => {
      const interval = setInterval(() => {
        current += increment;
        if (current >= target) {
          current = target;
          clearInterval(interval);
        }
        setPointsCount(current);
      }, 16);
      return () => clearInterval(interval);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  const orderItems = order?.items || [
    { name: 'The Silk Slip', color: 'Emerald Green', fit: 'Tailored Fit', price: 180 }
  ];

  return (
    <div className="min-h-screen" style={{ background: 'var(--stitch-surface)', color: 'var(--stitch-on-surface)' }}>
      <main className="pt-6 pb-32 max-w-[1440px] mx-auto px-5 md:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* ─── Left Column: Visual Celebration ────────── */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {/* Celebration Image */}
            <div className="relative group overflow-hidden rounded-[2rem] shadow-[0_20px_40px_rgba(107,95,91,0.08)]"
              style={{ background: 'var(--stitch-surface-container-low)' }}>
              <img
                alt="Celebration"
                className="w-full aspect-[4/5] object-cover transition-transform duration-700 group-hover:scale-105"
                src={order?.items?.[0]?.image || celebrationImage}
              />
              {/* Perfectly Stitched Badge */}
              <div className="absolute top-8 left-8 glass-card px-6 py-3 rounded-full flex items-center gap-2 animate-pulse"
                style={{ border: '1px solid rgba(0,106,97,0.2)' }}>
                <span className="material-symbols-outlined" style={{ color: 'var(--brand-primary)', fontVariationSettings: "'FILL' 1" }}>verified</span>
                <span className="text-label-md font-semibold" style={{ color: 'var(--brand-primary)' }}>PERFECTLY STITCHED</span>
              </div>
              {/* Bottom Overlay */}
              <div className="absolute bottom-0 left-0 w-full p-8" style={{ background: 'linear-gradient(to top, rgba(34,26,23,0.6), transparent)' }}>
                <h1 className="text-3xl md:text-4xl text-white mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
                  You look incredible{order?.user?.name ? `, ${order.user.name.split(' ')[0]}` : ''}.
                </h1>
                <p className="text-white/90 text-lg mb-6">Your personalized fit has been recorded in your Body Profile.</p>
                <div className="flex flex-wrap gap-4">
                  <button className="flex items-center gap-2 px-6 py-3 rounded-full text-white transition-all hover:bg-white/20"
                    style={{ background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.2)' }}>
                    <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>share</span>
                    <span className="font-semibold text-label-md">Share your Look</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Sustainability Note */}
            <div className="p-8 rounded-2xl flex items-start gap-4"
              style={{ background: 'var(--stitch-surface-container-low)', border: '1px solid rgba(108,122,119,0.1)' }}>
              <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background: 'rgba(0,106,97,0.1)' }}>
                <span className="material-symbols-outlined" style={{ color: 'var(--brand-primary)', fontVariationSettings: "'FILL' 1" }}>eco</span>
              </div>
              <div>
                <h4 className="font-semibold text-lg mb-1" style={{ color: 'var(--brand-primary)' }}>Your order is 100% carbon neutral.</h4>
                <p style={{ color: 'var(--stitch-on-surface-variant)' }}>
                  By choosing StyleStitch AI, you've saved 4.2kg of CO2 emissions compared to standard e-commerce returns.{' '}
                  <Link to="/track" className="font-bold hover:underline" style={{ color: 'var(--brand-primary)' }}>View Sustainability Score</Link>
                </p>
              </div>
            </div>
          </div>

          {/* ─── Right Column: Transactional & Gamification ─ */}
          <div className="lg:col-span-5 flex flex-col gap-6 sticky top-28">
            {/* Success Header */}
            <div className="flex flex-col gap-2">
              <span className="font-semibold tracking-[0.2em] uppercase" style={{ color: 'var(--brand-primary)' }}>Order Confirmed</span>
              <h2 className="text-3xl md:text-4xl" style={{ fontFamily: "'Playfair Display', serif" }}>Stitch Success!</h2>
              <p className="text-lg" style={{ color: 'var(--stitch-on-surface-variant)' }}>Your items are being meticulously tailored by our AI facility.</p>
            </div>

            {/* Order Details Card */}
            <div className="p-8 rounded-2xl flex flex-col gap-6"
              style={{ background: 'var(--stitch-surface-container)', border: '1px solid rgba(108,122,119,0.1)' }}>
              <div className="flex justify-between items-center pb-4" style={{ borderBottom: '1px solid rgba(187,202,198,0.3)' }}>
                <span className="text-label-sm uppercase tracking-wider" style={{ color: 'var(--stitch-on-surface-variant)' }}>
                  Order #{order?._id?.slice(-6).toUpperCase() || 'SS-892341'}
                </span>
                <button className="text-label-md flex items-center gap-1 hover:underline" style={{ color: 'var(--brand-primary)' }}>
                  <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>receipt_long</span>
                  Digital Receipt
                </button>
              </div>

              {orderItems.map((item, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-16 h-20 rounded-lg overflow-hidden" style={{ background: 'var(--stitch-surface-dim)', border: '1px solid rgba(108,122,119,0.05)' }}>
                    <img alt={item.name} className="w-full h-full object-cover" src={item.image || itemImage} />
                  </div>
                  <div>
                    <h5 className="font-semibold text-lg">{item.name || 'The Silk Slip'}</h5>
                    <p className="text-label-sm" style={{ color: 'var(--stitch-on-surface-variant)' }}>
                      {item.color || 'Emerald Green'} • {item.fit || 'Tailored Fit'}
                    </p>
                  </div>
                  <div className="ml-auto font-semibold">${(item.price || 180).toFixed(2)}</div>
                </div>
              ))}

              {/* Shipping info */}
              <div className="p-4 rounded-xl flex items-center gap-3"
                style={{ background: 'rgba(240,223,218,0.5)' }}>
                <span className="material-symbols-outlined" style={{ color: 'var(--brand-primary)' }}>local_shipping</span>
                <div className="flex flex-col">
                  <span className="text-label-sm" style={{ color: 'var(--stitch-on-surface-variant)' }}>Estimated Delivery</span>
                  <span className="font-semibold">
                    {order?.estimatedDelivery || 'Oct 24 - Oct 27, 2024'}
                  </span>
                </div>
              </div>

              <Link
                to="/track"
                className="w-full py-4 rounded-full font-semibold text-label-md text-center text-white shadow-lg hover:scale-[1.02] active:scale-95 transition-all"
                style={{ background: 'linear-gradient(135deg, #00b8a9 0%, #fc695c 100%)', boxShadow: '0 8px 24px rgba(0,106,97,0.2)' }}
              >
                Track My Stitch
              </Link>
            </div>

            {/* Style Points Gamification */}
            <div className="p-8 rounded-2xl relative overflow-hidden"
              style={{ background: 'var(--stitch-inverse-surface)', color: 'var(--stitch-inverse-on-surface)' }}>
              <div className="relative z-10">
                <div className="flex justify-between items-end mb-4">
                  <div>
                    <span className="text-label-sm tracking-widest uppercase mb-1 block" style={{ color: 'var(--stitch-primary-fixed)' }}>Style Rewards</span>
                    <h3 className="text-2xl font-semibold" style={{ color: 'var(--stitch-surface-container-lowest)' }}>+150 Points Earned</h3>
                  </div>
                  <div className="text-right">
                    <span className="text-2xl font-bold" style={{ color: 'var(--stitch-surface-container-low)' }}>
                      {pointsCount.toLocaleString()}
                    </span>
                    <span className="text-label-sm block opacity-70">Total Points</span>
                  </div>
                </div>
                {/* Progress Bar */}
                <div className="h-1.5 w-full rounded-full overflow-hidden mb-2" style={{ background: 'rgba(240,223,218,0.2)' }}>
                  <div className="h-full rounded-full" style={{ width: '72%', background: 'linear-gradient(135deg, #00b8a9 0%, #fc695c 100%)' }} />
                </div>
                <p className="text-label-sm opacity-80">You're 80 points away from "Icon" status.</p>
              </div>
              {/* Decorative glow */}
              <div className="absolute -right-4 -bottom-4 w-24 h-24 rounded-full blur-3xl" style={{ background: 'rgba(0,106,97,0.2)' }} />
            </div>

            {/* Footer Links */}
            <div className="flex justify-center gap-8 py-4">
              <Link to="/" className="text-label-sm hover:underline" style={{ color: 'var(--stitch-on-surface-variant)' }}>Support</Link>
              <Link to="/" className="text-label-sm hover:underline" style={{ color: 'var(--stitch-on-surface-variant)' }}>Return Policy</Link>
              <Link to="/" className="text-label-sm hover:underline" style={{ color: 'var(--stitch-on-surface-variant)' }}>Community</Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default OrderConfirmed;
