import React, { useState } from 'react';
import { X, Check, ShieldCheck, CreditCard, Truck, ArrowRight, Lock, Sparkles, Mail } from 'lucide-react';
import { CartItem, UserAddress, Order } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  defaultAddress?: UserAddress;
  appliedDiscountCode?: string;
  onOrderSuccess: (order: Order) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  cart,
  defaultAddress,
  appliedDiscountCode,
  onOrderSuccess
}) => {
  if (!isOpen) return null;

  const [currentStep, setCurrentStep] = useState<1 | 2 | 3 | 4>(1);
  const [isProcessing, setIsProcessing] = useState(false);

  // Form states
  const [fullName, setFullName] = useState(defaultAddress?.fullName || 'Jane Doe');
  const [email, setEmail] = useState('jane.doe@aura.com');
  const [street, setStreet] = useState(defaultAddress?.street || '742 Evergreen Terrace');
  const [apartment, setApartment] = useState(defaultAddress?.apartment || 'Apt 4B');
  const [city, setCity] = useState(defaultAddress?.city || 'New York');
  const [state, setState] = useState(defaultAddress?.state || 'NY');
  const [postalCode, setPostalCode] = useState(defaultAddress?.postalCode || '10001');
  const [country, setCountry] = useState(defaultAddress?.country || 'United States');
  const [phone, setPhone] = useState(defaultAddress?.phone || '+1 (555) 234-5678');

  const [shippingMethod, setShippingMethod] = useState<'STANDARD' | 'EXPRESS' | 'CONCIERGE'>('STANDARD');
  const [paymentMethod, setPaymentMethod] = useState<'CREDIT_CARD' | 'APPLE_PAY' | 'PAYPAL' | 'KLARNA'>('CREDIT_CARD');

  // Card fields
  const [cardNumber, setCardNumber] = useState('4532 •••• •••• 8892');
  const [cardExpiry, setCardExpiry] = useState('08/29');
  const [cardCvc, setCardCvc] = useState('841');

  // Created Order Result
  const [createdOrder, setCreatedOrder] = useState<Order | null>(null);

  // Financial Calculations
  const subtotal = cart.reduce((acc, i) => acc + i.price * i.quantity, 0);
  const discountAmount = appliedDiscountCode === 'SPRING20' ? subtotal * 0.2 : (appliedDiscountCode === 'AURA10' ? subtotal * 0.1 : 0);
  const shippingCost = shippingMethod === 'EXPRESS' ? 25 : (shippingMethod === 'CONCIERGE' ? 45 : (subtotal >= 150 ? 0 : 15));
  const taxAmount = (subtotal - discountAmount) * 0.08;
  const totalAmount = subtotal - discountAmount + shippingCost + taxAmount;

  const handlePlaceOrder = async () => {
    setIsProcessing(true);

    const payload = {
      items: cart,
      shippingAddress: {
        id: 'addr-' + Date.now(),
        fullName,
        street,
        apartment,
        city,
        state,
        postalCode,
        country,
        phone
      },
      shippingMethod,
      paymentMethod,
      discountCode: appliedDiscountCode
    };

    try {
      const res = await fetch('/api/orders/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data: Order = await res.json();
      setCreatedOrder(data);
      setCurrentStep(4);
      onOrderSuccess(data);
    } catch (err) {
      console.error('Order submission error:', err);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div id="checkout-modal-backdrop" className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-fadeIn">
      <div className="relative bg-[#FAF9F6] w-full max-w-3xl border border-[#E8E4DC] shadow-2xl rounded-none text-[#121214] p-6 sm:p-10">
        
        {/* Close Button */}
        {currentStep !== 4 && (
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-stone-500 hover:text-black transition-colors"
            aria-label="Close Checkout"
          >
            <X className="w-5 h-5" />
          </button>
        )}

        {/* Progress Stepper (Steps 1-3) */}
        {currentStep < 4 && (
          <div className="mb-8 pb-4 border-b border-stone-200">
            <div className="flex items-center justify-between max-w-md mx-auto">
              {[
                { num: 1, label: 'Shipping' },
                { num: 2, label: 'Delivery' },
                { num: 3, label: 'Payment' }
              ].map((step) => (
                <div key={step.num} className="flex items-center space-x-2">
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-mono font-bold transition-all ${
                      currentStep === step.num
                        ? 'bg-[#121214] text-white ring-2 ring-offset-2 ring-black'
                        : currentStep > step.num
                        ? 'bg-emerald-600 text-white'
                        : 'bg-stone-200 text-stone-600'
                    }`}
                  >
                    {currentStep > step.num ? <Check className="w-4 h-4" /> : step.num}
                  </div>
                  <span className={`text-xs uppercase tracking-wider font-mono ${currentStep === step.num ? 'font-bold text-black' : 'text-stone-500'}`}>
                    {step.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* STEP 1: SHIPPING ADDRESS */}
        {currentStep === 1 && (
          <div className="space-y-5 animate-fadeIn">
            <h2 className="font-serif text-2xl font-light">Bespoke Shipping Destination</h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono uppercase text-stone-600 mb-1">Full Recipient Name</label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full bg-white border border-stone-300 px-3 py-2 text-xs outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-stone-600 mb-1">Notification Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white border border-stone-300 px-3 py-2 text-xs outline-none focus:border-black"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-mono uppercase text-stone-600 mb-1">Street Address</label>
                <input
                  type="text"
                  value={street}
                  onChange={(e) => setStreet(e.target.value)}
                  className="w-full bg-white border border-stone-300 px-3 py-2 text-xs outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-stone-600 mb-1">Suite / Apartment</label>
                <input
                  type="text"
                  value={apartment}
                  onChange={(e) => setApartment(e.target.value)}
                  className="w-full bg-white border border-stone-300 px-3 py-2 text-xs outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-stone-600 mb-1">City</label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full bg-white border border-stone-300 px-3 py-2 text-xs outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-stone-600 mb-1">State / Province</label>
                <input
                  type="text"
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  className="w-full bg-white border border-stone-300 px-3 py-2 text-xs outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-stone-600 mb-1">Postal Code</label>
                <input
                  type="text"
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  className="w-full bg-white border border-stone-300 px-3 py-2 text-xs outline-none focus:border-black"
                />
              </div>
            </div>

            <div className="pt-4 flex justify-between items-center">
              <button
                onClick={onClose}
                className="text-xs uppercase font-mono text-stone-500 hover:text-black"
              >
                &larr; Return to Bag
              </button>
              <button
                onClick={() => setCurrentStep(2)}
                className="px-6 py-3 bg-[#121214] text-white text-xs uppercase tracking-widest font-semibold flex items-center space-x-2"
              >
                <span>Continue to Delivery</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: DELIVERY METHOD */}
        {currentStep === 2 && (
          <div className="space-y-5 animate-fadeIn">
            <h2 className="font-serif text-2xl font-light">Select Logistics & Dispatch</h2>

            <div className="space-y-3">
              {[
                {
                  id: 'STANDARD',
                  title: 'Complimentary Atelier Standard',
                  timeline: '3-4 Business Days via DHL Express',
                  cost: subtotal >= 150 ? 0 : 15,
                  badge: subtotal >= 150 ? 'Complimentary' : '$15.00'
                },
                {
                  id: 'EXPRESS',
                  title: 'DHL Luxury Express Air',
                  timeline: '1-2 Business Days Priority Dispatch',
                  cost: 25,
                  badge: '$25.00'
                },
                {
                  id: 'CONCIERGE',
                  title: 'White-Glove VIP Courier Service',
                  timeline: 'Same-day scheduled handover with garment rack',
                  cost: 45,
                  badge: '$45.00'
                }
              ].map((opt) => (
                <label
                  key={opt.id}
                  onClick={() => setShippingMethod(opt.id as any)}
                  className={`p-4 border flex items-center justify-between cursor-pointer transition-all ${
                    shippingMethod === opt.id
                      ? 'border-black bg-white shadow-sm ring-1 ring-black'
                      : 'border-stone-200 bg-stone-50 hover:border-stone-400'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <Truck className="w-5 h-5 text-stone-700" />
                    <div>
                      <h4 className="text-xs font-serif font-medium text-stone-900">{opt.title}</h4>
                      <p className="text-[11px] text-stone-500 font-mono">{opt.timeline}</p>
                    </div>
                  </div>
                  <span className="font-mono text-xs font-semibold">{opt.badge}</span>
                </label>
              ))}
            </div>

            <div className="pt-4 flex justify-between items-center">
              <button
                onClick={() => setCurrentStep(1)}
                className="text-xs uppercase font-mono text-stone-500 hover:text-black"
              >
                &larr; Back to Shipping
              </button>
              <button
                onClick={() => setCurrentStep(3)}
                className="px-6 py-3 bg-[#121214] text-white text-xs uppercase tracking-widest font-semibold flex items-center space-x-2"
              >
                <span>Continue to Payment</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: PAYMENT METHOD & SUMMARY */}
        {currentStep === 3 && (
          <div className="space-y-6 animate-fadeIn">
            <h2 className="font-serif text-2xl font-light">Payment Authorization</h2>

            {/* Payment Method Selector */}
            <div className="grid grid-cols-4 gap-2">
              {[
                { id: 'CREDIT_CARD', label: 'Credit Card' },
                { id: 'APPLE_PAY', label: 'Apple Pay' },
                { id: 'PAYPAL', label: 'PayPal' },
                { id: 'KLARNA', label: 'Klarna 4x' }
              ].map((m) => (
                <button
                  key={m.id}
                  onClick={() => setPaymentMethod(m.id as any)}
                  className={`py-2.5 text-xs font-mono uppercase tracking-wider border transition-all ${
                    paymentMethod === m.id
                      ? 'bg-[#121214] text-white border-[#121214] font-semibold'
                      : 'bg-white text-stone-700 border-stone-200 hover:border-black'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>

            {/* Credit Card Simulated Inputs */}
            {paymentMethod === 'CREDIT_CARD' && (
              <div className="p-4 bg-white border border-stone-300 space-y-3">
                <div>
                  <label className="block text-xs font-mono uppercase text-stone-600 mb-1">Card Number</label>
                  <div className="relative">
                    <input
                      type="text"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      className="w-full bg-stone-50 border border-stone-300 px-3 py-2 text-xs font-mono outline-none"
                    />
                    <CreditCard className="w-4 h-4 text-stone-400 absolute right-3 top-2.5" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-mono uppercase text-stone-600 mb-1">Expiry Date</label>
                    <input
                      type="text"
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(e.target.value)}
                      className="w-full bg-stone-50 border border-stone-300 px-3 py-2 text-xs font-mono outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono uppercase text-stone-600 mb-1">CVC / CVV</label>
                    <input
                      type="password"
                      value={cardCvc}
                      onChange={(e) => setCardCvc(e.target.value)}
                      className="w-full bg-stone-50 border border-stone-300 px-3 py-2 text-xs font-mono outline-none"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Order Final Summary Box */}
            <div className="p-4 bg-stone-100 border border-stone-200 space-y-2 text-xs font-mono">
              <div className="flex justify-between">
                <span>Subtotal ({cart.length} creations)</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <span>Voucher Discount</span>
                  <span>-${discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Shipping ({shippingMethod})</span>
                <span>{shippingCost === 0 ? 'Complimentary' : `$${shippingCost.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between">
                <span>Estimated Tax (8%)</span>
                <span>${taxAmount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm font-bold text-black pt-2 border-t border-stone-300">
                <span>Grand Total</span>
                <span>${totalAmount.toFixed(2)}</span>
              </div>
            </div>

            <div className="pt-2 flex justify-between items-center">
              <button
                onClick={() => setCurrentStep(2)}
                className="text-xs uppercase font-mono text-stone-500 hover:text-black"
              >
                &larr; Back to Delivery
              </button>
              <button
                id="authorize-place-order-btn"
                disabled={isProcessing}
                onClick={handlePlaceOrder}
                className="px-8 py-3.5 bg-[#121214] text-white hover:bg-black text-xs uppercase tracking-widest font-semibold flex items-center space-x-2 shadow-xl"
              >
                <Lock className="w-4 h-4 text-amber-300" />
                <span>{isProcessing ? 'Authorizing Payment...' : `Authorize & Pay $${totalAmount.toFixed(2)}`}</span>
              </button>
            </div>
          </div>
        )}

        {/* STEP 4: ORDER CONFIRMATION RECEIPT */}
        {currentStep === 4 && createdOrder && (
          <div className="text-center space-y-6 animate-fadeIn py-4">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto shadow-inner">
              <Check className="w-8 h-8 stroke-[2.5]" />
            </div>

            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-emerald-700 font-bold">
                Order Successfully Placed & Authenticated
              </span>
              <h2 className="font-serif text-3xl font-light mt-1">
                Thank You, {createdOrder.customerName}
              </h2>
              <p className="text-xs text-stone-500 font-mono mt-1">
                Order Number: <strong className="text-black">{createdOrder.orderNumber}</strong>
              </p>
            </div>

            {/* Email Dispatch Simulated Card */}
            <div className="p-4 bg-stone-100 border border-stone-200 text-left max-w-lg mx-auto text-xs space-y-2">
              <div className="flex items-center space-x-2 text-stone-800 font-mono font-semibold">
                <Mail className="w-4 h-4 text-amber-700" />
                <span>Automated Spring Mail Notification Dispatched</span>
              </div>
              <p className="text-stone-600 font-light">
                An itemized receipt and live DHL tracking credentials have been transmitted to <strong>{email}</strong>.
              </p>
              <div className="pt-2 border-t border-stone-200 flex justify-between font-mono text-[11px]">
                <span>Carrier: <strong>{createdOrder.carrier}</strong></span>
                <span>Tracking: <strong>{createdOrder.trackingNumber}</strong></span>
              </div>
            </div>

            {/* Items Purchased Preview */}
            <div className="max-w-lg mx-auto text-left border border-stone-200 p-4 space-y-3 bg-white">
              <h4 className="text-xs uppercase tracking-wider font-mono font-semibold">Items in this dispatch:</h4>
              <div className="space-y-2 max-h-40 overflow-y-auto">
                {createdOrder.items.map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center text-xs">
                    <div className="flex items-center space-x-2">
                      <img src={item.image} alt={item.productName} className="w-8 h-10 object-cover" />
                      <div>
                        <p className="font-medium text-black line-clamp-1">{item.productName}</p>
                        <p className="text-[10px] text-stone-500 font-mono">{item.color} &bull; Size {item.size} (Qty: {item.quantity})</p>
                      </div>
                    </div>
                    <span className="font-mono font-semibold">${item.totalPrice}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 flex justify-center space-x-4">
              <button
                onClick={onClose}
                className="px-6 py-3 bg-[#121214] text-white text-xs uppercase tracking-widest font-semibold hover:bg-black"
              >
                View Live Order Tracking &rarr;
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
