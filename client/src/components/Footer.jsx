import React from 'react';
import { Link } from 'react-router-dom';
import { HiSparkles } from 'react-icons/hi';
import { FaGithub, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-white dark:bg-brand-surface-dark border-t border-gray-100 dark:border-gray-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-brand-primary to-brand-accent flex items-center justify-center text-white shadow-sm">
                <HiSparkles className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-black tracking-tight text-gradient font-heading">
                StyleStitch
              </span>
            </Link>
            <p className="text-sm text-brand-text-secondary leading-relaxed">
              Stitch the Perfect Look on You. Experience the future of fashion shopping with real-time AI-powered virtual try-ons.
            </p>
            {/* Social icons */}
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-brand-primary transition-colors"><FaTwitter className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-brand-primary transition-colors"><FaInstagram className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-brand-primary transition-colors"><FaGithub className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-brand-primary transition-colors"><FaLinkedin className="w-5 h-5" /></a>
            </div>
          </div>

          {/* Shop Links */}
          <div>
            <h3 className="text-sm font-bold text-gray-950 dark:text-white uppercase tracking-wider mb-4">Shop</h3>
            <ul className="space-y-2">
              <li><Link to="/shop?category=men" className="text-sm text-brand-text-secondary hover:text-brand-primary transition-colors">Men's Wear</Link></li>
              <li><Link to="/shop?category=women" className="text-sm text-brand-text-secondary hover:text-brand-primary transition-colors">Women's Wear</Link></li>
              <li><Link to="/shop?category=accessories" className="text-sm text-brand-text-secondary hover:text-brand-primary transition-colors">Accessories</Link></li>
              <li><Link to="/shop" className="text-sm text-brand-text-secondary hover:text-brand-primary transition-colors">All Products</Link></li>
            </ul>
          </div>

          {/* AI Features */}
          <div>
            <h3 className="text-sm font-bold text-gray-950 dark:text-white uppercase tracking-wider mb-4">AI Features</h3>
            <ul className="space-y-2">
              <li><Link to="/tryon" className="text-sm text-brand-text-secondary hover:text-brand-primary transition-colors">Virtual Try-On</Link></li>
              <li><Link to="/stylist" className="text-sm text-brand-text-secondary hover:text-brand-primary transition-colors">AI Style Advisor</Link></li>
              <li><Link to="/closet" className="text-sm text-brand-text-secondary hover:text-brand-primary transition-colors">Digital Closet</Link></li>
              <li><Link to="/profile" className="text-sm text-brand-text-secondary hover:text-brand-primary transition-colors">Style Personality Quiz</Link></li>
            </ul>
          </div>

          {/* Contact & Support */}
          <div>
            <h3 className="text-sm font-bold text-gray-950 dark:text-white uppercase tracking-wider mb-4">Support</h3>
            <ul className="space-y-2">
              <li className="text-sm text-brand-text-secondary">Email: support@stylestitch.ai</li>
              <li className="text-sm text-brand-text-secondary">Phone: +1 (555) 019-2834</li>
              <li className="text-sm text-brand-text-secondary">Address: 100 Fashion Tech Blvd, San Francisco, CA</li>
              <li><Link to="/faq" className="text-sm text-brand-text-secondary hover:text-brand-primary transition-colors">FAQs & Help</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-100 dark:border-gray-800 text-center flex flex-col md:flex-row justify-between items-center text-sm text-brand-text-secondary">
          <p>&copy; {new Date().getFullYear()} StyleStitch Inc. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-brand-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand-primary transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-brand-primary transition-colors">Cookie Settings</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
