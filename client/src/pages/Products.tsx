import { ChevronDown, ShoppingBag, Star } from "lucide-react";
import { useState, useMemo } from "react";
import {
  products,
  filterProducts,
  sortProducts,
  getPriceRange,
  CATEGORY_OPTIONS,
  FilterState,
  DEFAULT_FILTER_STATE,
  SortOption,
} from "@/lib/products";

export default function Products() {
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTER_STATE);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const priceRange = getPriceRange(products);

  // Apply filters and sorting
  const filteredAndSorted = useMemo(() => {
    const filtered = filterProducts(products, filters);
    return sortProducts(filtered, filters.sortBy);
  }, [filters]);

  // Handle category filter toggle
  const handleCategoryToggle = (category: string) => {
    setFilters((prev) => ({
      ...prev,
      categories: prev.categories.includes(category)
        ? prev.categories.filter((c) => c !== category)
        : [...prev.categories, category],
    }));
  };

  // Handle price range change
  const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>, index: 0 | 1) => {
    const newPrice = parseInt(e.target.value);
    const newRange: [number, number] = [...filters.priceRange];
    newRange[index] = newPrice;

    // Ensure min doesn't exceed max
    if (index === 0 && newPrice <= newRange[1]) {
      setFilters((prev) => ({
        ...prev,
        priceRange: newRange,
      }));
    } else if (index === 1 && newPrice >= newRange[0]) {
      setFilters((prev) => ({
        ...prev,
        priceRange: newRange,
      }));
    }
  };

  // Handle sort change
  const handleSortChange = (sortBy: SortOption) => {
    setFilters((prev) => ({
      ...prev,
      sortBy,
    }));
  };

  // Reset filters
  const handleResetFilters = () => {
    setFilters(DEFAULT_FILTER_STATE);
  };

  const hasActiveFilters =
    filters.categories.length > 0 ||
    filters.priceRange[0] !== DEFAULT_FILTER_STATE.priceRange[0] ||
    filters.priceRange[1] !== DEFAULT_FILTER_STATE.priceRange[1];

  return (
    <div className="min-h-screen bg-white pt-24">
      <div className="container">
        {/* Header */}
        <div className="mb-12 flex items-center justify-between">
          <div>
            <a href="/" className="text-sm text-gray-400 hover:text-black transition-colors mb-2 inline-block">&larr; กลับหน้าแรก</a>
            <h1 className="heading-lg mb-2">สินค้าทั้งหมด</h1>
            <p className="text-subtext max-w-2xl">
              ของแต่งห้องสไตล์มินิมอล ขาว-ดำ คัดมาแล้วทุกชิ้น
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar - Desktop */}
          <div className="hidden lg:block">
            <div className="sticky top-24 space-y-8">
              {/* Filter Header */}
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-lg">Filters</h3>
                {hasActiveFilters && (
                  <button
                    onClick={handleResetFilters}
                    className="text-sm text-gray-600 hover:text-black transition-colors"
                  >
                    Reset
                  </button>
                )}
              </div>

              {/* Category Filter */}
              <div className="border-b border-gray-200 pb-6">
                <h4 className="font-semibold mb-4">Category</h4>
                <div className="space-y-3">
                  {CATEGORY_OPTIONS.map((option) => (
                    <label key={option.value} className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={filters.categories.includes(option.value)}
                        onChange={() => handleCategoryToggle(option.value)}
                        className="w-4 h-4 rounded border-gray-300"
                      />
                      <span className="text-body-sm">{option.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Filter */}
              <div className="border-b border-gray-200 pb-6">
                <h4 className="font-semibold mb-4">Price Range</h4>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm text-gray-600 mb-2 block">Min: ฿{filters.priceRange[0]}</label>
                    <input
                      type="range"
                      min={priceRange[0]}
                      max={priceRange[1]}
                      value={filters.priceRange[0]}
                      onChange={(e) => handlePriceChange(e, 0)}
                      className="w-full"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-gray-600 mb-2 block">Max: ฿{filters.priceRange[1]}</label>
                    <input
                      type="range"
                      min={priceRange[0]}
                      max={priceRange[1]}
                      value={filters.priceRange[1]}
                      onChange={(e) => handlePriceChange(e, 1)}
                      className="w-full"
                    />
                  </div>
                </div>
              </div>

              {/* Sort Options */}
              <div>
                <h4 className="font-semibold mb-4">Sort By</h4>
                <div className="space-y-2">
                  {[
                    { value: 'popular' as SortOption, label: 'Most Popular' },
                    { value: 'newest' as SortOption, label: 'Newest' },
                    { value: 'rating' as SortOption, label: 'Highest Rated' },
                    { value: 'price-low' as SortOption, label: 'Price: Low to High' },
                    { value: 'price-high' as SortOption, label: 'Price: High to Low' },
                  ].map((option) => (
                    <button
                      key={option.value}
                      onClick={() => handleSortChange(option.value)}
                      className={`block w-full text-left px-3 py-2 rounded transition-colors ${
                        filters.sortBy === option.value
                          ? 'bg-black text-white'
                          : 'text-body-sm hover:bg-gray-100'
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Mobile Filter Button */}
            <div className="lg:hidden mb-6">
              <button
                onClick={() => setShowMobileFilters(!showMobileFilters)}
                className="w-full btn-secondary flex items-center justify-center gap-2"
              >
                Filters <ChevronDown className="w-4 h-4" />
              </button>

              {/* Mobile Filters */}
              {showMobileFilters && (
                <div className="mt-4 p-6 bg-gray-50 rounded-lg space-y-6">
                  {/* Category Filter */}
                  <div>
                    <h4 className="font-semibold mb-3">Category</h4>
                    <div className="space-y-2">
                      {CATEGORY_OPTIONS.map((option) => (
                        <label key={option.value} className="flex items-center gap-3 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={filters.categories.includes(option.value)}
                            onChange={() => handleCategoryToggle(option.value)}
                            className="w-4 h-4 rounded border-gray-300"
                          />
                          <span className="text-body-sm">{option.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Price Filter */}
                  <div>
                    <h4 className="font-semibold mb-3">Price Range</h4>
                    <div className="space-y-3">
                      <div>
                        <label className="text-sm text-gray-600 mb-2 block">
                          Min: ฿{filters.priceRange[0]}
                        </label>
                        <input
                          type="range"
                          min={priceRange[0]}
                          max={priceRange[1]}
                          value={filters.priceRange[0]}
                          onChange={(e) => handlePriceChange(e, 0)}
                          className="w-full"
                        />
                      </div>
                      <div>
                        <label className="text-sm text-gray-600 mb-2 block">
                          Max: ฿{filters.priceRange[1]}
                        </label>
                        <input
                          type="range"
                          min={priceRange[0]}
                          max={priceRange[1]}
                          value={filters.priceRange[1]}
                          onChange={(e) => handlePriceChange(e, 1)}
                          className="w-full"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Sort */}
                  <div>
                    <h4 className="font-semibold mb-3">Sort By</h4>
                    <select
                      value={filters.sortBy}
                      onChange={(e) => handleSortChange(e.target.value as SortOption)}
                      className="w-full px-3 py-2 border border-gray-300 rounded"
                    >
                      <option value="popular">Most Popular</option>
                      <option value="newest">Newest</option>
                      <option value="rating">Highest Rated</option>
                      <option value="price-low">Price: Low to High</option>
                      <option value="price-high">Price: High to Low</option>
                    </select>
                  </div>

                  {hasActiveFilters && (
                    <button
                      onClick={handleResetFilters}
                      className="w-full btn-secondary text-sm"
                    >
                      Reset Filters
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* Results Info */}
            <div className="mb-6 flex items-center justify-between">
              <p className="text-subtext">
                Showing {filteredAndSorted.length} of {products.length} products
              </p>
            </div>

            {/* Product Grid */}
            {filteredAndSorted.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredAndSorted.map((product) => (
                  <div
                    key={product.id}
                    className="group cursor-pointer animate-fade-in"
                  >
                    <div className="bg-white rounded-lg overflow-hidden soft-shadow hover:soft-shadow-hover transition-all duration-300 transform hover:-translate-y-2">
                      {/* Product Image */}
                      <div className="relative aspect-square bg-gray-200 overflow-hidden">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        {product.isNew && (
                          <div className="absolute top-4 right-4 bg-black text-white px-3 py-1 rounded-full text-xs font-semibold">
                            NEW
                          </div>
                        )}
                        {product.isFeatured && (
                          <div className="absolute top-4 left-4 bg-black text-white px-3 py-1 rounded-full text-xs font-semibold">
                            FEATURED
                          </div>
                        )}
                      </div>

                      {/* Product Info */}
                      <div className="p-5">
                        <h3 className="text-base font-semibold mb-1 line-clamp-1">
                          {product.name}
                        </h3>
                        <p className="text-xs text-gray-500 mb-3 line-clamp-1">
                          {product.nameTh}
                        </p>

                        {/* Rating */}
                        <div className="flex items-center gap-2 mb-3">
                          <div className="flex gap-0.5">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`w-3.5 h-3.5 ${
                                  i < Math.floor(product.rating)
                                    ? 'fill-black text-black'
                                    : 'text-gray-300'
                                }`}
                              />
                            ))}
                          </div>
                          <span className="text-xs text-gray-500">
                            ({product.reviews})
                          </span>
                        </div>

                        {/* Price and Button */}
                        <div className="flex items-center justify-between mb-3">
                          <div>
                            <span className="font-bold text-lg">{product.price}.-</span>
                            {product.originalPrice && (
                              <span className="text-xs text-gray-400 line-through ml-2">{product.originalPrice}.-</span>
                            )}
                          </div>
                        </div>
                        <button className="w-full bg-black text-white text-xs font-semibold py-2.5 rounded-lg transition-all duration-300 hover:bg-gray-800 active:scale-95 flex items-center justify-center gap-1.5">
                          <ShoppingBag className="w-3.5 h-3.5" />
                          สั่งซื้อ
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-subtext mb-4">No products found matching your filters.</p>
                <button
                  onClick={handleResetFilters}
                  className="btn-secondary"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
