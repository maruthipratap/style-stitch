import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer
      className="w-full py-12 border-t mt-12"
      style={{
        background: 'var(--stitch-surface-container-highest, #f0dfda)',
        borderColor: 'rgba(108, 122, 119, 0.1)',
      }}
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-20 flex flex-col md:flex-row justify-between items-start gap-8">
        {/* Brand */}
        <div className="space-y-4 max-w-sm">
          <div className="text-headline-md font-heading" style={{ color: 'var(--stitch-on-surface)' }}>
            StyleStitch
          </div>
          <p className="text-body-md" style={{ color: 'var(--stitch-on-surface-variant)' }}>
            Redefining fashion through the lens of artificial intelligence and conscious consumption.
          </p>
          <p className="text-label-sm" style={{ color: 'var(--stitch-on-tertiary-fixed-variant, #484744)' }}>
            © {new Date().getFullYear()} StyleStitch AI. Conscious Fashion.
          </p>
        </div>

        {/* Links */}
        <div className="grid grid-cols-2 gap-x-12 gap-y-4">
          <div className="flex flex-col gap-3">
            <span className="text-label-md" style={{ color: 'var(--brand-primary)' }}>Discover</span>
            <Link to="/shop" className="text-label-sm transition-colors hover:opacity-70" style={{ color: 'var(--stitch-on-tertiary-fixed-variant, #484744)' }}>
              New Arrivals
            </Link>
            <Link to="/tryon" className="text-label-sm transition-colors hover:opacity-70" style={{ color: 'var(--stitch-on-tertiary-fixed-variant, #484744)' }}>
              Virtual Try-On
            </Link>
            <Link to="/stylist" className="text-label-sm transition-colors hover:opacity-70" style={{ color: 'var(--stitch-on-tertiary-fixed-variant, #484744)' }}>
              AI Stylist
            </Link>
          </div>
          <div className="flex flex-col gap-3">
            <span className="text-label-md" style={{ color: 'var(--brand-primary)' }}>Community</span>
            <a href="#" className="text-label-sm transition-colors hover:opacity-70" style={{ color: 'var(--stitch-on-tertiary-fixed-variant, #484744)' }}>
              Journal
            </a>
            <a href="#" className="text-label-sm transition-colors hover:opacity-70" style={{ color: 'var(--stitch-on-tertiary-fixed-variant, #484744)' }}>
              Creators
            </a>
            <a href="#" className="text-label-sm transition-colors hover:opacity-70" style={{ color: 'var(--stitch-on-tertiary-fixed-variant, #484744)' }}>
              Support
            </a>
          </div>
        </div>

        {/* Newsletter */}
        <div className="w-full md:w-auto">
          <p className="text-label-md mb-4" style={{ color: 'var(--stitch-on-surface)' }}>Stay Inspired</p>
          <div className="flex border-b pb-2" style={{ borderColor: 'rgba(108, 122, 119, 0.3)' }}>
            <input
              className="bg-transparent border-none focus:ring-0 text-label-sm w-full md:w-64 outline-none"
              placeholder="Email Address"
              type="email"
              style={{ color: 'var(--stitch-on-surface)' }}
            />
            <button className="material-symbols-outlined" style={{ color: 'var(--brand-primary)', fontSize: '20px' }}>
              arrow_forward
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
