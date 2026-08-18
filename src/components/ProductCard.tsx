import React, { useState } from 'react';
import { Heart, Star, Sparkles, Plus, Eye, Check } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onSelectProduct: (product: Product) => void;
  onQuickAdd: (product: Product, size: string, color: string) => void;
  onToggleWishlist: (product: Product) => void;
  isWishlisted: boolean;
  onOpenSizeAdvisor: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onSelectProduct,
  onQuickAdd,
  onToggleWishlist,
  isWishlisted,
  onOpenSizeAdvisor
}) => {
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [selectedQuickSize, setSelectedQuickSize] = useState<string | null>(null);
  const [isAddedAnimation, setIsAddedAnimation] = useState(false);

  const activeColor = product.availableColors[selectedColorIdx] || product.availableColors[0];
  const primaryImage = product.images[0];
  const secondaryImage = product.images[1] || product.images[0];

  const handleQuickAddClick = (e: React.MouseEvent, size: string) => {
    e.stopPropagation();
    setSelectedQuickSize(size);
    onQuickAdd(product, size, activeColor.name);
    setIsAddedAnimation(true);
    setTimeout(() => setIsAddedAnimation(false), 1500);
  };

  return (
    <div
      id={`product-card-${product.id}`}
      className="group relative flex flex-col bg-white border border-[#EFECE6] rounded-none overflow-hidden hover:shadow-xl transition-all duration-300"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Media Container */}
      <div
        className="relative aspect-[3/4] w-full bg-stone-100 overflow-hidden cursor-pointer"
        onClick={() => onSelectProduct(product)}
      >
        <img
          src={isHovered ? secondaryImage : primaryImage}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* Badges Overlay */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10 pointer-events-none">
          {product.discountPercentage && product.discountPercentage > 0 ? (
            <span className="px-2 py-0.5 bg-rose-900 text-white text-[10px] uppercase font-bold tracking-wider">
              -{product.discountPercentage}%
            </span>
          ) : null}

          {product.isNewArrival && (
            <span className="px-2 py-0.5 bg-[#121214] text-white text-[10px] uppercase font-medium tracking-wider">
              New In
            </span>
          )}

          {product.isTrending && (
            <span className="px-2 py-0.5 bg-amber-800 text-white text-[10px] uppercase font-medium tracking-wider">
              Trending
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          id={`wishlist-toggle-${product.id}`}
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product);
          }}
          className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-all z-20 ${
            isWishlisted
              ? 'bg-rose-50 text-rose-600 shadow-md'
              : 'bg-white/80 text-stone-700 hover:bg-white hover:text-black'
          }`}
          aria-label="Toggle Wishlist"
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>

        {/* AI Fit Quick Advisor Button */}
        <button
          id={`ai-fit-trigger-${product.id}`}
          onClick={(e) => {
            e.stopPropagation();
            onOpenSizeAdvisor(product);
          }}
          className="absolute bottom-3 left-3 px-2.5 py-1 bg-black/75 hover:bg-black text-amber-200 text-[10px] uppercase tracking-wider font-mono rounded-full backdrop-blur-md flex items-center space-x-1.5 opacity-0 group-hover:opacity-100 transition-opacity z-20"
        >
          <Sparkles className="w-3 h-3 text-amber-400" />
          <span>AI Fit Guide</span>
        </button>

        {/* Quick View Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onSelectProduct(product);
          }}
          className="absolute bottom-3 right-3 p-2 bg-white/90 hover:bg-white text-stone-900 rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity z-20"
          title="Quick View"
        >
          <Eye className="w-4 h-4" />
        </button>

        {/* Hover Quick Size Selection Overlay */}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent p-3 pt-8 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-10 flex flex-col items-center">
          <span className="text-[10px] uppercase tracking-widest text-stone-300 font-medium mb-1.5">
            Quick Add Size:
          </span>
          <div className="flex flex-wrap justify-center gap-1.5">
            {product.availableSizes.map((size) => {
              const variant = product.variants.find(v => v.size === size && v.colorName === activeColor.name);
              const isOutOfStock = variant ? variant.stockQuantity <= 0 : false;

              return (
                <button
                  key={size}
                  disabled={isOutOfStock}
                  onClick={(e) => handleQuickAddClick(e, size)}
                  className={`px-2 py-1 text-[11px] font-mono transition-all ${
                    isOutOfStock
                      ? 'bg-stone-800 text-stone-500 line-through cursor-not-allowed'
                      : isAddedAnimation && selectedQuickSize === size
                      ? 'bg-emerald-600 text-white font-bold'
                      : 'bg-white/20 hover:bg-white hover:text-black text-white'
                  }`}
                >
                  {isAddedAnimation && selectedQuickSize === size ? (
                    <Check className="w-3 h-3 inline" />
                  ) : (
                    size
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Information Container */}
      <div className="p-4 flex flex-col flex-1 justify-between space-y-2.5">
        <div>
          {/* Brand & Subcategory */}
          <div className="flex items-center justify-between text-[11px] text-stone-500 uppercase tracking-widest font-mono">
            <span>{product.brand}</span>
            <span className="text-stone-400 font-sans normal-case">{product.subcategory}</span>
          </div>

          {/* Product Title */}
          <h3
            onClick={() => onSelectProduct(product)}
            className="font-serif text-sm sm:text-base font-normal text-[#121214] hover:text-stone-600 transition-colors line-clamp-1 mt-1 cursor-pointer"
          >
            {product.name}
          </h3>

          {/* Rating */}
          <div className="flex items-center space-x-1.5 mt-1">
            <div className="flex text-amber-500">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-3 h-3 ${i < Math.floor(product.rating) ? 'fill-current' : 'text-stone-300'}`}
                />
              ))}
            </div>
            <span className="text-[11px] text-stone-500">({product.reviewCount})</span>
          </div>
        </div>

        {/* Color Swatches & Price */}
        <div className="pt-2 border-t border-stone-100 flex items-center justify-between">
          
          {/* Color Swatch Dots */}
          <div className="flex items-center space-x-1.5">
            {product.availableColors.map((color, idx) => (
              <button
                key={color.name}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedColorIdx(idx);
                }}
                className={`w-3.5 h-3.5 rounded-full border transition-all ${
                  selectedColorIdx === idx
                    ? 'ring-1 ring-offset-1 ring-black scale-110'
                    : 'border-stone-300 hover:scale-105'
                }`}
                style={{ backgroundColor: color.hex }}
                title={color.name}
              />
            ))}
          </div>

          {/* Price */}
          <div className="text-right">
            {product.originalPrice && product.originalPrice > product.basePrice ? (
              <div className="flex items-baseline space-x-1.5">
                <span className="text-xs text-stone-400 line-through font-mono">
                  ${product.originalPrice}
                </span>
                <span className="text-sm font-semibold text-[#121214] font-mono">
                  ${product.basePrice}
                </span>
              </div>
            ) : (
              <span className="text-sm font-medium text-[#121214] font-mono">
                ${product.basePrice}
              </span>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};
