import React, { useState } from 'react';
import { toast } from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import useCartStore from '../context/CartContext';

const OutfitBuilder = ({ closetItems = [], onSaveOutfit }) => {
  const navigate = useNavigate();
  const { addItem } = useCartStore();

  const [selectedTop, setSelectedTop] = useState(null);
  const [selectedBottom, setSelectedBottom] = useState(null);
  const [selectedFootwear, setSelectedFootwear] = useState(null);
  const [selectedAccessory, setSelectedAccessory] = useState(null);
  const [outfitName, setOutfitName] = useState('');
  const [activeCategory, setActiveCategory] = useState('tops');

  const categories = [
    { value: 'tops', label: 'Tops & Outerwear', icon: 'checkroom' },
    { value: 'bottoms', label: 'Pants & Bottoms', icon: 'grid_view' },
    { value: 'shoes', label: 'Footwear', icon: 'steps' },
    { value: 'accessories', label: 'Accessories', icon: 'layers' },
  ];

  const filteredItems = closetItems.filter((item) => {
    const cat = item.category?.toLowerCase() || '';
    if (activeCategory === 'tops') return cat.includes('top') || cat.includes('shirt') || cat.includes('jacket') || cat.includes('dress') || cat.includes('coat');
    if (activeCategory === 'bottoms') return cat.includes('bottom') || cat.includes('pant') || cat.includes('skirt') || cat.includes('jean') || cat.includes('denim');
    if (activeCategory === 'shoes') return cat.includes('shoe') || cat.includes('footwear') || cat.includes('sneaker') || cat.includes('boot');
    if (activeCategory === 'accessories') return cat.includes('accessory') || cat.includes('bag') || cat.includes('hat') || cat.includes('glass') || cat.includes('watch');
    return false;
  });

  const handleSelectItem = (item) => {
    const cat = item.category?.toLowerCase() || '';
    if (cat.includes('top') || cat.includes('shirt') || cat.includes('jacket') || cat.includes('dress') || cat.includes('coat')) {
      setSelectedTop(item);
    } else if (cat.includes('bottom') || cat.includes('pant') || cat.includes('skirt') || cat.includes('jean') || cat.includes('denim')) {
      setSelectedBottom(item);
    } else if (cat.includes('shoe') || cat.includes('footwear') || cat.includes('sneaker') || cat.includes('boot')) {
      setSelectedFootwear(item);
    } else {
      setSelectedAccessory(item);
    }
    toast.success(`Positioned ${item.name} on Canvas!`);
  };

  const handleClearSlot = (slot) => {
    if (slot === 'top') setSelectedTop(null);
    if (slot === 'bottom') setSelectedBottom(null);
    if (slot === 'footwear') setSelectedFootwear(null);
    if (slot === 'accessory') setSelectedAccessory(null);
  };

  const handleReset = () => {
    setSelectedTop(null);
    setSelectedBottom(null);
    setSelectedFootwear(null);
    setSelectedAccessory(null);
    setOutfitName('');
    toast.success('Canvas Reset Complete.');
  };

  const handleSave = () => {
    if (!outfitName.trim()) {
      toast.error('Please name your lookbook combo.');
      return;
    }
    const items = [selectedTop, selectedBottom, selectedFootwear, selectedAccessory].filter(Boolean);
    if (items.length < 2) {
      toast.error('Please position at least 2 items to save a combo.');
      return;
    }

    onSaveOutfit({
      name: outfitName,
      items: items.map((i) => i._id),
    });

    handleReset();
  };

  const handleCheckoutCompleteOutfit = () => {
    const items = [selectedTop, selectedBottom, selectedFootwear, selectedAccessory].filter(Boolean);
    if (items.length === 0) {
      toast.error('No items on canvas to purchase.');
      return;
    }
    items.forEach((item) => {
      addItem({
        _id: item._id,
        name: item.name,
        price: item.price || 150,
        images: [item.imageUrl]
      }, 'M', 'Emerald', 1);
    });
    toast.success('Added complete outfit to cart!');
    navigate('/cart');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch min-h-[calc(100vh-16rem)]">
      {/* Sidebar Items Selector */}
      <aside className="lg:col-span-4 flex flex-col gap-6 bg-surface-container-low p-6 rounded-3xl border" style={{ borderColor: 'rgba(108, 122, 119, 0.1)' }}>
        <div>
          <h3 className="text-headline-md" style={{ color: 'var(--stitch-on-surface)' }}>Wardrobe Assets</h3>
          <p className="text-label-sm" style={{ color: 'var(--stitch-on-surface-variant)' }}>Click to place on style canvas</p>
        </div>

        {/* Tab switchers */}
        <div className="flex flex-col gap-2">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setActiveCategory(cat.value)}
              className={`flex items-center gap-3 p-3 rounded-xl text-label-sm font-semibold transition-all ${
                activeCategory === cat.value ? 'bg-primary text-white shadow-md' : 'hover:translate-x-1'
              }`}
              style={{
                background: activeCategory === cat.value ? 'var(--brand-primary)' : 'transparent',
                color: activeCategory === cat.value ? 'white' : 'var(--stitch-on-surface-variant)',
              }}
            >
              <span className="material-symbols-outlined text-[20px]">{cat.icon}</span>
              {cat.label}
            </button>
          ))}
        </div>

        {/* Clothes Selection Grid */}
        <div className="grid grid-cols-2 gap-4 flex-1 overflow-y-auto max-h-[300px] custom-scrollbar pr-1">
          {filteredItems.length === 0 ? (
            <div className="col-span-2 py-8 text-center text-gray-500 text-label-sm space-y-2">
              <span className="material-symbols-outlined text-3xl">inbox</span>
              <p>No items uploaded</p>
            </div>
          ) : (
            filteredItems.map((item) => (
              <div
                key={item._id}
                onClick={() => handleSelectItem(item)}
                className="group relative aspect-square rounded-xl overflow-hidden cursor-pointer bg-white border border-gray-150 hover:border-brand-primary transition-all shadow-sm flex items-center justify-center"
              >
                <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                  <span className="material-symbols-outlined text-3xl">add</span>
                </div>
              </div>
            ))
          )}
        </div>
      </aside>

      {/* Outfit Canvas Workspace */}
      <section className="lg:col-span-8 relative rounded-3xl overflow-hidden border flex flex-col justify-between p-8 min-h-[500px]"
        style={{ borderColor: 'rgba(108, 122, 119, 0.1)', background: 'var(--brand-bg-light)' }}>
        
        {/* Dotted canvas background */}
        <div className="absolute inset-0 canvas-pattern opacity-40 pointer-events-none" />

        {/* Canvas Header */}
        <div className="z-10 flex justify-between items-start gap-4">
          <div>
            <h2 className="text-headline-md font-heading text-gray-500 opacity-60">Outfit Canvas</h2>
            <p className="text-label-sm" style={{ color: 'var(--stitch-on-surface-variant)' }}>Design your custom daily look</p>
          </div>

          {/* Weather Widget */}
          <div className="glass-card p-4 rounded-2xl border border-outline/10 shadow-sm max-w-[200px] z-10">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2" style={{ color: 'var(--stitch-on-surface)' }}>
                <span className="material-symbols-outlined" style={{ color: 'var(--brand-primary)' }}>cloud</span>
                <span className="text-label-md font-bold">London</span>
              </div>
              <span className="text-label-md font-bold" style={{ color: 'var(--stitch-on-surface)' }}>18°C</span>
            </div>
            <div className="rounded-lg p-2" style={{ background: 'rgba(0, 106, 97, 0.05)' }}>
              <p className="text-[10px] uppercase tracking-wider font-bold mb-1" style={{ color: 'var(--brand-primary)' }}>Daily Planner</p>
              <p className="text-[11px] leading-tight" style={{ color: 'var(--stitch-on-surface-variant)' }}>Light showers. Perfect for layers & a trench.</p>
            </div>
          </div>
        </div>

        {/* Selected Slots workspace */}
        <div className="flex-1 my-8 flex items-center justify-center relative w-full">
          <div className="grid grid-cols-2 gap-8 relative max-w-lg w-full">
            {/* Top Outerwear Slot */}
            <div className="relative aspect-square border-2 border-dashed rounded-2xl flex items-center justify-center overflow-hidden bg-white/70 group"
              style={{ borderColor: selectedTop ? 'var(--brand-primary)' : 'var(--stitch-outline-variant)' }}>
              {selectedTop ? (
                <>
                  <img src={selectedTop.imageUrl} alt="Tops Outerwear" className="w-full h-full object-cover" />
                  <button
                    onClick={() => handleClearSlot('top')}
                    className="absolute top-2 right-2 p-1.5 bg-brand-accent text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <span className="material-symbols-outlined text-[14px]">close</span>
                  </button>
                </>
              ) : (
                <div className="text-center text-gray-400 space-y-1">
                  <span className="material-symbols-outlined text-3xl">checkroom</span>
                  <p className="text-[10px] uppercase font-bold tracking-wider">Outerwear / Top</p>
                </div>
              )}
            </div>

            {/* Bottoms Slot */}
            <div className="relative aspect-square border-2 border-dashed rounded-2xl flex items-center justify-center overflow-hidden bg-white/70 group"
              style={{ borderColor: selectedBottom ? 'var(--brand-primary)' : 'var(--stitch-outline-variant)' }}>
              {selectedBottom ? (
                <>
                  <img src={selectedBottom.imageUrl} alt="Bottoms pants" className="w-full h-full object-cover" />
                  <button
                    onClick={() => handleClearSlot('bottom')}
                    className="absolute top-2 right-2 p-1.5 bg-brand-accent text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <span className="material-symbols-outlined text-[14px]">close</span>
                  </button>
                </>
              ) : (
                <div className="text-center text-gray-400 space-y-1">
                  <span className="material-symbols-outlined text-3xl">grid_view</span>
                  <p className="text-[10px] uppercase font-bold tracking-wider">Bottoms / Pants</p>
                </div>
              )}
            </div>

            {/* Accessory Slot */}
            <div className="relative aspect-square border-2 border-dashed rounded-2xl flex items-center justify-center overflow-hidden bg-white/70 group"
              style={{ borderColor: selectedAccessory ? 'var(--brand-primary)' : 'var(--stitch-outline-variant)' }}>
              {selectedAccessory ? (
                <>
                  <img src={selectedAccessory.imageUrl} alt="Accessories" className="w-full h-full object-cover" />
                  <button
                    onClick={() => handleClearSlot('accessory')}
                    className="absolute top-2 right-2 p-1.5 bg-brand-accent text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <span className="material-symbols-outlined text-[14px]">close</span>
                  </button>
                </>
              ) : (
                <div className="text-center text-gray-400 space-y-1">
                  <span className="material-symbols-outlined text-3xl">layers</span>
                  <p className="text-[10px] uppercase font-bold tracking-wider">Accessory</p>
                </div>
              )}
            </div>

            {/* Footwear Slot */}
            <div className="relative aspect-square border-2 border-dashed rounded-2xl flex items-center justify-center overflow-hidden bg-white/70 group"
              style={{ borderColor: selectedFootwear ? 'var(--brand-primary)' : 'var(--stitch-outline-variant)' }}>
              {selectedFootwear ? (
                <>
                  <img src={selectedFootwear.imageUrl} alt="Footwear shoes" className="w-full h-full object-cover" />
                  <button
                    onClick={() => handleClearSlot('footwear')}
                    className="absolute top-2 right-2 p-1.5 bg-brand-accent text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <span className="material-symbols-outlined text-[14px]">close</span>
                  </button>
                </>
              ) : (
                <div className="text-center text-gray-400 space-y-1">
                  <span className="material-symbols-outlined text-3xl">steps</span>
                  <p className="text-[10px] uppercase font-bold tracking-wider">Footwear / Shoes</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Controls and Purchase bar */}
        <div className="z-10 flex flex-col md:flex-row items-center justify-between gap-6 pt-6 border-t" style={{ borderColor: 'rgba(108, 122, 119, 0.1)' }}>
          <div className="flex items-center gap-4 w-full md:w-auto">
            <button
              onClick={handleReset}
              className="flex items-center gap-2 text-label-md font-semibold transition-colors hover:text-brand-accent"
              style={{ color: 'var(--stitch-on-surface-variant)' }}
            >
              <span className="material-symbols-outlined text-[20px]">restart_alt</span>
              Reset
            </button>

            <div className="flex gap-2 items-center flex-1">
              <input
                type="text"
                placeholder="Combo Name (e.g. Rainy Day)"
                value={outfitName}
                onChange={(e) => setOutfitName(e.target.value)}
                className="input-field text-label-sm max-w-[180px] bg-white"
              />
              <button
                onClick={handleSave}
                className="px-4 py-2.5 rounded-full text-white text-label-sm font-semibold transition-opacity hover:opacity-90"
                style={{ background: 'var(--brand-primary)' }}
              >
                Save
              </button>
            </div>
          </div>

          <div className="flex gap-3 w-full md:w-auto">
            <button
              onClick={handleCheckoutCompleteOutfit}
              className="w-full md:w-auto px-8 py-4 rounded-full text-white text-label-md font-bold shadow-lg flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-98 transition-all"
              style={{ background: 'var(--stitch-secondary-container)' }}
            >
              <span className="material-symbols-outlined">shopping_bag</span>
              Purchase Complete Look
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default OutfitBuilder;
