import React from 'react';
import { Link } from 'react-router-dom';
import { HiLightningBolt } from 'react-icons/hi';
import useAuthStore from '../context/AuthContext';

const CreditBadge = () => {
  const { user, isAuthenticated } = useAuthStore();

  if (!isAuthenticated || !user) return null;

  const credits = user.tryOnCredits ?? 0;
  const isUnlimited = credits === Infinity || credits > 99999;

  return (
    <Link
      to="/profile"
      className="inline-flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-semibold bg-brand-primary/10 border border-brand-primary/20 text-brand-primary hover:bg-brand-primary/20 transition-all duration-300 shadow-sm"
    >
      <HiLightningBolt className="w-3.5 h-3.5 animate-pulse text-brand-primary" />
      <span>
        {isUnlimited ? 'Unlimited Credits' : `${credits} ${credits === 1 ? 'Credit' : 'Credits'}`}
      </span>
    </Link>
  );
};

export default CreditBadge;
