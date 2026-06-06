import React, { useState } from 'react';
import { HiPlus, HiTrash, HiOutlineSparkles, HiSave, HiOutlineFolderAdd } from 'react-icons/hi';
import { toast } from 'react-hot-toast';

const OutfitBuilder = ({ closetItems = [], onSaveOutfit }) => {
  const [selectedTop, setSelectedTop] = useState(null);
  const [selectedBottom, setSelectedBottom] = useState(null);
  const [selectedFootwear, setSelectedFootwear] = useState(null);
  const [selectedAccessory, setSelectedAccessory] = useState(null);
  const [outfitName, setOutfitName] = useState('');
  const [activeCategory, setActiveCategory] = useState('tops');

  const categories = [
    { value: 'tops', label: '👕 Tops' },
    { value: 'bottoms', label: '👖 Bottoms' },
    { value: 'shoes', label: '👟 Shoes' },
    { value: 'accessories', label: '👜 Accessories' },
  ];

  // Group closet items
  const filteredItems = closetItems.filter((item) => {
    const cat = item.category?.toLowerCase() || '';
    if (activeCategory === 'tops') return cat.includes('top') || cat.includes('shirt') || cat.includes('jacket') || cat.includes('dress');
    if (activeCategory === 'bottoms') return cat.includes('bottom') || cat.includes('pant') || cat.includes('skirt') || cat.includes('jean');
    if (activeCategory === 'shoes') return cat.includes('shoe') || cat.includes('footwear') || cat.includes('sneaker');
    if (activeCategory === 'accessories') return cat.includes('accessory') || cat.includes('bag') || cat.includes('hat') || cat.includes('glass') || cat.includes('watch');
    return false;
  });

  const handleSelectItem = (item) => {
    const cat = item.category?.toLowerCase() || '';
    if (cat.includes('top') || cat.includes('shirt') || cat.includes('jacket') || cat.includes('dress')) {
      setSelectedTop(item);
    } else if (cat.includes('bottom') || cat.includes('pant') || cat.includes('skirt') || cat.includes('jean')) {
      setSelectedBottom(item);
    } else if (cat.includes('shoe') || cat.includes('footwear') || cat.includes('sneaker')) {
      setSelectedFootwear(item);
    } else {
      setSelectedAccessory(item);
    }
    toast.success(`Selected for ${item.category}`);
  };

  const handleClearSlot = (slot) => {
    if (slot === 'top') setSelectedTop(null);
    if (slot === 'bottom') setSelectedBottom(null);
    if (slot === 'footwear') setSelectedFootwear(null);
    if (slot === 'accessory') setSelectedAccessory(null);
  };

  const handleSave = () => {
    if (!outfitName.trim()) {
      toast.error('Please name your outfit.');
      return;
    }
    const items = [selectedTop, selectedBottom, selectedFootwear, selectedAccessory].filter(Boolean);
    if (items.length < 2) {
      toast.error('Please select at least 2 items to make an outfit.');
      return;
    }

    onSaveOutfit({
      name: outfitName,
      items: items.map((i) => i._id || i.id || i.imageUrl),
    });
    
    // Clear builder
    setOutfitName('');
    setSelectedTop(null);
    setSelectedBottom(null);
    setSelectedFootwear(null);
    setSelectedAccessory(null);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
      {/* Mannequin / Outfit Canvas (Left side) */}
      <div className="lg:col-span-5 bg-gradient-to-b from-gray-50 to-gray-100 dark:from-brand-surface-dark dark:to-brand-bg-dark rounded-3xl border border-gray-100 dark:border-gray-800 p-6 flex flex-col justify-between shadow-xl min-h-[500px]">
        <div>
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-1.5">
            <HiOutlineSparkles className="text-brand-primary animate-pulse" />
            Style Canvas
          </h3>
          <p className="text-xs text-brand-text-secondary">
            Select items from your wardrobe to assemble a look.
          </p>
        </div>

        {/* Silhouette Grid Slots */}
        <div className="flex-1 my-6 flex flex-col items-center justify-center space-y-4">
          {/* Top Slot */}
          <div className="relative w-36 h-36 border border-dashed border-gray-300 dark:border-gray-700 bg-white dark:bg-brand-bg-dark rounded-2xl flex items-center justify-center overflow-hidden group">
            {selectedTop ? (
              <>
                <img src={selectedTop.imageUrl} alt="Top" className="w-full h-full object-cover" />
                <button
                  onClick={() => handleClearSlot('top')}
                  className="absolute top-2 right-2 p-1 bg-brand-accent text-white rounded-md opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <HiTrash className="w-3.5 h-3.5" />
                </button>
              </>
            ) : (
              <span className="text-xs text-gray-400 font-medium">👕 Top Slot</span>
            )}
          </div>

          {/* Bottom Slot */}
          <div className="relative w-36 h-36 border border-dashed border-gray-300 dark:border-gray-700 bg-white dark:bg-brand-bg-dark rounded-2xl flex items-center justify-center overflow-hidden group">
            {selectedBottom ? (
              <>
                <img src={selectedBottom.imageUrl} alt="Bottom" className="w-full h-full object-cover" />
                <button
                  onClick={() => handleClearSlot('bottom')}
                  className="absolute top-2 right-2 p-1 bg-brand-accent text-white rounded-md opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <HiTrash className="w-3.5 h-3.5" />
                </button>
              </>
            ) : (
              <span className="text-xs text-gray-400 font-medium">👖 Bottom Slot</span>
            )}
          </div>

          <div className="flex gap-4">
            {/* Accessory Slot */}
            <div className="relative w-24 h-24 border border-dashed border-gray-300 dark:border-gray-700 bg-white dark:bg-brand-bg-dark rounded-2xl flex items-center justify-center overflow-hidden group">
              {selectedAccessory ? (
                <>
                  <img src={selectedAccessory.imageUrl} alt="Accessory" className="w-full h-full object-cover" />
                  <button
                    onClick={() => handleClearSlot('accessory')}
                    className="absolute top-2 right-2 p-1 bg-brand-accent text-white rounded-md opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <HiTrash className="w-3 h-3" />
                  </button>
                </>
              ) : (
                <span className="text-[10px] text-gray-400 font-medium">👜 Accessory</span>
              )}
            </div>

            {/* Footwear Slot */}
            <div className="relative w-24 h-24 border border-dashed border-gray-300 dark:border-gray-700 bg-white dark:bg-brand-bg-dark rounded-2xl flex items-center justify-center overflow-hidden group">
              {selectedFootwear ? (
                <>
                  <img src={selectedFootwear.imageUrl} alt="Footwear" className="w-full h-full object-cover" />
                  <button
                    onClick={() => handleClearSlot('footwear')}
                    className="absolute top-2 right-2 p-1 bg-brand-accent text-white rounded-md opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <HiTrash className="w-3 h-3" />
                  </button>
                </>
              ) : (
                <span className="text-[10px] text-gray-400 font-medium">👟 Footwear</span>
              )}
            </div>
          </div>
        </div>

        {/* Save form */}
        <div className="space-y-3">
          <input
            type="text"
            placeholder="Name this look (e.g., Brunch Outfit)"
            value={outfitName}
            onChange={(e) => setOutfitName(e.target.value)}
            className="input-field text-sm"
          />
          <button
            onClick={handleSave}
            className="w-full btn-primary py-2.5 rounded-xl text-sm font-bold flex items-center justify-center gap-1.5"
          >
            <HiSave className="w-4 h-4" />
            Save Outfit Combo
          </button>
        </div>
      </div>

      {/* Wardrobe Selector (Right side) */}
      <div className="lg:col-span-7 flex flex-col justify-between border border-gray-100 dark:border-gray-800 p-6 rounded-3xl bg-white dark:bg-brand-surface-dark shadow-xl">
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">Your Digital Closet</h3>
            <p className="text-xs text-brand-text-secondary mt-0.5">
              Click an item to place it in the style canvas slots.
            </p>
          </div>

          {/* Category tabs */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setActiveCategory(cat.value)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  activeCategory === cat.value
                    ? 'bg-brand-primary text-white shadow-md'
                    : 'bg-gray-100 dark:bg-gray-800 text-brand-text-secondary hover:text-brand-text-primary'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Closet Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 max-h-[360px] overflow-y-auto pr-1">
            {filteredItems.length === 0 ? (
              <div className="col-span-full py-12 flex flex-col items-center justify-center text-center text-gray-400 space-y-2">
                <span className="text-3xl">👗</span>
                <p className="text-sm font-medium">No items found in this slot</p>
                <p className="text-xs text-gray-500 max-w-[200px]">
                  Go to Closet tab to upload clothes or browse our store.
                </p>
              </div>
            ) : (
              filteredItems.map((item) => (
                <div
                  key={item._id || item.id}
                  onClick={() => handleSelectItem(item)}
                  className="group relative aspect-square rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-800 cursor-pointer bg-gray-50 dark:bg-brand-bg-dark hover:border-brand-primary hover:shadow-md transition-all duration-300"
                >
                  <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <HiPlus className="w-6 h-6 text-white" />
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OutfitBuilder;
