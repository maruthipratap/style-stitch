import React, { useState, useEffect } from 'react';
import { HiOutlineFolderAdd, HiPlus, HiTrash, HiOutlineSparkles, HiPhotograph } from 'react-icons/hi';
import { toast } from 'react-hot-toast';
import api from '../utils/api';
import LoadingSpinner from '../components/LoadingSpinner';
import OutfitBuilder from '../components/OutfitBuilder';

const Closet = () => {
  const [activeTab, setActiveTab] = useState('closet'); // 'closet', 'builder', 'outfits'
  const [closetData, setClosetData] = useState({ items: [], outfits: [] });
  const [loading, setLoading] = useState(true);

  // New item upload states
  const [uploadOpen, setUploadOpen] = useState(false);
  const [name, setName] = useState('');
  const [category, setCategory] = useState('tops');
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [uploading, setUploading] = useState(false);

  const fetchCloset = async () => {
    try {
      const { data } = await api.get('/closet');
      setClosetData(data.data || { items: [], outfits: [] });
    } catch (err) {
      console.error('Failed to load closet:', err);
      toast.error('Failed to retrieve digital closet.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCloset();
  }, []);

  const handleFileChange = (e) => {
    const selected = e.target.files?.[0];
    if (selected) {
      setFile(selected);
      const reader = new FileReader();
      reader.onload = () => setPreview(reader.result);
      reader.readAsDataURL(selected);
    }
  };

  const handleAddItem = async (e) => {
    e.preventDefault();
    if (!name.trim()) return toast.error('Please name this garment.');
    if (!file) return toast.error('Please select an image file.');

    setUploading(true);
    const formData = new FormData();
    formData.append('name', name);
    formData.append('category', category);
    formData.append('itemImage', file);

    try {
      await api.post('/closet/items', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      toast.success('Garment added to closet!');
      // Reset form
      setName('');
      setFile(null);
      setPreview(null);
      setUploadOpen(false);
      // Refresh
      fetchCloset();
    } catch (err) {
      console.error('Failed to upload closet item:', err);
      toast.error(err.response?.data?.message || 'Failed to upload item.');
    } finally {
      setUploading(false);
    }
  };

  const handleDeleteItem = async (itemId) => {
    if (!window.confirm('Delete this item from your closet?')) return;
    try {
      await api.delete(`/closet/items/${itemId}`);
      toast.success('Item deleted.');
      fetchCloset();
    } catch (err) {
      console.error('Failed to delete item:', err);
      toast.error('Could not delete item.');
    }
  };

  const handleSaveOutfit = async (outfitPayload) => {
    try {
      await api.post('/closet/outfits', outfitPayload);
      toast.success(`Outfit "${outfitPayload.name}" saved successfully!`);
      fetchCloset();
      setActiveTab('outfits'); // Navigate to outfits list
    } catch (err) {
      console.error('Failed to save outfit:', err);
      toast.error('Failed to save outfit.');
    }
  };

  const handleDeleteOutfit = async (outfitId) => {
    if (!window.confirm('Delete this outfit combo?')) return;
    try {
      await api.delete(`/closet/outfits/${outfitId}`);
      toast.success('Outfit combo deleted.');
      fetchCloset();
    } catch (err) {
      console.error('Failed to delete outfit:', err);
      toast.error('Could not delete outfit.');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black font-heading text-gray-950 dark:text-white">
            Digital Wardrobe
          </h1>
          <p className="text-sm text-brand-text-secondary mt-0.5">
            Organize your clothes, create look outfits, and virtual try-on items.
          </p>
        </div>

        <button
          onClick={() => setUploadOpen(!uploadOpen)}
          className="btn-primary flex items-center justify-center gap-1.5 py-2.5 px-5 text-sm font-semibold rounded-xl"
        >
          <HiOutlineFolderAdd className="w-5 h-5 text-white" />
          Add Clothes Item
        </button>
      </div>

      {/* Upload Drawer / Form Overlay */}
      {uploadOpen && (
        <form
          onSubmit={handleAddItem}
          className="bg-white dark:bg-brand-surface-dark border border-gray-100 dark:border-gray-800 p-6 rounded-3xl shadow-lg grid grid-cols-1 md:grid-cols-2 gap-6 items-start animate-slide-down"
        >
          <div className="space-y-4">
            <h3 className="font-bold text-gray-900 dark:text-white text-base">Add Garment Details</h3>
            <div className="space-y-2">
              <label className="text-xs font-bold text-brand-text-secondary uppercase">Item Name</label>
              <input
                type="text"
                placeholder="e.g. My Black Leather Jacket"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="input-field py-2.5 text-sm"
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-brand-text-secondary uppercase">Garment Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="input-field py-2.5 text-sm"
              >
                <option value="tops">Tops (Tee, shirt, jacket)</option>
                <option value="bottoms">Bottoms (Pants, jeans, skirts)</option>
                <option value="shoes">Footwear (Shoes, sneakers)</option>
                <option value="accessories">Accessories (Bags, hats, sunglasses)</option>
              </select>
            </div>

            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => setUploadOpen(false)}
                className="flex-1 btn-outline py-2 text-sm rounded-xl"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={uploading}
                className="flex-1 btn-primary py-2 text-sm rounded-xl"
              >
                {uploading ? 'Uploading...' : 'Save to Closet'}
              </button>
            </div>
          </div>

          {/* File Picker */}
          <div className="space-y-4">
            <label className="text-xs font-bold text-brand-text-secondary uppercase block">Garment Photo</label>
            <div className="relative aspect-video rounded-2xl border-2 border-dashed border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-brand-bg-dark flex flex-col items-center justify-center overflow-hidden">
              {preview ? (
                <img src={preview} alt="Upload preview" className="w-full h-full object-contain" />
              ) : (
                <div
                  onClick={() => document.getElementById('item-file')?.click()}
                  className="flex flex-col items-center justify-center p-6 text-center cursor-pointer"
                >
                  <HiPhotograph className="w-10 h-10 text-gray-400 mb-2" />
                  <p className="text-xs font-bold text-gray-900 dark:text-white">Choose File</p>
                  <p className="text-[10px] text-gray-400 mt-0.5">Supports JPG, PNG up to 4MB</p>
                </div>
              )}
              <input
                id="item-file"
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleFileChange}
              />
            </div>
          </div>
        </form>
      )}

      {/* Tabs list */}
      <div className="flex border-b border-gray-150 dark:border-gray-800 gap-6">
        <button
          onClick={() => setActiveTab('closet')}
          className={`pb-3 font-bold text-sm tracking-wide border-b-2 transition-all ${
            activeTab === 'closet'
              ? 'border-brand-primary text-brand-primary'
              : 'border-transparent text-brand-text-secondary hover:text-brand-text-primary'
          }`}
        >
          My Clothes ({closetData.items.length})
        </button>
        <button
          onClick={() => setActiveTab('builder')}
          className={`pb-3 font-bold text-sm tracking-wide border-b-2 transition-all ${
            activeTab === 'builder'
              ? 'border-brand-primary text-brand-primary'
              : 'border-transparent text-brand-text-secondary hover:text-brand-text-primary'
          }`}
        >
          Outfit Assemble Canvas
        </button>
        <button
          onClick={() => setActiveTab('outfits')}
          className={`pb-3 font-bold text-sm tracking-wide border-b-2 transition-all ${
            activeTab === 'outfits'
              ? 'border-brand-primary text-brand-primary'
              : 'border-transparent text-brand-text-secondary hover:text-brand-text-primary'
          }`}
        >
          Saved Combos ({closetData.outfits.length})
        </button>
      </div>

      {loading ? (
        <div className="py-24 flex items-center justify-center">
          <LoadingSpinner size="lg" />
        </div>
      ) : (
        <div className="min-h-[400px]">
          {/* Closet Grid */}
          {activeTab === 'closet' && (
            closetData.items.length === 0 ? (
              <div className="bg-white dark:bg-brand-surface-dark border border-gray-100 dark:border-gray-800 rounded-3xl p-16 text-center space-y-4">
                <span className="text-4xl">👚</span>
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white text-base">Your digital closet is empty</h3>
                  <p className="text-xs text-brand-text-secondary mt-1">
                    Upload your clothes images or buy from the shop to populate your closet.
                  </p>
                </div>
                <button onClick={() => setUploadOpen(true)} className="btn-primary text-xs py-2 px-5">
                  Add Item Now
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-6">
                {closetData.items.map((item) => (
                  <div
                    key={item._id}
                    className="group relative bg-white dark:bg-brand-surface-dark border border-gray-100 dark:border-gray-800 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-brand-primary transition-all duration-300"
                  >
                    <div className="aspect-square bg-gray-50 dark:bg-brand-bg-dark overflow-hidden flex items-center justify-center relative">
                      <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
                      {/* Hover delete */}
                      <button
                        onClick={() => handleDeleteItem(item._id)}
                        className="absolute top-2 right-2 p-1.5 bg-brand-accent text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-red-700 shadow-md"
                      >
                        <HiTrash className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="p-3">
                      <h4 className="font-bold text-xs text-gray-900 dark:text-white truncate">{item.name}</h4>
                      <p className="text-[10px] text-brand-primary font-bold mt-0.5 capitalize">{item.category}</p>
                    </div>
                  </div>
                ))}
              </div>
            )
          )}

          {/* Outfit Builder Canvas */}
          {activeTab === 'builder' && (
            <OutfitBuilder closetItems={closetData.items} onSaveOutfit={handleSaveOutfit} />
          )}

          {/* Saved Outfits List */}
          {activeTab === 'outfits' && (
            closetData.outfits.length === 0 ? (
              <div className="bg-white dark:bg-brand-surface-dark border border-gray-100 dark:border-gray-800 rounded-3xl p-16 text-center space-y-4">
                <span className="text-4xl">✨</span>
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white text-base">No outfits created yet</h3>
                  <p className="text-xs text-brand-text-secondary mt-1">
                    Head over to the Outfit Assemble Canvas tab to combine your clothes.
                  </p>
                </div>
                <button onClick={() => setActiveTab('builder')} className="btn-primary text-xs py-2 px-5">
                  Open Assemble Canvas
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
                {closetData.outfits.map((outfit) => (
                  <div
                    key={outfit._id}
                    className="bg-white dark:bg-brand-surface-dark border border-gray-100 dark:border-gray-800 rounded-3xl p-6 shadow-sm space-y-4 relative group hover:shadow-md transition-shadow duration-300"
                  >
                    <div className="flex justify-between items-center">
                      <h3 className="font-bold text-base text-gray-900 dark:text-white">{outfit.name}</h3>
                      <button
                        onClick={() => handleDeleteOutfit(outfit._id)}
                        className="p-1.5 text-gray-400 hover:text-brand-accent hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
                      >
                        <HiTrash className="w-4.5 h-4.5" />
                      </button>
                    </div>

                    {/* Miniature Grid of items in outfit */}
                    <div className="grid grid-cols-4 gap-2">
                      {outfit.items?.map((item, index) => (
                        <div
                          key={index}
                          className="aspect-square bg-gray-50 dark:bg-brand-bg-dark border border-gray-100 dark:border-gray-800 rounded-xl overflow-hidden"
                        >
                          <img
                            src={item.imageUrl || item}
                            alt="Outfit item"
                            className="w-full h-full object-cover"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )
          )}
        </div>
      )}
    </div>
  );
};

export default Closet;
