import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { HiSearch, HiAdjustments, HiChevronDown, HiOutlineSparkles } from 'react-icons/hi';
import api from '../utils/api';
import ProductCard from '../components/ProductCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { CATEGORIES, SUBCATEGORIES } from '../utils/constants';

const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(true);

  // Filters State
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [category, setCategory] = useState(searchParams.get('category') || '');
  const [subcategory, setSubcategory] = useState(searchParams.get('subcategory') || '');
  const [minPrice, setMinPrice] = useState(searchParams.get('minPrice') || '');
  const [maxPrice, setMaxPrice] = useState(searchParams.get('maxPrice') || '');
  const [sort, setSort] = useState(searchParams.get('sort') || '-createdAt');

  // Trigger search params update on input change
  const applyFilters = () => {
    const params = {};
    if (search) params.search = search;
    if (category) params.category = category;
    if (subcategory) params.subcategory = subcategory;
    if (minPrice) params.minPrice = minPrice;
    if (maxPrice) params.maxPrice = maxPrice;
    if (sort) params.sort = sort;
    setSearchParams(params);
  };

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const queryParams = new URLSearchParams(searchParams).toString();
        const { data } = await api.get(`/products?${queryParams}`);
        setProducts(data.data || []);
      } catch (err) {
        console.error('Error fetching products:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [searchParams]);

  const resetFilters = () => {
    setSearch('');
    setCategory('');
    setSubcategory('');
    setMinPrice('');
    setMaxPrice('');
    setSort('-createdAt');
    setSearchParams({});
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header & Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black font-heading text-gray-950 dark:text-white">
            Digital Catalog
          </h1>
          <p className="text-sm text-brand-text-secondary mt-0.5">
            Discover and try on the latest designer collections.
          </p>
        </div>

        <div className="flex items-center gap-3 w-full md:max-w-md">
          {/* Search Input */}
          <div className="relative flex-1">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
              <HiSearch className="w-5 h-5" />
            </span>
            <input
              type="text"
              placeholder="Search garments, brands, style tags..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && applyFilters()}
              className="input-field pl-10 text-sm py-2.5 shadow-xs"
            />
          </div>

          <button
            onClick={applyFilters}
            className="btn-primary py-2.5 px-5 text-sm font-semibold rounded-xl"
          >
            Find
          </button>
        </div>
      </div>

      {/* Main layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Toggleable sidebar */}
        <div className={`lg:col-span-3 space-y-6 ${showFilters ? 'block' : 'hidden lg:block'}`}>
          <div className="bg-white dark:bg-brand-surface-dark border border-gray-100 dark:border-gray-800 rounded-3xl p-6 shadow-sm space-y-6">
            <div className="flex items-center justify-between border-b border-gray-100 dark:border-gray-800 pb-3">
              <h3 className="font-bold text-gray-900 dark:text-white flex items-center gap-1.5">
                <HiAdjustments className="w-4 h-4 text-brand-primary" />
                Filters
              </h3>
              <button
                onClick={resetFilters}
                className="text-xs font-semibold text-brand-accent hover:underline"
              >
                Reset All
              </button>
            </div>

            {/* Category Filter */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-brand-text-secondary uppercase tracking-wider">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => {
                  setCategory(e.target.value);
                  setSubcategory('');
                }}
                className="input-field py-2.5 text-sm"
              >
                <option value="">All Categories</option>
                {CATEGORIES.map((cat) => (
                  <option key={cat.value} value={cat.value}>
                    {cat.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Subcategory Filter */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-brand-text-secondary uppercase tracking-wider">
                Style / Type
              </label>
              <select
                value={subcategory}
                onChange={(e) => setSubcategory(e.target.value)}
                className="input-field py-2.5 text-sm"
              >
                <option value="">All Styles</option>
                {SUBCATEGORIES.map((sub) => (
                  <option key={sub} value={sub}>
                    {sub.charAt(0).toUpperCase() + sub.slice(1)}
                  </option>
                ))}
              </select>
            </div>

            {/* Price Filter */}
            <div className="space-y-3">
              <label className="text-xs font-bold text-brand-text-secondary uppercase tracking-wider block">
                Price Limits
              </label>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="number"
                  placeholder="Min (₹)"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                  className="input-field py-2 px-3 text-xs"
                />
                <input
                  type="number"
                  placeholder="Max (₹)"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  className="input-field py-2 px-3 text-xs"
                />
              </div>
            </div>

            {/* Sort Filter */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-brand-text-secondary uppercase tracking-wider">
                Sort By
              </label>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="input-field py-2.5 text-sm"
              >
                <option value="-createdAt">Newest Additions</option>
                <option value="price">Price: Low to High</option>
                <option value="-price">Price: High to Low</option>
                <option value="-ratings">Popularity</option>
              </select>
            </div>

            <button
              onClick={applyFilters}
              className="w-full btn-primary py-2.5 rounded-xl text-sm font-bold flex items-center justify-center gap-1.5"
            >
              Apply Filter Parameters
            </button>
          </div>
        </div>

        {/* Products Grid (Right side) */}
        <div className="lg:col-span-9 space-y-6">
          {/* Mobile filter toggle */}
          <div className="flex lg:hidden justify-between items-center bg-white dark:bg-brand-surface-dark border border-gray-100 dark:border-gray-800 p-4 rounded-2xl shadow-sm">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="text-sm font-semibold flex items-center gap-1.5 text-gray-700 dark:text-gray-200"
            >
              <HiAdjustments className="w-5 h-5 text-brand-primary" />
              {showFilters ? 'Hide Filters' : 'Show Filters'}
            </button>
            <span className="text-xs font-bold text-brand-text-secondary">
              {products.length} Items Found
            </span>
          </div>

          {loading ? (
            <div className="py-32 flex items-center justify-center">
              <LoadingSpinner size="lg" />
            </div>
          ) : products.length === 0 ? (
            <div className="bg-white dark:bg-brand-surface-dark border border-gray-100 dark:border-gray-800 rounded-3xl p-16 text-center space-y-4">
              <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto text-gray-400">
                <HiAdjustments className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">No products found</h3>
                <p className="text-xs text-brand-text-secondary mt-1">
                  Adjust your search terms or filters to find match.
                </p>
              </div>
              <button
                onClick={resetFilters}
                className="btn-primary text-xs py-2 px-5"
              >
                Clear Search Filter
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {products.map((prod) => (
                <ProductCard key={prod._id} product={prod} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Shop;
