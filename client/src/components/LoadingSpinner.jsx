import React from 'react';

const LoadingSpinner = ({ size = 'md', color = 'primary' }) => {
  const sizeClasses = {
    xs: 'w-4 h-4 border-2',
    sm: 'w-6 h-6 border-2',
    md: 'w-10 h-10 border-3',
    lg: 'w-16 h-16 border-4',
  };

  const colorClasses = {
    primary: 'border-brand-primary',
    accent: 'border-brand-accent',
    white: 'border-white',
  };

  return (
    <div className="flex flex-col items-center justify-center space-y-3">
      <div className="relative">
        {/* Outer glowing ring */}
        <div 
          className={`${sizeClasses[size].split(' ')[0]} ${sizeClasses[size].split(' ')[1]} rounded-full absolute top-0 left-0 animate-ping opacity-10`}
          style={{ backgroundColor: 'var(--brand-primary)' }}
        ></div>
        {/* Main rotating spinner */}
        <div
          className={`${sizeClasses[size]} rounded-full animate-spin border-t-transparent ${colorClasses[color]}`}
        ></div>
      </div>
      {size === 'lg' && (
        <p className="text-sm font-medium tracking-wide animate-pulse text-brand-text-secondary dark:text-gray-400">
          Stitching your style...
        </p>
      )}
    </div>
  );
};

export default LoadingSpinner;
