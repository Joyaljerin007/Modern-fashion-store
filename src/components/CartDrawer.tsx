import React, { useState } from 'react';
import { X, Trash2, ArrowRight, ShoppingBag, ShieldCheck, Tag, Check } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (itemId: string, qty: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClearCart: () => void;
  onOpenCheckout: (discountCode: string) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onOpenCheckout
}) => {
  const [promoCodeInput, setPromoCodeInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoError, setPromoError] = useState<string | null>(null);

  if (!isOpen) return null;

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const freeShippingThreshold = 150;
  const amountToFreeShipping = Math.max(0, freeShippingThreshold - subtotal);
  const progressPercentage = Math.min(100, (subtotal / freeShippingThreshold) * 100);

  const discountAmount = appliedPromo === 'SPRING20' ? subtotal * 0.2 : (appliedPromo === 'AURA10' ? subtotal * 0.1 : 0);
  const shippingCost = subtotal >= freeShippingThreshold || appliedPromo === 'FREESHIP' ? 0 : 15;
  const estimatedTax = (subtotal - discountAmount) * 0.08;
  const total = subtotal - discountAmount + shippingCost + estimatedTax;

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const code = promoCodeInput.trim().toUpperCase();
    if (code === 'SPRING20' || code === 'AURA10' || code === 'FREESHIP') {
      setAppliedPromo(code);
      setPromoError(null);
    } else {
      setPromoError('Invalid promotion code. Try SPRING20 or AURA10.');
    }
  };

  return (
    <div id="cart-drawer-backdrop" className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#FAF9F6] border-l border-[#E8E4DC] shadow-2xl flex flex-col justify-between text-[#121214]">
          
          {/* Header */}
          <div className="p-6 border-b border-stone-200 bg-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <ShoppingBag className="w-5 h-5 text-stone-900" />
                <span className="font-serif text-lg font-medium">Your Shopping Bag</span>
                <span className="text-xs font-mono bg-stone-100 text-stone-700 px-2 py-0.5 rounded-full">
                  {cart.reduce((a, b) => a + b.quantity, 0)}
                </span>
              </div>
              <button
                id="close-cart-drawer-btn"
                onClick={onClose}
                className="p-1 text-stone-500 hover:text-black transition-colors"
                aria-label="Close Bag"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Free Shipping Progress Meter */}
            <div className="mt-4 pt-3 border-t border-stone-100">
              <div className="flex justify-between text-[11px] font-mono mb-1.5">
                {amountToFreeShipping === 0 ? (
                  <span className="text-emerald-700 font-semibold">
                    ✓ You have qualified for Complimentary Global Express Delivery!
                  </span>
                ) : (
                  <span className="text-stone-600">
                    Add <strong className="text-black">${amountToFreeShipping.toFixed(0)}</strong> more for Complimentary Express Shipping
                  </span>
                )}
              </div>
              <div className="w-full bg-stone-200 h-1.5 rounded-full overflow-hidden">
                <div
                  className="bg-[#121214] h-full transition-all duration-500"
                  style={{ width: `${progressPercentage}%` }}
                />
              </div>
            </div>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {cart.length === 0 ? (
              <div className="text-center py-16 space-y-3">
                <ShoppingBag className="w-12 h-12 text-stone-300 mx-auto stroke-1" />
                <p className="font-serif text-lg text-stone-700">Your bag is currently empty.</p>
                <p className="text-xs text-stone-500">Explore the atelier collection to curate your look.</p>
                <button
                  onClick={onClose}
                  className="mt-4 px-6 py-2.5 bg-[#121214] text-white text-xs uppercase tracking-widest font-semibold"
                >
                  Continue Browsing
                </button>
              </div>
            ) : (
              cart.map((item) => (
                <div
                  key={item.id}
                  className="flex space-x-4 p-3 bg-white border border-stone-200"
                >
                  <img
                    src={item.image}
                    alt={item.productName}
                    className="w-20 h-24 object-cover bg-stone-100 flex-shrink-0"
                  />

                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="text-[10px] uppercase font-mono tracking-widest text-stone-500">
                            {item.brand}
                          </span>
                          <h4 className="text-xs font-serif font-medium line-clamp-1 text-[#121214]">
                            {item.productName}
                          </h4>
                        </div>
                        <button
                          onClick={() => onRemoveItem(item.id)}
                          className="text-stone-400 hover:text-rose-600 transition-colors p-1"
                          title="Remove item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {/* Variant Badges */}
                      <div className="flex items-center space-x-2 mt-1 text-[11px] font-mono text-stone-600">
                        <span className="flex items-center space-x-1">
                          <span
                            className="w-2.5 h-2.5 rounded-full border border-stone-300 inline-block"
                            style={{ backgroundColor: item.selectedColorHex }}
                          />
                          <span>{item.selectedColor}</span>
                        </span>
                        <span>&bull;</span>
                        <span>Size: <strong>{item.selectedSize}</strong></span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between mt-2 pt-2 border-t border-stone-100">
                      {/* Quantity Selector */}
                      <div className="flex items-center border border-stone-300">
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                          className="px-2 py-0.5 text-xs text-stone-600 hover:text-black font-mono"
                        >
                          -
                        </button>
                        <span className="px-2 py-0.5 text-xs font-mono font-medium">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                          className="px-2 py-0.5 text-xs text-stone-600 hover:text-black font-mono"
                        >
                          +
                        </button>
                      </div>

                      <span className="font-mono text-xs font-semibold text-[#121214]">
                        ${item.price * item.quantity}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer: Promo Code & Checkout Summary */}
          {cart.length > 0 && (
            <div className="p-6 bg-white border-t border-stone-200 space-y-4">
              
              {/* Promo Code Form */}
              <form onSubmit={handleApplyPromo} className="flex space-x-2">
                <div className="relative flex-1">
                  <Tag className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    placeholder="Promo Code (SPRING20, AURA10)"
                    value={promoCodeInput}
                    onChange={(e) => setPromoCodeInput(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-300 pl-8 pr-3 py-1.5 text-xs font-mono uppercase outline-none focus:border-black"
                  />
                </div>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-stone-800 text-white text-xs uppercase tracking-wider font-medium hover:bg-black"
                >
                  Apply
                </button>
              </form>

              {appliedPromo && (
                <div className="text-xs text-emerald-700 flex items-center justify-between font-mono bg-emerald-50 px-2.5 py-1 border border-emerald-200">
                  <span>Promotion Applied: <strong>{appliedPromo}</strong></span>
                  <button onClick={() => setAppliedPromo(null)} className="text-stone-500 hover:text-black font-bold">✕</button>
                </div>
              )}

              {promoError && (
                <p className="text-[11px] text-rose-600 font-mono">{promoError}</p>
              )}

              {/* Order Calculations */}
              <div className="space-y-1.5 text-xs text-stone-600 font-mono">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="text-black font-medium">${subtotal.toFixed(2)}</span>
                </div>

                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-700">
                    <span>Voucher Discount</span>
                    <span>-${discountAmount.toFixed(2)}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span>Estimated Shipping</span>
                  <span>{shippingCost === 0 ? 'Complimentary' : `$${shippingCost.toFixed(2)}`}</span>
                </div>

                <div className="flex justify-between">
                  <span>Estimated Tax (8%)</span>
                  <span>${estimatedTax.toFixed(2)}</span>
                </div>

                <div className="flex justify-between text-sm font-semibold text-black pt-2 border-t border-stone-200">
                  <span>Total Amount</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>

              {/* Checkout Action */}
              <button
                id="drawer-proceed-checkout-btn"
                onClick={() => {
                  onClose();
                  onOpenCheckout(appliedPromo || '');
                }}
                className="w-full py-3.5 bg-[#121214] text-[#FAF9F6] hover:bg-black text-xs uppercase tracking-widest font-semibold flex items-center justify-center space-x-2 transition-all shadow-lg"
              >
                <span>Proceed to Secure Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center justify-center space-x-1.5 text-[10px] text-stone-400 font-mono">
                <ShieldCheck className="w-3.5 h-3.5 text-stone-500" />
                <span>256-Bit SSL Encrypted &bull; Spring Security Protected</span>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
