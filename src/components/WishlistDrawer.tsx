import React from 'react';
import { X, Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { WishlistItem, Product } from '../types';

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  wishlist: WishlistItem[];
  onRemoveFromWishlist: (productId: string) => void;
  onMoveToCart: (product: WishlistItem, size: string) => void;
  onOpenProductById: (productId: string) => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  isOpen,
  onClose,
  wishlist,
  onRemoveFromWishlist,
  onMoveToCart,
  onOpenProductById
}) => {
  if (!isOpen) return null;

  return (
    <div id="wishlist-drawer-backdrop" className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#FAF9F6] border-l border-[#E8E4DC] shadow-2xl flex flex-col justify-between text-[#121214]">
          
          {/* Header */}
          <div className="p-6 border-b border-stone-200 bg-white flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Heart className="w-5 h-5 text-rose-600 fill-current" />
              <span className="font-serif text-lg font-medium">Saved Wishlist</span>
              <span className="text-xs font-mono bg-stone-100 text-stone-700 px-2 py-0.5 rounded-full">
                {wishlist.length}
              </span>
            </div>
            <button
              onClick={onClose}
              className="p-1 text-stone-500 hover:text-black transition-colors"
              aria-label="Close Wishlist"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {wishlist.length === 0 ? (
              <div className="text-center py-16 space-y-3">
                <Heart className="w-12 h-12 text-stone-300 mx-auto stroke-1" />
                <p className="font-serif text-lg text-stone-700">Your wishlist is currently empty.</p>
                <p className="text-xs text-stone-500">Save your favorite haute couture designs for later.</p>
              </div>
            ) : (
              wishlist.map((item) => (
                <div
                  key={item.productId}
                  className="flex space-x-4 p-3 bg-white border border-stone-200"
                >
                  <img
                    src={item.image}
                    alt={item.productName}
                    onClick={() => {
                      onOpenProductById(item.productId);
                      onClose();
                    }}
                    className="w-20 h-24 object-cover bg-stone-100 flex-shrink-0 cursor-pointer"
                  />

                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="text-[10px] uppercase font-mono tracking-widest text-stone-500">
                            {item.brand}
                          </span>
                          <h4
                            onClick={() => {
                              onOpenProductById(item.productId);
                              onClose();
                            }}
                            className="text-xs font-serif font-medium line-clamp-1 text-[#121214] cursor-pointer hover:underline"
                          >
                            {item.productName}
                          </h4>
                        </div>
                        <button
                          onClick={() => onRemoveFromWishlist(item.productId)}
                          className="text-stone-400 hover:text-rose-600 p-1"
                          title="Remove"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="mt-1">
                        <span className="font-mono text-xs font-semibold text-[#121214]">
                          ${item.price}
                        </span>
                      </div>
                    </div>

                    <div className="mt-2 pt-2 border-t border-stone-100 flex items-center space-x-2">
                      <button
                        onClick={() => {
                          onMoveToCart(item, item.availableSizes[0] || 'S');
                          onRemoveFromWishlist(item.productId);
                        }}
                        className="flex-1 py-1.5 bg-[#121214] text-white hover:bg-black text-[11px] uppercase font-mono tracking-wider flex items-center justify-center space-x-1"
                      >
                        <ShoppingBag className="w-3 h-3" />
                        <span>Move to Bag</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="p-4 bg-stone-100 border-t border-stone-200 text-center text-[11px] text-stone-500 font-mono">
            Items saved in wishlist remain synchronized across your authenticated devices.
          </div>

        </div>
      </div>
    </div>
  );
};
