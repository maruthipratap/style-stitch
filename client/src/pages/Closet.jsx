import React, { useState, useEffect } from 'react';
import { toast } from 'react-hot-toast';
import api from '../utils/api';
import LoadingSpinner from '../components/LoadingSpinner';
import OutfitBuilder from '../components/OutfitBuilder';

const Closet = () => {
  const [activeTab, setActiveTab] = useState('builder'); // 'closet', 'builder', 'outfits'
  const [closetData, setClosetData] = useState({ items: [], outfits: [] });
  const [loading, setLoading] = useState(true);

  // New item upload states
  const [uploadOpen, setUploadOpen] = useState(false);
  const [name, setName] = useState('');
  const [category, setCategory] = useState('tops');
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [uploading, setUploading] = useState(false);

  const fallbackItems = [
    {
      _id: 'c1',
      name: 'Wool Trench Coat',
      category: 'tops',
      imageUrl: 'https://lh3.googleusercontent.com/aida/AP1WRLvPYjpW-hqg0gvGwHgxyjJr9MpWC0lQCd1vZmwU1AlTmr7wEhyUyv4kpijzz6hvzvxfYVvuZXAg6cjZ5KocWCz9MvXMu60D0ZN-ChEHx7ea52iDw_OwboGOhIOvAdSCN4eZFHLPWYnFz4UuWCN1Lfx0X1bOsvbRrOtH5ACjq02eCQcJwXgNHdC3vOZTK3LsQdgZACWETw1VhI0P-EJp1wgb21EF0XGaGKW9sn8NwUmpeg0tJpPzPrWhTmE',
      price: 240
    },
    {
      _id: 'c2',
      name: 'Straight Indigo Denim',
      category: 'bottoms',
      imageUrl: 'https://lh3.googleusercontent.com/aida/AP1WRLuqrBG2xqAel-8psgc4amoCMF1JG7Y9t2m1ZXLfcTTqvYdF-w0vRh8JNvBBydYWb5l3qysYOW6Jj-661wOV0ehHPIEjuryS8xL1pswz8Xmmz_yV-BQ8lXwQSAlG8QQ2irgxMioVjxk_PyZirMqW2iH_4JMGk0bmDiGi5tjlaBgNqKL97ciQtOfozQbH1CNcDFkJPJuktDr7rfnINMKo40XAmwk-mIIU_epqqo3Q6MSwqusXGDnOwsq_YJs',
      price: 120
    },
    {
      _id: 'c3',
      name: 'Cashmere Knit Sweater',
      category: 'tops',
      imageUrl: 'https://lh3.googleusercontent.com/aida/AP1WRLu-4tjX0jDlb9wdNChjn83XfuUqCHKi-zzZ8AoFDONumRPR-YdAsCQUHioXRf2BVO8bA7rlwR2tARobLuleKT_ktnH681QbTOH-YPPP1_s2SsSY4MfKvasqXCx88YITzYyLHq_QQHgg6qC73SY0OSv148HIjB5o0XOwqz3x9qjTkmDp7uoU7rTC-avo04-7CFuS1s71OpOkbdKjK1WUnvUAlHqRqA2zz27SOdN0ovRKlQZlmDgdvvot6w',
      price: 180
    },
    {
      _id: 'c4',
      name: 'Silk Slip Midi Dress',
      category: 'tops',
      imageUrl: 'https://lh3.googleusercontent.com/aida/AP1WRLtmJdoFQCd147dEvD2UuexerOnRyEgoOWdeRsCbqs_gklYmB5xUhZ-KZgBsmJCs9xnI_tGCD5_Lj4RpAgJJq_tF2NvnXNJxdEbCCGSIVkaYxxANHmHHyABkBKF1tOcPVTJ-9Yu6tYVy4otdpa-A5NVX0tO-pYN84bTPT2XG8_Bu9oihFSdgPPknpmxRQwgKj_f7J41UzpFg8PbY2wZ_3AsvmHEmaKorJ5WnpoXLK_YRgThEsljNXqeOpL8',
      price: 155
    },
    {
      _id: 'c5',
      name: 'Essential Tee',
      category: 'tops',
      imageUrl: 'https://lh3.googleusercontent.com/aida/AP1WRLtEXKy8GJBUZ8z0bOFoyGRLKjifRGHlFQTBrj2vkVJ__ufAXFlqsabi5YuSC1Tu-W_f3kO0WhG2AJFrhycqAhpp3DW5qfDHXDbkNoaFm5MggLiO1eBKvXxby6717957NKqXNdBVKv3Yq4T9wDumt7fn8ZBks1L691bfoZ32v--bneqhlCfgMzzXpv4HN0-stz6m5_3gpQTwTIxnEc0P8dMb1QjFWAdxh1bAVI92eS2PTIzc4h08QZ06Zw',
      price: 45
    }
  ];

  const fetchCloset = async () => {
    try {
      const { data } = await api.get('/closet');
      const fetchedData = data.data || { items: [], outfits: [] };
      if (!fetchedData.items || fetchedData.items.length === 0) {
        fetchedData.items = fallbackItems;
      }
      setClosetData(fetchedData);
    } catch (err) {
      console.error('Failed to load closet from server, using fallbacks:', err);
      setClosetData({ items: fallbackItems, outfits: [] });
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
      setName('');
      setFile(null);
      setPreview(null);
      setUploadOpen(false);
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
      setActiveTab('outfits');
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

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center animate-pulse" style={{ background: 'var(--stitch-surface)' }}>
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-24" style={{ background: 'var(--stitch-surface)' }}>
      {/* Header */}
      <header className="max-w-[1440px] mx-auto px-5 md:px-20 pt-8 pb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-display-lg text-4xl" style={{ color: 'var(--stitch-on-surface)' }}>
            Digital Wardrobe
          </h1>
          <p className="text-body-md" style={{ color: 'var(--stitch-on-surface-variant)' }}>
            Organize your garments, design editorial looks, and plan outfits.
          </p>
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => setUploadOpen(!uploadOpen)}
            className="flex items-center gap-2 px-6 py-3 rounded-full text-label-md text-white shadow-md hover:scale-[1.02] active:scale-95 transition-all"
            style={{ background: 'var(--brand-primary)' }}
          >
            <span className="material-symbols-outlined text-[20px]">upload</span>
            Upload Garment
          </button>
        </div>
      </header>

      {/* Upload Form */}
      {uploadOpen && (
        <section className="max-w-[1440px] mx-auto px-5 md:px-20 mb-8 animate-slide-down">
          <form
            onSubmit={handleAddItem}
            className="glass-card border border-outline/10 p-8 rounded-3xl grid grid-cols-1 md:grid-cols-2 gap-8 items-start shadow-xl"
          >
            <div className="space-y-6">
              <h3 className="text-headline-md" style={{ color: 'var(--stitch-on-surface)' }}>Add New Garment</h3>
              <div className="space-y-2">
                <label className="text-label-sm uppercase" style={{ color: 'var(--stitch-on-surface-variant)' }}>Garment Name</label>
                <input
                  type="text"
                  placeholder="e.g. Vintage Tweed Coat"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="input-field text-label-sm"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-label-sm uppercase" style={{ color: 'var(--stitch-on-surface-variant)' }}>Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="input-field text-label-sm bg-transparent"
                >
                  <option value="tops">Tops & Coats</option>
                  <option value="bottoms">Bottoms & Pants</option>
                  <option value="shoes">Footwear</option>
                  <option value="accessories">Accessories</option>
                </select>
              </div>

              <div className="flex gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => setUploadOpen(false)}
                  className="flex-1 py-3 rounded-full border text-label-sm font-semibold transition-all hover:bg-surface-container"
                  style={{ color: 'var(--brand-text-primary)', borderColor: 'var(--brand-text-primary)' }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={uploading}
                  className="flex-1 py-3 rounded-full text-white text-label-sm font-semibold hover:opacity-90 transition-opacity"
                  style={{ background: 'var(--brand-primary)' }}
                >
                  {uploading ? 'Stitching...' : 'Save to Closet'}
                </button>
              </div>
            </div>

            <div className="space-y-4">
              <label className="text-label-sm uppercase block" style={{ color: 'var(--stitch-on-surface-variant)' }}>Garment Photograph</label>
              <div
                onClick={() => document.getElementById('garment-file-picker')?.click()}
                className="relative aspect-video rounded-2xl border-2 border-dashed flex flex-col items-center justify-center overflow-hidden cursor-pointer hover:border-brand-primary transition-colors"
                style={{ borderColor: 'var(--stitch-outline-variant)', background: 'var(--stitch-surface-container-low)' }}
              >
                {preview ? (
                  <img src={preview} alt="Upload preview" className="w-full h-full object-contain" />
                ) : (
                  <div className="flex flex-col items-center justify-center p-6 text-center text-gray-500">
                    <span className="material-symbols-outlined text-4xl mb-2">add_a_photo</span>
                    <p className="text-label-sm font-bold">Upload High-Res Shot</p>
                    <p className="text-[10px] opacity-70 mt-1">PNG, JPG with plain backgrounds preferred</p>
                  </div>
                )}
                <input
                  id="garment-file-picker"
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleFileChange}
                />
              </div>
            </div>
          </form>
        </section>
      )}

      {/* Main Tabs Navigation */}
      <nav className="max-w-[1440px] mx-auto px-5 md:px-20 mb-8 flex border-b gap-8" style={{ borderColor: 'rgba(108, 122, 119, 0.1)' }}>
        <button
          onClick={() => setActiveTab('builder')}
          className={`pb-4 text-label-md transition-all relative ${
            activeTab === 'builder' ? 'font-bold' : 'hover:opacity-75'
          }`}
          style={{ color: activeTab === 'builder' ? 'var(--brand-primary)' : 'var(--stitch-on-surface-variant)' }}
        >
          Outfit Assemble Canvas
          {activeTab === 'builder' && (
            <div className="absolute bottom-0 left-0 w-full h-[3px] rounded-t" style={{ background: 'var(--brand-primary)' }} />
          )}
        </button>

        <button
          onClick={() => setActiveTab('closet')}
          className={`pb-4 text-label-md transition-all relative ${
            activeTab === 'closet' ? 'font-bold' : 'hover:opacity-75'
          }`}
          style={{ color: activeTab === 'closet' ? 'var(--brand-primary)' : 'var(--stitch-on-surface-variant)' }}
        >
          My Clothes ({closetData.items.length})
          {activeTab === 'closet' && (
            <div className="absolute bottom-0 left-0 w-full h-[3px] rounded-t" style={{ background: 'var(--brand-primary)' }} />
          )}
        </button>

        <button
          onClick={() => setActiveTab('outfits')}
          className={`pb-4 text-label-md transition-all relative ${
            activeTab === 'outfits' ? 'font-bold' : 'hover:opacity-75'
          }`}
          style={{ color: activeTab === 'outfits' ? 'var(--brand-primary)' : 'var(--stitch-on-surface-variant)' }}
        >
          Saved Lookbook Combos ({closetData.outfits.length})
          {activeTab === 'outfits' && (
            <div className="absolute bottom-0 left-0 w-full h-[3px] rounded-t" style={{ background: 'var(--brand-primary)' }} />
          )}
        </button>
      </nav>

      {/* Main Section */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-20">
        {activeTab === 'builder' && (
          <OutfitBuilder closetItems={closetData.items} onSaveOutfit={handleSaveOutfit} />
        )}

        {activeTab === 'closet' && (
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-6">
            {closetData.items.map((item) => (
              <div
                key={item._id}
                className="group relative bg-white dark:bg-brand-surface-dark border rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300"
                style={{ borderColor: 'rgba(108, 122, 119, 0.1)' }}
              >
                <div className="aspect-[3/4] bg-gray-50 dark:bg-brand-bg-dark overflow-hidden flex items-center justify-center relative">
                  <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
                  <button
                    onClick={() => handleDeleteItem(item._id)}
                    className="absolute top-2 right-2 p-2 bg-brand-accent text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-red-700 shadow-md flex items-center justify-center"
                  >
                    <span className="material-symbols-outlined text-[16px]">delete</span>
                  </button>
                </div>
                <div className="p-3 space-y-1">
                  <h4 className="font-bold text-label-sm truncate" style={{ color: 'var(--stitch-on-surface)' }}>{item.name}</h4>
                  <p className="text-[10px] tracking-widest uppercase font-bold" style={{ color: 'var(--brand-primary)' }}>{item.category}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'outfits' && (
          closetData.outfits.length === 0 ? (
            <div className="glass-card border border-outline/10 rounded-3xl p-16 text-center space-y-4 max-w-md mx-auto">
              <span className="text-4xl block">✨</span>
              <h3 className="font-bold text-headline-md" style={{ color: 'var(--stitch-on-surface)' }}>Lookbook is Empty</h3>
              <p className="text-body-md" style={{ color: 'var(--stitch-on-surface-variant)' }}>
                Assemble your look items together using our Style Canvas.
              </p>
              <button
                onClick={() => setActiveTab('builder')}
                className="py-3 px-6 rounded-full text-white text-label-sm font-semibold"
                style={{ background: 'var(--brand-primary)' }}
              >
                Open Style Canvas
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
              {closetData.outfits.map((outfit) => (
                <div
                  key={outfit._id}
                  className="bg-white dark:bg-brand-surface-dark border p-6 rounded-3xl shadow-sm relative group hover:shadow-md transition-shadow duration-300"
                  style={{ borderColor: 'rgba(108, 122, 119, 0.1)' }}
                >
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="font-bold text-headline-md" style={{ color: 'var(--stitch-on-surface)' }}>{outfit.name}</h3>
                    <button
                      onClick={() => handleDeleteOutfit(outfit._id)}
                      className="p-2 text-gray-400 hover:text-brand-accent hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors flex items-center justify-center"
                    >
                      <span className="material-symbols-outlined text-[20px]">delete</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-4 gap-2">
                    {outfit.items?.map((item, index) => {
                      const itemObj = closetData.items.find((i) => i._id === item || i.id === item) || item;
                      const img = itemObj?.imageUrl || item;
                      return (
                        <div
                          key={index}
                          className="aspect-square bg-gray-50 border rounded-xl overflow-hidden"
                          style={{ borderColor: 'rgba(108, 122, 119, 0.1)' }}
                        >
                          <img src={img} alt="Outfit item" className="w-full h-full object-cover" />
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )
        )}
      </section>
    </div>
  );
};

export default Closet;
