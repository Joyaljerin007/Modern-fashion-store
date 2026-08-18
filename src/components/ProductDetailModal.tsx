import React, { useState } from 'react';
import { X, Heart, Star, Sparkles, Check, Shield, Truck, RotateCcw, ChevronDown, ChevronUp, User, ThumbsUp, Send } from 'lucide-react';
import { Product, ProductVariant, Review } from '../types';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, variantId: string, quantity: number, color: string, colorHex: string, size: string) => void;
  onToggleWishlist: (product: Product) => void;
  isWishlisted: boolean;
  onOpenSizeAdvisor: (product: Product) => void;
  onOpenTryOn: (product: Product) => void;
  reviews: Review[];
  onSubmitReview: (productId: string, rating: number, title: string, comment: string, fitRating: any, size: string, color: string) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onAddToCart,
  onToggleWishlist,
  isWishlisted,
  onOpenSizeAdvisor,
  onOpenTryOn,
  reviews,
  onSubmitReview
}) => {
  if (!product) return null;

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedColorName, setSelectedColorName] = useState(product.availableColors[0]?.name || '');
  const [selectedSize, setSelectedSize] = useState(product.availableSizes[0] || '');
  const [quantity, setQuantity] = useState(1);
  const [openAccordion, setOpenAccordion] = useState<'materials' | 'care' | 'model' | 'sizechart' | null>('materials');
  
  // Review form state
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [newRating, setNewRating] = useState(5);
  const [newTitle, setNewTitle] = useState('');
  const [newComment, setNewComment] = useState('');
  const [newFitRating, setNewFitRating] = useState<'Runs Small' | 'True to Size' | 'Runs Large'>('True to Size');

  const activeColor = product.availableColors.find(c => c.name === selectedColorName) || product.availableColors[0];
  
  // Find current selected variant
  const currentVariant = product.variants.find(
    v => v.colorName === selectedColorName && v.size === selectedSize
  ) || product.variants[0];

  const currentStock = currentVariant ? currentVariant.stockQuantity : 0;
  const isOutOfStock = currentStock <= 0;

  const handleAddToCart = () => {
    if (!currentVariant || isOutOfStock) return;
    onAddToCart(
      product,
      currentVariant.id,
      quantity,
      selectedColorName,
      activeColor.hex,
      selectedSize
    );
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newComment.trim()) return;
    onSubmitReview(
      product.id,
      newRating,
      newTitle,
      newComment,
      newFitRating,
      selectedSize,
      selectedColorName
    );
    setNewTitle('');
    setNewComment('');
    setShowReviewForm(false);
  };

  return (
    <div id="product-detail-modal-backdrop" className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 md:p-6 animate-fadeIn">
      <div className="relative bg-[#FAF9F6] w-full max-w-5xl max-h-[92vh] overflow-y-auto border border-[#E8E4DC] shadow-2xl rounded-none text-[#121214]">
        
        {/* Close Button */}
        <button
          id="close-pdp-modal-btn"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-white/80 hover:bg-white text-black rounded-full shadow-md z-30 transition-colors"
          aria-label="Close Modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-6 sm:p-10">
          
          {/* Left: Gallery & Images */}
          <div className="space-y-4">
            <div className="relative aspect-[3/4] w-full bg-stone-200 overflow-hidden border border-stone-200">
              <img
                src={product.images[activeImageIdx] || product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover object-center transition-all duration-500"
              />

              {product.discountPercentage && product.discountPercentage > 0 && (
                <div className="absolute top-4 left-4 px-2.5 py-1 bg-rose-900 text-white text-xs uppercase font-bold tracking-wider">
                  Save {product.discountPercentage}%
                </div>
              )}
            </div>

            {/* Thumbnail Strip */}
            {product.images.length > 1 && (
              <div className="flex space-x-3 overflow-x-auto pb-2">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIdx(idx)}
                    className={`relative w-20 aspect-[3/4] flex-shrink-0 border-2 overflow-hidden transition-all ${
                      activeImageIdx === idx ? 'border-black opacity-100 scale-105' : 'border-stone-300 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt={`${product.name} angle ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Product Details & Buying Actions */}
          <div className="flex flex-col justify-between space-y-6">
            
            <div>
              {/* Brand & Collection */}
              <div className="flex items-center justify-between text-xs uppercase tracking-widest text-stone-500 font-mono">
                <span>{product.brand}</span>
                {product.seasonalCollection && (
                  <span className="text-amber-800 font-semibold">{product.seasonalCollection}</span>
                )}
              </div>

              {/* Title */}
              <h1 className="font-serif text-2xl sm:text-3xl font-light text-[#121214] mt-2">
                {product.name}
              </h1>

              {/* Rating & Reviews Jump */}
              <div className="flex items-center space-x-3 mt-2">
                <div className="flex text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-current' : 'text-stone-300'}`}
                    />
                  ))}
                </div>
                <span className="text-xs text-stone-600 font-mono font-medium">
                  {product.rating} / 5.0 ({product.reviewCount} verified reviews)
                </span>
              </div>

              {/* Price */}
              <div className="mt-4 flex items-baseline space-x-3">
                <span className="font-serif text-2xl font-semibold text-[#121214] font-mono">
                  ${product.basePrice}
                </span>
                {product.originalPrice && product.originalPrice > product.basePrice && (
                  <span className="text-base text-stone-400 line-through font-mono">
                    ${product.originalPrice}
                  </span>
                )}
                <span className="text-xs text-stone-500 tracking-wider font-mono">Tax calculated at checkout</span>
              </div>

              {/* Description */}
              <p className="mt-4 text-xs sm:text-sm text-stone-600 leading-relaxed font-light">
                {product.description}
              </p>

              {/* Color Selection */}
              <div className="mt-6 pt-6 border-t border-stone-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs uppercase tracking-wider font-mono font-medium text-stone-700">
                    Color: <strong className="text-black font-sans">{selectedColorName}</strong>
                  </span>
                </div>
                <div className="flex space-x-3">
                  {product.availableColors.map((col) => (
                    <button
                      key={col.name}
                      onClick={() => setSelectedColorName(col.name)}
                      className={`flex items-center space-x-2 px-3 py-1.5 border text-xs transition-all ${
                        selectedColorName === col.name
                          ? 'border-black bg-white shadow-sm ring-1 ring-black'
                          : 'border-stone-200 bg-stone-50 hover:border-stone-400'
                      }`}
                    >
                      <span className="w-3.5 h-3.5 rounded-full border border-stone-300" style={{ backgroundColor: col.hex }} />
                      <span>{col.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Size Selection & AI Size Trigger */}
              <div className="mt-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs uppercase tracking-wider font-mono font-medium text-stone-700">
                    Select Size:
                  </span>
                  
                  {/* AI Fit Advisor Trigger */}
                  <button
                    id="pdp-ai-size-advisor-btn"
                    onClick={() => onOpenSizeAdvisor(product)}
                    className="text-xs text-amber-900 hover:text-black font-medium flex items-center space-x-1 underline decoration-amber-600 underline-offset-4 transition-colors"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                    <span>AI Size & Fit Calculator</span>
                  </button>
                </div>

                <div className="grid grid-cols-4 sm:grid-cols-5 gap-2">
                  {product.availableSizes.map((size) => {
                    const variant = product.variants.find(
                      v => v.size === size && v.colorName === selectedColorName
                    );
                    const stock = variant ? variant.stockQuantity : 0;
                    const isSelected = selectedSize === size;
                    const isSoldOut = stock <= 0;

                    return (
                      <button
                        key={size}
                        disabled={isSoldOut}
                        onClick={() => setSelectedSize(size)}
                        className={`py-2 text-xs font-mono uppercase tracking-wider transition-all border ${
                          isSoldOut
                            ? 'bg-stone-100 text-stone-400 border-stone-200 cursor-not-allowed line-through'
                            : isSelected
                            ? 'bg-[#121214] text-white border-[#121214] font-semibold'
                            : 'bg-white text-stone-800 border-stone-300 hover:border-black'
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>

                {/* Stock Urgency Indicator */}
                <div className="mt-2 text-xs font-mono">
                  {isOutOfStock ? (
                    <span className="text-rose-600 font-semibold">Out of Stock in this variant</span>
                  ) : currentStock <= 4 ? (
                    <span className="text-amber-700 font-medium">
                      ⚠️ Limited Atelier Stock: Only {currentStock} units remaining
                    </span>
                  ) : (
                    <span className="text-emerald-700 flex items-center space-x-1">
                      <Check className="w-3.5 h-3.5 inline" />
                      <span>In Stock & ready for complimentary express dispatch</span>
                    </span>
                  )}
                </div>
              </div>

              {/* Quantity Stepper & Add to Cart */}
              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <div className="flex items-center border border-stone-300 bg-white">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3.5 py-3 text-stone-600 hover:text-black font-mono text-sm"
                  >
                    -
                  </button>
                  <span className="px-4 py-3 text-xs font-mono font-semibold">{quantity}</span>
                  <button
                    onClick={() => setQuantity(Math.min(currentStock || 1, quantity + 1))}
                    disabled={quantity >= currentStock}
                    className="px-3.5 py-3 text-stone-600 hover:text-black font-mono text-sm disabled:opacity-30"
                  >
                    +
                  </button>
                </div>

                <button
                  id="pdp-add-to-bag-btn"
                  disabled={isOutOfStock}
                  onClick={handleAddToCart}
                  className="flex-1 py-3.5 px-6 bg-[#121214] text-[#FAF9F6] hover:bg-black text-xs uppercase tracking-widest font-semibold disabled:bg-stone-300 disabled:cursor-not-allowed transition-all shadow-lg"
                >
                  {isOutOfStock ? 'Sold Out in Selected Variant' : `Add To Bag • $${product.basePrice * quantity}`}
                </button>

                <button
                  id="pdp-wishlist-toggle-btn"
                  onClick={() => onToggleWishlist(product)}
                  className={`p-3.5 border transition-colors ${
                    isWishlisted
                      ? 'border-rose-300 bg-rose-50 text-rose-600'
                      : 'border-stone-300 bg-white text-stone-700 hover:border-black'
                  }`}
                  aria-label="Save to Wishlist"
                >
                  <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
                </button>
              </div>

              {/* Virtual Try-on Trigger */}
              <div className="mt-4">
                <button
                  id="pdp-virtual-tryon-btn"
                  onClick={() => onOpenTryOn(product)}
                  className="w-full py-2.5 border border-amber-800/40 bg-amber-50/50 hover:bg-amber-50 text-amber-900 text-xs uppercase tracking-widest font-semibold flex items-center justify-center space-x-2 transition-colors"
                >
                  <Sparkles className="w-4 h-4 text-amber-700" />
                  <span>Try on Digital Mannequin Studio</span>
                </button>
              </div>

              {/* Value Guarantees */}
              <div className="mt-6 grid grid-cols-3 gap-2 py-4 border-y border-stone-200 text-[11px] text-stone-600 text-center">
                <div className="flex flex-col items-center">
                  <Truck className="w-4 h-4 text-stone-700 mb-1" />
                  <span>Express Global Dispatch</span>
                </div>
                <div className="flex flex-col items-center">
                  <RotateCcw className="w-4 h-4 text-stone-700 mb-1" />
                  <span>30-Day Bespoke Returns</span>
                </div>
                <div className="flex flex-col items-center">
                  <Shield className="w-4 h-4 text-stone-700 mb-1" />
                  <span>100% Authenticity Guarantee</span>
                </div>
              </div>

            </div>

            {/* Accordion Tabs */}
            <div className="space-y-2 pt-2 border-t border-stone-200">
              
              {/* Materials */}
              <div className="border border-stone-200 bg-white">
                <button
                  onClick={() => setOpenAccordion(openAccordion === 'materials' ? null : 'materials')}
                  className="w-full px-4 py-3 text-left text-xs uppercase tracking-wider font-mono font-medium flex justify-between items-center"
                >
                  <span>Materials & Craftsmanship</span>
                  {openAccordion === 'materials' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
                {openAccordion === 'materials' && (
                  <div className="px-4 pb-4 text-xs text-stone-600 space-y-1.5 border-t border-stone-100 pt-2">
                    <ul className="list-disc list-inside space-y-1">
                      {product.materials.map((m, i) => (
                        <li key={i}>{m}</li>
                      ))}
                    </ul>
                    <p className="text-[11px] text-stone-500 pt-1">
                      Hand-inspected in Milan atelier hubs prior to sealing.
                    </p>
                  </div>
                )}
              </div>

              {/* Care Instructions */}
              <div className="border border-stone-200 bg-white">
                <button
                  onClick={() => setOpenAccordion(openAccordion === 'care' ? null : 'care')}
                  className="w-full px-4 py-3 text-left text-xs uppercase tracking-wider font-mono font-medium flex justify-between items-center"
                >
                  <span>Luxury Garment Care</span>
                  {openAccordion === 'care' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
                {openAccordion === 'care' && (
                  <div className="px-4 pb-4 text-xs text-stone-600 space-y-1 border-t border-stone-100 pt-2">
                    <ul className="list-disc list-inside space-y-1">
                      {product.careInstructions.map((c, i) => (
                        <li key={i}>{c}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Model Info */}
              {product.modelInfo && (
                <div className="border border-stone-200 bg-white">
                  <button
                    onClick={() => setOpenAccordion(openAccordion === 'model' ? null : 'model')}
                    className="w-full px-4 py-3 text-left text-xs uppercase tracking-wider font-mono font-medium flex justify-between items-center"
                  >
                    <span>Runway Model Specifications</span>
                    {openAccordion === 'model' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>
                  {openAccordion === 'model' && (
                    <div className="px-4 pb-4 text-xs text-stone-600 space-y-1 border-t border-stone-100 pt-2 font-mono">
                      <p>Model Height: <strong>{product.modelInfo.height}</strong></p>
                      <p>Wearing Size: <strong>{product.modelInfo.wearingSize}</strong></p>
                      <p>Fit Profile: <strong>{product.fitType}</strong></p>
                    </div>
                  )}
                </div>
              )}

            </div>

          </div>
        </div>

        {/* Bottom Section: Customer Reviews & Ratings */}
        <div id="reviews-section" className="border-t border-[#E8E4DC] bg-white p-6 sm:p-10 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-serif text-xl sm:text-2xl font-light">Client Reviews & Testimonials</h2>
              <p className="text-xs text-stone-500 mt-1 font-mono">
                Showing {reviews.length} verified atelier experiences
              </p>
            </div>

            <button
              id="write-review-toggle-btn"
              onClick={() => setShowReviewForm(!showReviewForm)}
              className="px-5 py-2.5 bg-stone-900 text-white text-xs uppercase tracking-wider font-medium hover:bg-black transition-colors"
            >
              {showReviewForm ? 'Cancel Review' : 'Write A Review'}
            </button>
          </div>

          {/* Review Submission Form */}
          {showReviewForm && (
            <form onSubmit={handleReviewSubmit} className="bg-stone-50 p-6 border border-stone-200 space-y-4 animate-fadeIn">
              <h3 className="text-xs uppercase tracking-wider font-bold font-mono">Write Your Experience</h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-stone-600 mb-1">Rating</label>
                  <div className="flex space-x-1 text-amber-500">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        type="button"
                        key={star}
                        onClick={() => setNewRating(star)}
                        className="p-1 focus:outline-none"
                      >
                        <Star className={`w-5 h-5 ${star <= newRating ? 'fill-current' : 'text-stone-300'}`} />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-stone-600 mb-1">Fit Accuracy</label>
                  <select
                    value={newFitRating}
                    onChange={(e) => setNewFitRating(e.target.value as any)}
                    className="w-full bg-white border border-stone-300 px-3 py-1.5 text-xs outline-none"
                  >
                    <option value="Runs Small">Runs Small</option>
                    <option value="True to Size">True to Size</option>
                    <option value="Runs Large">Runs Large</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs text-stone-600 mb-1">Review Headline</label>
                <input
                  type="text"
                  placeholder="e.g. Masterful cashmere drape and tailoring"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  required
                  className="w-full bg-white border border-stone-300 px-3 py-2 text-xs outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="block text-xs text-stone-600 mb-1">Detailed Commentary</label>
                <textarea
                  rows={3}
                  placeholder="Describe the fabric feel, shoulder cut, ease of movement..."
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  required
                  className="w-full bg-white border border-stone-300 px-3 py-2 text-xs outline-none focus:border-black"
                />
              </div>

              <button
                type="submit"
                className="px-6 py-2.5 bg-[#121214] text-white text-xs uppercase tracking-wider font-semibold flex items-center space-x-2"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Submit Verified Review</span>
              </button>
            </form>
          )}

          {/* Reviews List */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {reviews.map((rev) => (
              <div key={rev.id} className="p-5 bg-[#FAF9F6] border border-stone-200 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2.5">
                    {rev.userAvatar ? (
                      <img src={rev.userAvatar} alt={rev.userName} className="w-8 h-8 rounded-full object-cover" />
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-stone-300 flex items-center justify-center text-xs font-bold text-stone-700">
                        {rev.userName.charAt(0)}
                      </div>
                    )}
                    <div>
                      <p className="text-xs font-semibold text-stone-900">{rev.userName}</p>
                      {rev.verifiedPurchase && (
                        <span className="text-[10px] text-emerald-700 font-mono">✓ Verified Buyer</span>
                      )}
                    </div>
                  </div>

                  <div className="flex text-amber-500">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3.5 h-3.5 ${i < rev.rating ? 'fill-current' : 'text-stone-300'}`}
                      />
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-stone-900">{rev.title}</h4>
                  <p className="text-xs text-stone-600 mt-1 leading-relaxed">{rev.comment}</p>
                </div>

                <div className="flex items-center justify-between text-[10px] text-stone-400 font-mono pt-2 border-t border-stone-200">
                  <span>Fit: <strong className="text-stone-700">{rev.fitRating}</strong> ({rev.sizePurchased || selectedSize})</span>
                  <span>{new Date(rev.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </div>
  );
};
