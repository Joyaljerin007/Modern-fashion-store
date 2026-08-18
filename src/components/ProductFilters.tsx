import React from 'react';
import { Filter, X, RotateCcw, Check } from 'lucide-react';
import { FilterState, CategoryType } from '../types';

interface ProductFiltersProps {
  filters: FilterState;
  onFilterChange: (newFilters: FilterState) => void;
  onResetFilters: () => void;
  isOpenMobile?: boolean;
  onCloseMobile?: () => void;
  totalResultsCount: number;
}

const AVAILABLE_BRANDS = ['AURA Atelier', 'Maison Noir', 'Celine Minimal', 'Nova Wool', 'Silk & Stone'];
const AVAILABLE_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '39', '40', '41', '42', '43', '44', 'One Size'];
const AVAILABLE_COLORS = [
  { name: 'Camel Tan', hex: '#C19A6B' },
  { name: 'Onyx Noir', hex: '#18181A' },
  { name: 'Champagne Luster', hex: '#E8DCC4' },
  { name: 'Emerald Forest', hex: '#1C3A27' },
  { name: 'Crisp Alabaster', hex: '#F9F8F6' },
  { name: 'Warm Charcoal', hex: '#3E3E42' },
  { name: 'Dark Mahogany', hex: '#4A2A20' },
  { name: '18K Gold', hex: '#D4AF37' }
];

