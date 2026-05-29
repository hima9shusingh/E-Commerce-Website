import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Filter, X, SlidersHorizontal } from 'lucide-react';
import { useProducts } from '../hooks/useProducts';
import { useDebounce } from '../hooks/useDebounce';
import ProductCard from '../components/ProductCard';
import { ProductSkeleton } from '../components/Skeleton';
import Pagination from '../components/Pagination';

const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);
  
  // Local state for filters
  const [searchTerm, setSearchTerm] = useState(searchParams.get('search') || '');
  const debouncedSearch = useDebounce(searchTerm, 300);

  const currentCategory = searchParams.get('category') || 'All';
  const currentMinPrice = searchParams.get('minPrice') || '';
  const currentMaxPrice = searchParams.get('maxPrice') || '';
  const currentRating = searchParams.get('rating') || '';
  const currentInStock = searchParams.get('inStock') === 'true';
  const currentSort = searchParams.get('sort') || 'newest';
  const currentPage = parseInt(searchParams.get('page') || '1', 10);

  const { products, loading, error, totalPages, totalProducts } = useProducts({
    search: debouncedSearch,
    category: currentCategory !== 'All' ? currentCategory : undefined,
    minPrice: currentMinPrice,
    maxPrice: currentMaxPrice,
    rating: currentRating,
    inStock: currentInStock,
    sort: currentSort,
    page: currentPage,
  });

  // Sync search input with URL if it was changed in URL
  useEffect(() => {
    setSearchTerm(searchParams.get('search') || '');
  }, [searchParams]);

  // Update URL params
  const updateParams = (newParams) => {
    const params = new URLSearchParams(searchParams);
    Object.entries(newParams).forEach(([key, value]) => {
      if (value === '' || value === undefined || value === null || value === false || value === 'All') {
        params.delete(key);
      } else {
        params.set(key, value);
      }
    });
    // Reset page on filter change
    if (!newParams.page && newParams.page !== currentPage) {
      params.set('page', '1');
    }
    setSearchParams(params);
  };

  const handleReset = () => {
    setSearchParams({});
    setSearchTerm('');
  };

  const categories = ['All', 'Electronics', 'Fashion', 'Home', 'Sports'];

  const FilterSidebar = () => (
    <div className="space-y-8">
      {/* Category */}
      <div>
        <h3 className="font-semibold text-gray-900 mb-4">Category</h3>
        <div className="space-y-3">
          {categories.map((cat) => (
            <label key={cat} className="flex items-center space-x-3 cursor-pointer group">
              <input
                type="radio"
                name="category"
                checked={currentCategory === cat}
                onChange={() => updateParams({ category: cat })}
                className="w-4 h-4 text-brand-600 border-gray-300 focus:ring-brand-500"
              />
              <span className={`text-sm ${currentCategory === cat ? 'font-medium text-brand-600' : 'text-gray-600 group-hover:text-brand-600'}`}>
                {cat}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h3 className="font-semibold text-gray-900 mb-4">Price Range</h3>
        <div className="flex items-center space-x-2">
          <input
            type="number"
            placeholder="Min"
            value={currentMinPrice}
            onChange={(e) => updateParams({ minPrice: e.target.value })}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
          <span className="text-gray-400">-</span>
          <input
            type="number"
            placeholder="Max"
            value={currentMaxPrice}
            onChange={(e) => updateParams({ maxPrice: e.target.value })}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
        </div>
      </div>

      {/* Rating */}
      <div>
        <h3 className="font-semibold text-gray-900 mb-4">Rating</h3>
        <div className="space-y-3">
          {[4, 3, 2].map((rating) => (
            <label key={rating} className="flex items-center space-x-3 cursor-pointer group">
              <input
                type="radio"
                name="rating"
                checked={currentRating === rating.toString()}
                onChange={() => updateParams({ rating: rating.toString() })}
                className="w-4 h-4 text-brand-600 border-gray-300 focus:ring-brand-500"
              />
              <span className={`text-sm ${currentRating === rating.toString() ? 'font-medium text-brand-600' : 'text-gray-600 group-hover:text-brand-600'}`}>
                {rating}★ & Up
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Stock */}
      <div>
        <label className="flex items-center space-x-3 cursor-pointer group">
          <input
            type="checkbox"
            checked={currentInStock}
            onChange={(e) => updateParams({ inStock: e.target.checked })}
            className="w-4 h-4 rounded text-brand-600 border-gray-300 focus:ring-brand-500"
          />
          <span className="text-sm font-semibold text-gray-900 group-hover:text-brand-600">In Stock Only</span>
        </label>
      </div>

      <button
        onClick={handleReset}
        className="w-full py-2.5 px-4 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-medium transition-colors text-sm"
      >
        Reset Filters
      </button>
    </div>
  );

  return (
    <div className="pb-16 pt-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Shop</h1>
          <p className="text-gray-500 mt-2">Showing {totalProducts} results</p>
        </div>

        <div className="flex items-center space-x-4 w-full md:w-auto">
          {/* Search */}
          <div className="relative flex-grow md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                updateParams({ search: e.target.value });
              }}
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 shadow-sm text-sm"
            />
          </div>

          {/* Sort */}
          <select
            value={currentSort}
            onChange={(e) => updateParams({ sort: e.target.value })}
            className="px-4 py-2.5 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 shadow-sm text-sm cursor-pointer"
          >
            <option value="newest">Newest</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>

          {/* Mobile Filter Toggle */}
          <button
            onClick={() => setIsMobileFiltersOpen(true)}
            className="md:hidden p-2.5 bg-white border border-gray-200 rounded-xl shadow-sm text-gray-700 hover:text-brand-600"
          >
            <SlidersHorizontal size={20} />
          </button>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Desktop Sidebar */}
        <aside className="hidden md:block w-64 flex-shrink-0">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 sticky top-28">
            <div className="flex items-center mb-6">
              <Filter size={20} className="text-brand-600 mr-2" />
              <h2 className="text-lg font-bold text-gray-900">Filters</h2>
            </div>
            <FilterSidebar />
          </div>
        </aside>

        {/* Mobile Filter Drawer */}
        {isMobileFiltersOpen && (
          <div className="fixed inset-0 z-50 flex md:hidden">
            <div className="fixed inset-0 bg-black/50" onClick={() => setIsMobileFiltersOpen(false)} />
            <div className="relative w-4/5 max-w-xs h-full bg-white shadow-xl flex flex-col">
              <div className="flex items-center justify-between p-4 border-b border-gray-100">
                <div className="flex items-center">
                  <Filter size={20} className="text-brand-600 mr-2" />
                  <h2 className="text-lg font-bold text-gray-900">Filters</h2>
                </div>
                <button onClick={() => setIsMobileFiltersOpen(false)} className="p-2 text-gray-400 hover:text-gray-900">
                  <X size={20} />
                </button>
              </div>
              <div className="p-4 overflow-y-auto flex-grow">
                <FilterSidebar />
              </div>
            </div>
          </div>
        )}

        {/* Product Grid */}
        <div className="flex-grow">
          {error && (
            <div className="bg-red-50 text-red-600 p-4 rounded-xl mb-6 flex items-center">
              <span className="font-medium">Error:</span>&nbsp;{error}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {loading ? (
              Array.from({ length: 8 }).map((_, i) => <ProductSkeleton key={i} />)
            ) : products.length > 0 ? (
              products.map((product) => <ProductCard key={product._id} product={product} />)
            ) : (
              <div className="col-span-full flex flex-col items-center justify-center py-20 text-center">
                <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                  <Search size={40} className="text-gray-400" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">No products found</h3>
                <p className="text-gray-500 max-w-sm mb-6">
                  We couldn't find any products matching your current filters. Try adjusting your search or resetting the filters.
                </p>
                <button
                  onClick={handleReset}
                  className="px-6 py-2.5 bg-brand-600 text-white rounded-full font-medium hover:bg-brand-700 transition-colors shadow-sm"
                >
                  Clear All Filters
                </button>
              </div>
            )}
          </div>

          {/* Pagination */}
          {!loading && products.length > 0 && (
            <Pagination
              page={currentPage}
              totalPages={totalPages}
              onPageChange={(p) => updateParams({ page: p.toString() })}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default Shop;
