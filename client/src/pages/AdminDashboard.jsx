import React, { useState, useEffect } from 'react';
import { HiOutlineDatabase, HiOutlineSparkles, HiPlus, HiTrash, HiSave, HiCheck, HiTag, HiAdjustments } from 'react-icons/hi';
import { toast } from 'react-hot-toast';
import api from '../utils/api';
import LoadingSpinner from '../components/LoadingSpinner';
import useBrandStore from '../context/BrandContext';

const AdminDashboard = () => {
  const { fetchBrandSettings } = useBrandStore();
  const [activeTab, setActiveTab] = useState('stats'); // 'stats', 'products', 'brand'
  const [stats, setStats] = useState(null);
  const [statsLoading, setStatsLoading] = useState(true);

  // Products state
  const [products, setProducts] = useState([]);
  const [productsLoading, setProductsLoading] = useState(true);
  const [productFormOpen, setProductFormOpen] = useState(false);

  // Add Product Form states
  const [prodName, setProdName] = useState('');
  const [prodBrand, setProdBrand] = useState('');
  const [prodDescription, setProdDescription] = useState('');
  const [prodPrice, setProdPrice] = useState('');
  const [prodOriginalPrice, setProdOriginalPrice] = useState('');
  const [prodCategory, setProdCategory] = useState('men');
  const [prodSubcategory, setProdSubcategory] = useState('tops');
  const [prodSizes, setProdSizes] = useState('S,M,L,XL');
  const [prodColors, setProdColors] = useState('Black,White,Gray');
  const [prodGarmentType, setProdGarmentType] = useState('top');
  const [prodFile, setProdFile] = useState(null);
  const [prodPreview, setProdPreview] = useState(null);
  const [prodSaving, setProdSaving] = useState(false);

  // Brand customize states
  const [brandName, setBrandName] = useState('');
  const [brandTagline, setBrandTagline] = useState('');
  const [brandPrimary, setBrandPrimary] = useState('#00B8A9');
  const [brandAccent, setBrandAccent] = useState('#FF6B5E');
  const [brandBgLight, setBrandBgLight] = useState('#F8F4F0');
  const [brandBgDark, setBrandBgDark] = useState('#1A1A1A');
  const [brandSaving, setBrandSaving] = useState(false);

  const fetchStats = async () => {
    setStatsLoading(true);
    try {
      const { data } = await api.get('/admin/stats');
      setStats(data.data);
    } catch (err) {
      console.error(err);
      toast.error('Failed to retrieve store analytics.');
    } finally {
      setStatsLoading(false);
    }
  };

  const fetchProducts = async () => {
    setProductsLoading(true);
    try {
      const { data } = await api.get('/products');
      setProducts(data.data || []);
    } catch (err) {
      console.error(err);
      toast.error('Failed to load products list.');
    } finally {
      setProductsLoading(true); // Wait, setting products loading to true? Let's make sure it is false!
      setProductsLoading(false);
    }
  };

  const fetchBrandConfig = async () => {
    try {
      const { data } = await api.get('/admin/brand');
      const b = data.data;
      if (b) {
        setBrandName(b.brandName || '');
        setBrandTagline(b.tagline || '');
        setBrandPrimary(b.primaryColor || '#00B8A9');
        setBrandAccent(b.accentColor || '#FF6B5E');
        setBrandBgLight(b.bgLight || '#F8F4F0');
        setBrandBgDark(b.bgDark || '#1A1A1A');
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (activeTab === 'stats') fetchStats();
    if (activeTab === 'products') fetchProducts();
    if (activeTab === 'brand') fetchBrandConfig();
  }, [activeTab]);

  const handleProductFileChange = (e) => {
    const selected = e.target.files?.[0];
    if (selected) {
      setProdFile(selected);
      const reader = new FileReader();
      reader.onload = () => setProdPreview(reader.result);
      reader.readAsDataURL(selected);
    }
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    if (!prodName || !prodBrand || !prodPrice || !prodFile) {
      return toast.error('Please enter name, brand, price and image file.');
    }

    setProdSaving(true);
    const formData = new FormData();
    formData.append('name', prodName);
    formData.append('brand', prodBrand);
    formData.append('description', prodDescription);
    formData.append('price', prodPrice);
    formData.append('originalPrice', prodOriginalPrice || prodPrice);
    formData.append('category', prodCategory);
    formData.append('subcategory', prodSubcategory);
    formData.append('garmentType', prodGarmentType);
    formData.append('sizes', prodSizes);
    formData.append('colors', prodColors);
    formData.append('productImage', prodFile);

    try {
      await api.post('/products', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      toast.success('Product created successfully!');
      // Reset form
      setProdName('');
      setProdBrand('');
      setProdDescription('');
      setProdPrice('');
      setProdOriginalPrice('');
      setProdFile(null);
      setProdPreview(null);
      setProductFormOpen(false);
      fetchProducts();
    } catch (err) {
      console.error(err);
      toast.error('Failed to create product.');
    } finally {
      setProdSaving(false);
    }
  };

  const handleDeleteProduct = async (productId) => {
    if (!window.confirm('Delete this product permanently?')) return;
    try {
      await api.delete(`/products/${productId}`);
      toast.success('Product removed.');
      fetchProducts();
    } catch (err) {
      console.error(err);
      toast.error('Could not remove product.');
    }
  };

  const handleSaveBrand = async (e) => {
    e.preventDefault();
    setBrandSaving(true);
    try {
      await api.put('/admin/brand', {
        brandName,
        tagline: brandTagline,
        primaryColor: brandPrimary,
        accentColor: brandAccent,
        bgLight: brandBgLight,
        bgDark: brandBgDark,
      });
      toast.success('White-label settings updated!');
      // Apply changes to UI immediately
      fetchBrandSettings();
    } catch (err) {
      console.error(err);
      toast.error('Failed to save brand customization.');
    } finally {
      setBrandSaving(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div>
        <h1 className="text-3xl font-black font-heading text-gray-950 dark:text-white">Admin Dashboard</h1>
        <p className="text-sm text-brand-text-secondary mt-0.5">
          Manage platform parameters, store inventory and white-label custom themes.
        </p>
      </div>

      {/* Tabs navigation */}
      <div className="flex border-b border-gray-150 dark:border-gray-800 gap-6">
        <button
          onClick={() => setActiveTab('stats')}
          className={`pb-3 font-bold text-sm border-b-2 transition-all ${
            activeTab === 'stats'
              ? 'border-brand-primary text-brand-primary'
              : 'border-transparent text-brand-text-secondary hover:text-brand-text-primary'
          }`}
        >
          Store Analytics
        </button>
        <button
          onClick={() => setActiveTab('products')}
          className={`pb-3 font-bold text-sm border-b-2 transition-all ${
            activeTab === 'products'
              ? 'border-brand-primary text-brand-primary'
              : 'border-transparent text-brand-text-secondary hover:text-brand-text-primary'
          }`}
        >
          Catalog Inventory
        </button>
        <button
          onClick={() => setActiveTab('brand')}
          className={`pb-3 font-bold text-sm border-b-2 transition-all ${
            activeTab === 'brand'
              ? 'border-brand-primary text-brand-primary'
              : 'border-transparent text-brand-text-secondary hover:text-brand-text-primary'
          }`}
        >
          Theme Branding Customizer
        </button>
      </div>

      <div>
        {/* Analytics Tab */}
        {activeTab === 'stats' && (
          statsLoading ? (
            <div className="py-20 flex justify-center"><LoadingSpinner size="md" /></div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
              <div className="bg-white dark:bg-brand-surface-dark border border-gray-100 dark:border-gray-800 p-6 rounded-3xl shadow-sm space-y-2">
                <p className="text-xs font-bold text-brand-text-secondary uppercase tracking-wider">Total Sales Revenue</p>
                <p className="text-3xl font-black text-brand-primary">₹{stats?.totalRevenue || 0}</p>
              </div>
              <div className="bg-white dark:bg-brand-surface-dark border border-gray-100 dark:border-gray-800 p-6 rounded-3xl shadow-sm space-y-2">
                <p className="text-xs font-bold text-brand-text-secondary uppercase tracking-wider">Registered Accounts</p>
                <p className="text-3xl font-black text-gray-900 dark:text-white">{stats?.totalUsers || 0}</p>
              </div>
              <div className="bg-white dark:bg-brand-surface-dark border border-gray-100 dark:border-gray-800 p-6 rounded-3xl shadow-sm space-y-2">
                <p className="text-xs font-bold text-brand-text-secondary uppercase tracking-wider">Virtual Try-Ons Run</p>
                <p className="text-3xl font-black text-brand-accent">{stats?.totalTryOns || 0}</p>
              </div>
              <div className="bg-white dark:bg-brand-surface-dark border border-gray-100 dark:border-gray-800 p-6 rounded-3xl shadow-sm space-y-2">
                <p className="text-xs font-bold text-brand-text-secondary uppercase tracking-wider">Product Inventory Count</p>
                <p className="text-3xl font-black text-gray-900 dark:text-white">{stats?.totalProducts || 0}</p>
              </div>
            </div>
          )
        )}

        {/* Products Management Tab */}
        {activeTab === 'products' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="font-bold text-lg text-gray-950 dark:text-white">Product Catalog</h3>
              <button
                onClick={() => setProductFormOpen(!productFormOpen)}
                className="btn-primary py-2 px-5 text-sm font-semibold rounded-xl flex items-center gap-1"
              >
                <HiPlus className="w-4.5 h-4.5 text-white" />
                Add New Product
              </button>
            </div>

            {/* Product Creation Form Overlay */}
            {productFormOpen && (
              <form
                onSubmit={handleAddProduct}
                className="bg-white dark:bg-brand-surface-dark border border-gray-100 dark:border-gray-800 p-6 rounded-3xl shadow-lg space-y-4 max-w-3xl animate-slide-down"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-brand-text-secondary uppercase">Garment Title</label>
                    <input
                      type="text"
                      placeholder="e.g. Vintage Denim Jacket"
                      value={prodName}
                      onChange={(e) => setProdName(e.target.value)}
                      className="input-field text-xs py-2.5 px-3"
                      required
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-brand-text-secondary uppercase">Brand Label</label>
                    <input
                      type="text"
                      placeholder="e.g. Levi's"
                      value={prodBrand}
                      onChange={(e) => setProdBrand(e.target.value)}
                      className="input-field text-xs py-2.5 px-3"
                      required
                    />
                  </div>

                  <div className="col-span-full space-y-1">
                    <label className="text-[10px] font-bold text-brand-text-secondary uppercase">Description</label>
                    <textarea
                      placeholder="Product fit, fabric composition, etc."
                      value={prodDescription}
                      onChange={(e) => setProdDescription(e.target.value)}
                      className="input-field text-xs py-2 px-3 h-20"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-brand-text-secondary uppercase">Price (₹)</label>
                    <input
                      type="number"
                      placeholder="Price"
                      value={prodPrice}
                      onChange={(e) => setProdPrice(e.target.value)}
                      className="input-field text-xs py-2.5 px-3"
                      required
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-brand-text-secondary uppercase">Original Price (₹)</label>
                    <input
                      type="number"
                      placeholder="Original Price"
                      value={prodOriginalPrice}
                      onChange={(e) => setProdOriginalPrice(e.target.value)}
                      className="input-field text-xs py-2.5 px-3"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-brand-text-secondary uppercase">Category</label>
                    <select
                      value={prodCategory}
                      onChange={(e) => setProdCategory(e.target.value)}
                      className="input-field text-xs py-2.5 px-3 font-semibold"
                    >
                      <option value="men">Men</option>
                      <option value="women">Women</option>
                      <option value="unisex">Unisex</option>
                      <option value="kids">Kids</option>
                      <option value="accessories">Accessories</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-brand-text-secondary uppercase">Style Tag</label>
                    <select
                      value={prodSubcategory}
                      onChange={(e) => setProdSubcategory(e.target.value)}
                      className="input-field text-xs py-2.5 px-3 font-semibold"
                    >
                      <option value="tops">Tops</option>
                      <option value="bottoms">Bottoms</option>
                      <option value="dresses">Dresses</option>
                      <option value="outerwear">Outerwear</option>
                      <option value="shoes">Shoes</option>
                      <option value="accessories">Accessories</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-brand-text-secondary uppercase">Sizes (comma-separated)</label>
                    <input
                      type="text"
                      placeholder="S,M,L,XL"
                      value={prodSizes}
                      onChange={(e) => setProdSizes(e.target.value)}
                      className="input-field text-xs py-2.5 px-3"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-brand-text-secondary uppercase">Colors (comma-separated)</label>
                    <input
                      type="text"
                      placeholder="Black,White,Blue"
                      value={prodColors}
                      onChange={(e) => setProdColors(e.target.value)}
                      className="input-field text-xs py-2.5 px-3"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-brand-text-secondary uppercase">Try-On Garment Body Segment</label>
                    <select
                      value={prodGarmentType}
                      onChange={(e) => setProdGarmentType(e.target.value)}
                      className="input-field text-xs py-2.5 px-3 font-semibold"
                    >
                      <option value="top">Top Segment (T-shirt, jacket)</option>
                      <option value="bottom">Bottom Segment (Trousers, skirt)</option>
                      <option value="dress">Full Body (Dress, jumpsuit)</option>
                      <option value="accessory">Accessory (Bag, glasses)</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-brand-text-secondary uppercase">Garment Catalog Photo</label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleProductFileChange}
                      className="text-xs mt-1 block"
                      required
                    />
                    {prodPreview && (
                      <img src={prodPreview} alt="Preview" className="w-16 h-20 object-cover mt-2 rounded-lg" />
                    )}
                  </div>
                </div>

                <div className="flex gap-3 pt-4 border-t border-gray-100 dark:border-gray-800">
                  <button
                    type="button"
                    onClick={() => setProductFormOpen(false)}
                    className="flex-1 btn-outline py-2.5 text-xs font-bold rounded-xl"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={prodSaving}
                    className="flex-1 btn-primary py-2.5 text-xs font-bold rounded-xl"
                  >
                    {prodSaving ? 'Creating Product...' : 'Create Product Entry'}
                  </button>
                </div>
              </form>
            )}

            {/* Inventory table */}
            <div className="bg-white dark:bg-brand-surface-dark border border-gray-100 dark:border-gray-800 rounded-3xl overflow-hidden shadow-xs">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs font-semibold text-brand-text-secondary">
                  <thead className="bg-gray-50 dark:bg-gray-800 text-[10px] uppercase font-bold text-brand-text-secondary border-b border-gray-100 dark:border-gray-700">
                    <tr>
                      <th className="px-6 py-4">Image</th>
                      <th className="px-6 py-4">Garment</th>
                      <th className="px-6 py-4">Brand</th>
                      <th className="px-6 py-4">Price</th>
                      <th className="px-6 py-4">Category</th>
                      <th className="px-6 py-4">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                    {products.map((prod) => (
                      <tr key={prod._id} className="hover:bg-gray-50/50 dark:hover:bg-gray-800/30">
                        <td className="px-6 py-4">
                          <img
                            src={prod.images?.[0]?.url || prod.images?.[0] || 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=100&q=80'}
                            alt={prod.name}
                            className="w-10 h-12 object-cover rounded-md"
                          />
                        </td>
                        <td className="px-6 py-4 font-bold text-gray-900 dark:text-white">{prod.name}</td>
                        <td className="px-6 py-4">{prod.brand}</td>
                        <td className="px-6 py-4 font-bold text-brand-primary">₹{prod.price}</td>
                        <td className="px-6 py-4 capitalize">{prod.category} • {prod.subcategory}</td>
                        <td className="px-6 py-4">
                          <button
                            onClick={() => handleDeleteProduct(prod._id)}
                            className="text-brand-accent hover:text-red-700 font-bold flex items-center gap-0.5"
                          >
                            <HiTrash className="w-4.5 h-4.5" />
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* White label Theme customize Tab */}
        {activeTab === 'brand' && (
          <form
            onSubmit={handleSaveBrand}
            className="bg-white dark:bg-brand-surface-dark border border-gray-100 dark:border-gray-800 rounded-3xl p-6 md:p-8 max-w-2xl shadow-xl space-y-6"
          >
            <h3 className="font-bold text-lg text-gray-900 dark:text-white flex items-center gap-1.5 border-b border-gray-100 dark:border-gray-800 pb-3">
              <HiAdjustments className="text-brand-primary" />
              Dynamic Site Config
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-brand-text-secondary uppercase">Brand Name</label>
                <input
                  type="text"
                  value={brandName}
                  onChange={(e) => setBrandName(e.target.value)}
                  className="input-field text-xs py-2.5 px-3"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-brand-text-secondary uppercase">Tagline</label>
                <input
                  type="text"
                  value={brandTagline}
                  onChange={(e) => setBrandTagline(e.target.value)}
                  className="input-field text-xs py-2.5 px-3"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-brand-text-secondary uppercase block">Primary Theme (Teal/Jade)</label>
                <div className="flex gap-2">
                  <input
                    type="color"
                    value={brandPrimary}
                    onChange={(e) => setBrandPrimary(e.target.value)}
                    className="h-9 w-12 rounded-lg border cursor-pointer bg-transparent"
                  />
                  <input
                    type="text"
                    value={brandPrimary}
                    onChange={(e) => setBrandPrimary(e.target.value)}
                    className="input-field text-xs py-2 px-3 flex-1"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-brand-text-secondary uppercase block">Accent Theme (Coral/Red)</label>
                <div className="flex gap-2">
                  <input
                    type="color"
                    value={brandAccent}
                    onChange={(e) => setBrandAccent(e.target.value)}
                    className="h-9 w-12 rounded-lg border cursor-pointer bg-transparent"
                  />
                  <input
                    type="text"
                    value={brandAccent}
                    onChange={(e) => setBrandAccent(e.target.value)}
                    className="input-field text-xs py-2 px-3 flex-1"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-brand-text-secondary uppercase block">Light Mode Background</label>
                <div className="flex gap-2">
                  <input
                    type="color"
                    value={brandBgLight}
                    onChange={(e) => setBrandBgLight(e.target.value)}
                    className="h-9 w-12 rounded-lg border cursor-pointer bg-transparent"
                  />
                  <input
                    type="text"
                    value={brandBgLight}
                    onChange={(e) => setBrandBgLight(e.target.value)}
                    className="input-field text-xs py-2 px-3 flex-1"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-brand-text-secondary uppercase block">Dark Mode Background</label>
                <div className="flex gap-2">
                  <input
                    type="color"
                    value={brandBgDark}
                    onChange={(e) => setBrandBgDark(e.target.value)}
                    className="h-9 w-12 rounded-lg border cursor-pointer bg-transparent"
                  />
                  <input
                    type="text"
                    value={brandBgDark}
                    onChange={(e) => setBrandBgDark(e.target.value)}
                    className="input-field text-xs py-2 px-3 flex-1"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={brandSaving}
              className="btn-primary rounded-xl py-3 px-6 text-sm font-bold shadow-md shadow-brand-primary/25"
            >
              {brandSaving ? 'Applying Changes...' : 'Save & Propagate Brand Theme'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
