import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { HiOutlineSparkles, HiOutlineShoppingBag, HiArrowLeft, HiStar, HiCheck } from 'react-icons/hi';
import { toast } from 'react-hot-toast';
import api from '../utils/api';
import useCartStore from '../context/CartContext';
import LoadingSpinner from '../components/LoadingSpinner';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCartStore();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const { data } = await api.get(`/products/${id}`);
        const prod = data.data;
        setProduct(prod);

        // Set initial selections
        if (prod.images?.length > 0) {
          setActiveImage(prod.images[0]?.url || prod.images[0]);
        }
        if (prod.sizes?.length > 0) {
          setSelectedSize(prod.sizes[0]);
        }
        if (prod.colors?.length > 0) {
          setSelectedColor(prod.colors[0]);
        }
      } catch (err) {
        console.error('Failed to fetch product details:', err);
        toast.error('Product not found.');
        navigate('/shop');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id, navigate]);

  if (loading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center bg-brand-bg-light dark:bg-brand-bg-dark">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (!product) return null;

  const { name, brand, description, price, originalPrice, category, subcategory, sizes, colors, images, garmentType, stock } = product;

  const discount = originalPrice && originalPrice > price
    ? Math.round(((originalPrice - price) / originalPrice) * 100)
    : 0;

  const handleAddToCart = () => {
    if (!selectedSize) {
      toast.error('Please select a size.');
      return;
    }
    if (!selectedColor) {
      toast.error('Please select a color.');
      return;
    }
    addItem(product, selectedSize, selectedColor, 1);
    toast.success(`${name} added to cart!`);
  };

  const handleTryOn = () => {
    navigate(`/tryon?product=${id}`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Back button */}
      <div>
        <Link
          to="/shop"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-text-secondary hover:text-brand-primary transition-colors uppercase tracking-wider"
        >
          <HiArrowLeft className="w-4 h-4" />
          Back to Shop Catalog
        </Link>
      </div>

      {/* Main product view split layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
        {/* Left Column: Image Gallery */}
        <div className="md:col-span-6 space-y-4">
          <div className="aspect-[4/5] rounded-3xl overflow-hidden bg-gray-50 border border-gray-100 dark:border-gray-800 dark:bg-brand-surface-dark flex items-center justify-center relative shadow-md">
            <img
              src={activeImage || 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=600&q=80'}
              alt={name}
              className="w-full h-full object-cover object-center"
            />
            {discount > 0 && (
              <span className="absolute top-4 left-4 bg-brand-accent text-white text-[11px] font-extrabold px-3 py-1.5 rounded-full shadow-lg">
                -{discount}% OFF
              </span>
            )}
          </div>

          {/* Thumbnail list */}
          {images && images.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
              {images.map((img, index) => {
                const imgUrl = img.url || img;
                const isActive = imgUrl === activeImage;
                return (
                  <button
                    key={index}
                    onClick={() => setActiveImage(imgUrl)}
                    className={`h-20 w-16 flex-shrink-0 overflow-hidden rounded-xl border-2 transition-all ${
                      isActive ? 'border-brand-primary shadow-sm' : 'border-transparent hover:border-gray-300'
                    }`}
                  >
                    <img src={imgUrl} alt={`${name}-${index}`} className="h-full w-full object-cover" />
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Right Column: Garment Details */}
        <div className="md:col-span-6 space-y-8 bg-white dark:bg-brand-surface-dark p-6 md:p-8 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-xl">
          <div className="space-y-2">
            <p className="text-xs font-black uppercase text-brand-primary tracking-widest">
              {brand} • {category}
            </p>
            <h1 className="text-2xl md:text-3xl font-black font-heading text-gray-950 dark:text-white leading-none">
              {name}
            </h1>

            {/* Quick rating mock */}
            <div className="flex items-center gap-1.5 text-amber-500">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <HiStar key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <span className="text-xs font-bold text-brand-text-secondary mt-0.5">
                (4.9 Rating based on 28 reviews)
              </span>
            </div>
          </div>

          {/* Price details */}
          <div className="flex items-baseline space-x-3 border-y border-gray-100 dark:border-gray-850 py-4">
            <span className="text-3xl font-black text-gray-950 dark:text-white">
              ₹{price}
            </span>
            {originalPrice > price && (
              <>
                <span className="text-sm font-semibold text-gray-400 line-through">
                  ₹{originalPrice}
                </span>
                <span className="text-xs font-bold text-brand-accent bg-brand-accent/10 px-2.5 py-0.5 rounded-full">
                  Save ₹{originalPrice - price}
                </span>
              </>
            )}
          </div>

          {/* Description */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold text-brand-text-secondary uppercase tracking-wider">
              Product Details
            </h3>
            <p className="text-sm text-brand-text-secondary leading-relaxed">
              {description}
            </p>
          </div>

          {/* Choices container (Size/Color) */}
          <div className="grid grid-cols-2 gap-4">
            {/* Sizes */}
            {sizes && sizes.length > 0 && (
              <div className="space-y-2">
                <label className="text-xs font-bold text-brand-text-secondary uppercase tracking-wider block">
                  Select Size
                </label>
                <div className="flex flex-wrap gap-2">
                  {sizes.map((sz) => (
                    <button
                      key={sz}
                      onClick={() => setSelectedSize(sz)}
                      className={`h-9 w-9 rounded-lg text-xs font-bold transition-all flex items-center justify-center border ${
                        selectedSize === sz
                          ? 'border-brand-primary bg-brand-primary/5 text-brand-primary font-black'
                          : 'border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:border-brand-primary'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Colors */}
            {colors && colors.length > 0 && (
              <div className="space-y-2">
                <label className="text-xs font-bold text-brand-text-secondary uppercase tracking-wider block">
                  Select Color
                </label>
                <div className="flex flex-wrap gap-2">
                  {colors.map((col) => (
                    <button
                      key={col}
                      onClick={() => setSelectedColor(col)}
                      className={`h-9 px-3.5 rounded-lg text-xs font-bold transition-all flex items-center justify-center border capitalize ${
                        selectedColor === col
                          ? 'border-brand-primary bg-brand-primary/5 text-brand-primary'
                          : 'border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:border-brand-primary'
                      }`}
                    >
                      {col}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Action buttons */}
          <div className="space-y-3 pt-4 border-t border-gray-100 dark:border-gray-800">
            {product.tryOnCompatible !== false && (
              <button
                onClick={handleTryOn}
                className="w-full btn-accent py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg"
              >
                <HiOutlineSparkles className="w-5 h-5 text-white animate-pulse" />
                <span>Virtual Try-On (See it on You)</span>
              </button>
            )}

            <button
              onClick={handleAddToCart}
              disabled={stock === 0}
              className="w-full btn-primary py-3.5 rounded-xl font-bold flex items-center justify-center gap-2"
            >
              <HiOutlineShoppingBag className="w-5 h-5 text-white" />
              <span>{stock === 0 ? 'Out of Stock' : 'Add to Shopping Cart'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