export const ProductFilters: React.FC<ProductFiltersProps> = ({
  filters,
  onFilterChange,
  onResetFilters,
  isOpenMobile,
  onCloseMobile,
  totalResultsCount
}) => {
  const toggleBrand = (brand: string) => {
    const next = filters.brands.includes(brand)
      ? filters.brands.filter(b => b !== brand)
      : [...filters.brands, brand];
    onFilterChange({ ...filters, brands: next });
  };

  const toggleSize = (size: string) => {
    const next = filters.sizes.includes(size)
      ? filters.sizes.filter(s => s !== size)
      : [...filters.sizes, size];
    onFilterChange({ ...filters, sizes: next });
  };

  const toggleColor = (colorName: string) => {
    const next = filters.colors.includes(colorName)
      ? filters.colors.filter(c => c !== colorName)
      : [...filters.colors, colorName];
    onFilterChange({ ...filters, colors: next });
  };

  const activeFilterCount =
    (filters.category && filters.category !== 'all' ? 1 : 0) +
    filters.brands.length +
    filters.sizes.length +
    filters.colors.length +
    (filters.inStockOnly ? 1 : 0) +
    (filters.onSaleOnly ? 1 : 0) +
    (filters.priceRange[1] < 1000 ? 1 : 0);

  const filterContent = (
    <div className="space-y-6 text-[#121214]">
      {/* Header & Reset */}
      <div className="flex items-center justify-between pb-4 border-b border-stone-200">
        <div className="flex items-center space-x-2">
          <Filter className="w-4 h-4 text-stone-700" />
          <span className="text-xs uppercase tracking-widest font-semibold">Refine Selection</span>
          {activeFilterCount > 0 && (
            <span className="bg-[#121214] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-mono">
              {activeFilterCount}
            </span>
          )}
        </div>
        {activeFilterCount > 0 && (
          <button
            onClick={onResetFilters}
            className="text-[11px] uppercase tracking-wider text-amber-900 hover:text-black flex items-center space-x-1 font-medium transition-colors"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Clear All</span>
          </button>
        )}
      </div>

      {/* Sort Selector */}
      <div>
        <label className="block text-xs uppercase tracking-wider font-medium text-stone-600 mb-2 font-mono">
          Sort By
        </label>
        <select
          id="sort-by-select"
          value={filters.sortBy}
          onChange={(e) => onFilterChange({ ...filters, sortBy: e.target.value as any })}
          className="w-full bg-white border border-stone-300 rounded-none px-3 py-2 text-xs uppercase tracking-wider font-medium focus:border-black outline-none transition-colors"
        >
          <option value="popularity">Most Popular / Curated</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating">Highest Rated</option>
          <option value="newest">New Arrivals First</option>
        </select>
      </div>

      {/* Toggles (In Stock, On Sale) */}
      <div className="space-y-2.5 pt-2">
        <label className="flex items-center justify-between text-xs cursor-pointer select-none">
          <span className="font-medium text-stone-800">In Stock Only</span>
          <input
            id="filter-in-stock-checkbox"
            type="checkbox"
            checked={filters.inStockOnly}
            onChange={(e) => onFilterChange({ ...filters, inStockOnly: e.target.checked })}
            className="w-4 h-4 text-black rounded-none focus:ring-0 accent-black"
          />
        </label>

        <label className="flex items-center justify-between text-xs cursor-pointer select-none">
          <span className="font-medium text-stone-800">Sale & Archive Offers</span>
          <input
            id="filter-on-sale-checkbox"
            type="checkbox"
            checked={filters.onSaleOnly}
            onChange={(e) => onFilterChange({ ...filters, onSaleOnly: e.target.checked })}
            className="w-4 h-4 text-black rounded-none focus:ring-0 accent-black"
          />
        </label>
      </div>

      {/* Price Range Slider */}
      <div className="pt-4 border-t border-stone-200">
        <div className="flex items-center justify-between mb-2">
          <label className="text-xs uppercase tracking-wider font-medium text-stone-600 font-mono">
            Max Price: <span className="text-black font-bold">${filters.priceRange[1]}</span>
          </label>
        </div>
        <input
          id="price-range-slider"
          type="range"
          min="50"
          max="1000"
          step="25"
          value={filters.priceRange[1]}
          onChange={(e) => onFilterChange({ ...filters, priceRange: [filters.priceRange[0], Number(e.target.value)] })}
          className="w-full h-1.5 bg-stone-200 rounded-lg appearance-none cursor-pointer accent-black"
        />
        <div className="flex justify-between text-[10px] text-stone-400 font-mono mt-1">
          <span>$50</span>
          <span>$500</span>
          <span>$1000+</span>
        </div>
      </div>

      {/* Brands Filter */}
      <div className="pt-4 border-t border-stone-200">
        <label className="block text-xs uppercase tracking-wider font-medium text-stone-600 mb-2 font-mono">
          Atelier / Brand
        </label>
        <div className="space-y-1.5">
          {AVAILABLE_BRANDS.map((brand) => {
            const isChecked = filters.brands.includes(brand);
            return (
              <label
                key={brand}
                className="flex items-center space-x-2 text-xs text-stone-700 hover:text-black cursor-pointer select-none"
              >
                <div
                  onClick={() => toggleBrand(brand)}
                  className={`w-4 h-4 border flex items-center justify-center transition-colors ${
                    isChecked ? 'bg-[#121214] border-[#121214] text-white' : 'border-stone-300 bg-white'
                  }`}
                >
                  {isChecked && <Check className="w-3 h-3" />}
                </div>
                <span className={isChecked ? 'font-semibold text-black' : ''}>{brand}</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Sizes Filter */}
      <div className="pt-4 border-t border-stone-200">
        <label className="block text-xs uppercase tracking-wider font-medium text-stone-600 mb-2 font-mono">
          Size
        </label>
        <div className="flex flex-wrap gap-1.5">
          {AVAILABLE_SIZES.map((size) => {
            const isSelected = filters.sizes.includes(size);
            return (
              <button
                key={size}
                id={`filter-size-${size}`}
                onClick={() => toggleSize(size)}
                className={`px-2.5 py-1 text-xs font-mono transition-all border ${
                  isSelected
                    ? 'bg-[#121214] text-white border-[#121214]'
                    : 'bg-white text-stone-700 border-stone-200 hover:border-black'
                }`}
              >
                {size}
              </button>
            );
          })}
        </div>
      </div>

      {/* Colors Filter */}
      <div className="pt-4 border-t border-stone-200">
        <label className="block text-xs uppercase tracking-wider font-medium text-stone-600 mb-2 font-mono">
          Color Palette
        </label>
        <div className="flex flex-wrap gap-2">
          {AVAILABLE_COLORS.map((col) => {
            const isSelected = filters.colors.includes(col.name);
            return (
              <button
                key={col.name}
                id={`filter-color-${col.name.replace(/\s+/g, '-').toLowerCase()}`}
                onClick={() => toggleColor(col.name)}
                className={`w-6 h-6 rounded-full border flex items-center justify-center transition-all ${
                  isSelected ? 'ring-2 ring-offset-2 ring-black scale-110' : 'border-stone-300 hover:scale-105'
                }`}
                style={{ backgroundColor: col.hex }}
                title={col.name}
              >
                {isSelected && (
                  <Check className={`w-3 h-3 ${col.hex === '#F9F8F6' || col.hex === '#E8DCC4' ? 'text-black' : 'text-white'}`} />
                )}
              </button>
            );
          })}
        </div>
      </div>

    </div>
  );

  return (
    <>
      {/* Desktop Sidebar Filter View */}
      <aside className="hidden lg:block w-64 flex-shrink-0">
        <div className="sticky top-28 bg-[#FAF9F6] p-5 border border-[#EFECE6] rounded-none">
          {filterContent}
        </div>
      </aside>

      {/* Mobile Drawer Filter View */}
      {isOpenMobile && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={onCloseMobile} />
          <div className="relative ml-auto w-full max-w-xs bg-[#FAF9F6] h-full overflow-y-auto p-6 shadow-2xl flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-stone-300 mb-6">
                <span className="font-serif text-lg font-medium">Refine Catalog</span>
                <button onClick={onCloseMobile} className="p-1 hover:text-black">
                  <X className="w-5 h-5" />
                </button>
              </div>
              {filterContent}
            </div>

            <div className="pt-6 border-t border-stone-300 mt-6 sticky bottom-0 bg-[#FAF9F6]">
              <button
                onClick={onCloseMobile}
                className="w-full py-3 bg-[#121214] text-white text-xs uppercase tracking-widest font-semibold"
              >
                View {totalResultsCount} Creations
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
