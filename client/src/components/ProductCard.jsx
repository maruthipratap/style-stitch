import React from 'react';
import { useNavigate } from 'react-router-dom';
import { HiOutlineSparkles } from 'react-icons/hi';

const ProductCard = ({ product }) => {
  const navigate = useNavigate();

  const { _id, name, brand, price, originalPrice, images, category, subcategory } = product;

  // Resolve main image URL
  const mainImage = images?.[0]?.url || images?.[0] || 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=400&q=80';

  const discount = originalPrice && originalPrice > price
    ? Math.round(((originalPrice - price) / originalPrice) * 100)
    : 0;

  const handleCardClick = () => {
    navigate(`/products/${_id}`);
  };

  const handleTryOnClick = (e) => {
    e.stopPropagation(); // Avoid navigating to details page
    navigate(`/tryon?product=${_id}`);
  };

  return (
    <div
      onClick={handleCardClick}
      className="product-card group relative flex flex-col justify-between h-full border border-gray-100 dark:border-gray-800 shadow-sm"
    >
      {/* Image container */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-gray-50 dark:bg-brand-bg-dark flex items-center justify-center">
        <img
          src={mainImage}
          alt={name}
          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />

        {/* Discount Badge */}
        {discount > 0 && (
          <span className="absolute top-3 left-3 bg-brand-accent text-white text-[11px] font-extrabold px-2.5 py-1 rounded-full shadow-md">
            -{discount}% OFF
          </span>
        )}

        {/* Brand Tag */}
        <span className="absolute top-3 right-3 bg-white/80 dark:bg-black/60 backdrop-blur-xs text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 rounded-md text-gray-800 dark:text-gray-200">
          {brand}
        </span>

        {/* Quick Hover Try-on overlay */}
        <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <button
            onClick={handleTryOnClick}
            className="btn-primary flex items-center gap-1.5 shadow-xl scale-95 group-hover:scale-100 transition-all text-xs py-2.5 px-4 font-bold"
          >
            <HiOutlineSparkles className="w-4 h-4 animate-pulse" />
            Try On Me
          </button>
        </div>
      </div>

      {/* Details container */}
      <div className="p-4 flex flex-col flex-1 justify-between">
        <div className="space-y-1">
          <p className="text-[10px] font-bold text-brand-primary tracking-wider uppercase">
            {category} • {subcategory}
          </p>
          <h3 className="font-bold text-sm text-gray-900 dark:text-white line-clamp-1 group-hover:text-brand-primary transition-colors">
            {name}
          </h3>
        </div>

        <div className="mt-3 flex items-center justify-between">
          {/* Price details */}
          <div className="flex items-baseline space-x-2">
            <span className="font-black text-base text-gray-950 dark:text-white">
              ₹{price}
            </span>
            {originalPrice > price && (
              <span className="text-xs font-semibold text-gray-400 line-through">
                ₹{originalPrice}
              </span>
            )}
          </div>

          {/* Trigger button for mobile/non-hover */}
          <button
            onClick={handleTryOnClick}
            className="md:hidden flex items-center justify-center p-2 rounded-full bg-brand-primary/10 hover:bg-brand-primary/20 text-brand-primary transition-colors"
            title="Try On Me"
          >
            <HiOutlineSparkles className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
