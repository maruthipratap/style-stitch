import React, { useState, useRef, useEffect } from 'react';
import { HiDownload, HiShare, HiOutlineShoppingBag, HiSparkles, HiVolumeUp, HiVolumeOff } from 'react-icons/hi';
import { toast } from 'react-hot-toast';
import useCartStore from '../context/CartContext';

const TryOnViewer = ({ selfieUrl, resultImageUrl, resultVideoUrl, product, onReset }) => {
  const { addItem } = useCartStore();
  const [sliderPosition, setSliderPosition] = useState(50); // percentage 0-100
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);
  const [showVideo, setShowVideo] = useState(!!resultVideoUrl);
  const [videoMuted, setVideoMuted] = useState(true);

  // Fallback images if something goes wrong
  const defaultSelfie = selfieUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80';
  const defaultResult = resultImageUrl || 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80';

  const handleMove = (clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let position = (x / rect.width) * 100;
    if (position < 0) position = 0;
    if (position > 100) position = 100;
    setSliderPosition(position);
  };

  const handleTouchMove = (e) => {
    if (!isDragging) return;
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  useEffect(() => {
    const handleMouseUp = () => setIsDragging(false);

    if (isDragging) {
      window.addEventListener('mouseup', handleMouseUp);
      window.addEventListener('touchend', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, [isDragging]);

  const handleShare = () => {
    const shareUrl = window.location.href;
    if (navigator.share) {
      navigator.share({
        title: 'My StyleStitch Virtual Try-On!',
        text: `Check out how this ${product?.name || 'outfit'} looks on me!`,
        url: shareUrl,
      }).catch(console.error);
    } else {
      navigator.clipboard.writeText(shareUrl);
      toast.success('Share link copied to clipboard!');
    }
  };

  const handleAddToCart = () => {
    if (!product) return;
    // Default size and color
    const size = product.sizes?.[0] || 'M';
    const color = product.colors?.[0] || 'Default';
    addItem(product, size, color, 1);
    toast.success(`${product.name} added to cart!`);
  };

  const handleDownload = async () => {
    try {
      const activeUrl = showVideo ? resultVideoUrl : defaultResult;
      const response = await fetch(activeUrl);
      const blob = await response.blob();
      const blobUrl = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = `stylestitch-${showVideo ? 'video' : 'result'}-${Date.now()}.${showVideo ? 'mp4' : 'jpg'}`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(blobUrl);
    } catch (err) {
      // Direct link download if fetch fails due to CORS
      window.open(showVideo ? resultVideoUrl : defaultResult, '_blank');
    }
  };

  return (
    <div className="flex flex-col space-y-6 w-full max-w-2xl mx-auto">
      {/* View Toggle */}
      {resultVideoUrl && (
        <div className="flex justify-center">
          <div className="bg-gray-100 dark:bg-gray-800 p-1 rounded-xl flex gap-1 shadow-inner">
            <button
              onClick={() => setShowVideo(false)}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                !showVideo
                  ? 'bg-white dark:bg-brand-surface-dark text-brand-primary shadow-sm'
                  : 'text-brand-text-secondary hover:text-brand-text-primary'
              }`}
            >
              Image Try-On
            </button>
            <button
              onClick={() => setShowVideo(true)}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                showVideo
                  ? 'bg-white dark:bg-brand-surface-dark text-brand-primary shadow-sm'
                  : 'text-brand-text-secondary hover:text-brand-text-primary'
              }`}
            >
              Video Try-On
            </button>
          </div>
        </div>
      )}

      {/* Main Preview Container */}
      <div 
        ref={containerRef}
        className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border border-gray-100 dark:border-gray-800 select-none bg-gray-950"
        onMouseMove={handleMouseMove}
        onTouchMove={handleTouchMove}
      >
        {showVideo ? (
          /* Video Try-on View */
          <div className="relative w-full h-full">
            <video
              src={resultVideoUrl}
              autoPlay
              loop
              muted={videoMuted}
              playsInline
              className="w-full h-full object-cover"
            />
            {/* Audio Toggle */}
            <button
              onClick={() => setVideoMuted(!videoMuted)}
              className="absolute bottom-4 right-4 p-2.5 rounded-full bg-black/60 text-white backdrop-blur-xs hover:bg-black/80 transition-colors"
            >
              {videoMuted ? <HiVolumeOff className="w-5 h-5" /> : <HiVolumeUp className="w-5 h-5" />}
            </button>
            <div className="absolute top-4 left-4 bg-brand-primary text-white text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-md flex items-center gap-1.5 shadow-md">
              <HiSparkles className="w-3.5 h-3.5 animate-spin-slow" />
              AI Synthesized Video
            </div>
          </div>
        ) : (
          /* Image Try-on Slider View */
          <div 
            className="w-full h-full cursor-ew-resize relative"
            onMouseDown={() => setIsDragging(true)}
            onTouchStart={() => setIsDragging(true)}
          >
            {/* After Image (Right Side / Background) */}
            <img
              src={defaultResult}
              alt="Try On After"
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            />

            {/* Before Image (Left Side / Foreground, clipped based on slider position) */}
            <div
              className="absolute inset-y-0 left-0 overflow-hidden pointer-events-none"
              style={{ width: `${sliderPosition}%` }}
            >
              <img
                src={defaultSelfie}
                alt="Selfie Before"
                className="absolute inset-0 w-full h-full object-cover max-w-none"
                style={{ width: containerRef.current?.getBoundingClientRect().width || '600px' }}
              />
            </div>

            {/* Slider Divider Bar */}
            <div
              className="absolute inset-y-0 w-1 bg-white hover:bg-brand-primary active:bg-brand-primary cursor-ew-resize flex items-center justify-center transition-colors shadow-2xl"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="w-7 h-7 rounded-full bg-white dark:bg-brand-surface-dark border-2 border-brand-primary shadow-xl flex items-center justify-center pointer-events-none">
                <svg className="w-4 h-4 text-brand-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M8 9l-4 4 4 4m8 0l4-4-4-4" />
                </svg>
              </div>
            </div>

            {/* Badges */}
            <div className="absolute top-4 left-4 bg-white/80 dark:bg-black/60 backdrop-blur-xs text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-md text-gray-800 dark:text-gray-200">
              Before (Selfie)
            </div>
            <div className="absolute top-4 right-4 bg-brand-primary/90 text-white backdrop-blur-xs text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-md flex items-center gap-1.5 shadow-md">
              <HiSparkles className="w-3 h-3 text-white" />
              After (Try-On)
            </div>
          </div>
        )}
      </div>

      {/* Control Buttons */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <button
          onClick={handleDownload}
          className="btn-outline flex items-center justify-center gap-2 text-sm font-semibold rounded-xl py-3 px-4"
        >
          <HiDownload className="w-4 h-4" />
          Download
        </button>

        <button
          onClick={handleShare}
          className="btn-outline flex items-center justify-center gap-2 text-sm font-semibold rounded-xl py-3 px-4"
        >
          <HiShare className="w-4 h-4" />
          Share Link
        </button>

        {product && (
          <button
            onClick={handleAddToCart}
            className="btn-primary col-span-2 sm:col-span-2 flex items-center justify-center gap-2 text-sm font-bold rounded-xl py-3 px-6 shadow-md"
          >
            <HiOutlineShoppingBag className="w-5 h-5 text-white" />
            Add Outfit to Cart
          </button>
        )}
      </div>

      {onReset && (
        <div className="flex justify-center mt-2">
          <button
            onClick={onReset}
            className="text-xs font-semibold text-brand-text-secondary hover:text-brand-primary transition-colors hover:underline"
          >
            ← Try on a different garment
          </button>
        </div>
      )}
    </div>
  );
};

export default TryOnViewer;
