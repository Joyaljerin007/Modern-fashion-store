import React, { useState } from 'react';
import { Search, Package, Truck, CheckCircle2, Clock, MapPin, ArrowRight, ExternalLink, ShieldCheck } from 'lucide-react';
import { Order } from '../types';

interface OrderTrackingViewProps {
  orders: Order[];
  onSelectOrder?: (order: Order) => void;
}

export const OrderTrackingView: React.FC<OrderTrackingViewProps> = ({ orders }) => {
  const [searchOrderNumber, setSearchOrderNumber] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<Order>(orders[0]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const found = orders.find(
      o => o.orderNumber.toLowerCase() === searchOrderNumber.trim().toLowerCase() ||
           o.trackingNumber?.toLowerCase() === searchOrderNumber.trim().toLowerCase()
    );
    if (found) {
      setSelectedOrder(found);
    }
  };

  const getStepIndex = (status: string) => {
    switch (status) {
      case 'PENDING': return 0;
      case 'PROCESSING': return 1;
      case 'SHIPPED': return 2;
      case 'IN_TRANSIT': return 3;
      case 'OUT_FOR_DELIVERY': return 4;
      case 'DELIVERED': return 5;
      default: return 1;
    }
  };

  const currentStep = selectedOrder ? getStepIndex(selectedOrder.status) : 0;

  const STEPS = [
    { label: 'Order Confirmed', desc: 'Payment verified & authenticated' },
    { label: 'Atelier Packaging', desc: 'Silk inspection & garment sealing' },
    { label: 'Air Freight Dispatched', desc: 'Departed Malpensa Milan Hub' },
    { label: 'In Transit', desc: 'Customs cleared & regional routing' },
    { label: 'Out For Delivery', desc: 'White-glove courier en route' },
    { label: 'Delivered', desc: 'Handed to recipient' }
  ];

  return (
    <div id="order-tracking-container" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fadeIn text-[#121214]">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-8 space-y-2">
        <span className="text-xs font-mono uppercase tracking-widest text-amber-900 bg-amber-50 px-3 py-1 border border-amber-200">
          Atelier Logistics & Real-Time Tracking
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl font-light">
          Track Your Dispatch
        </h1>
        <p className="text-xs sm:text-sm text-stone-600 font-light">
          Monitor your haute couture pieces from our Milan ateliers to your residence.
        </p>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="flex max-w-md mx-auto mt-4">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="Search by Order # (e.g. AUR-2026-8941) or Tracking #"
              value={searchOrderNumber}
              onChange={(e) => setSearchOrderNumber(e.target.value)}
              className="w-full bg-white border border-stone-300 pl-9 pr-3 py-2 text-xs font-mono outline-none focus:border-black"
            />
          </div>
          <button
            type="submit"
            className="px-5 py-2 bg-[#121214] text-white text-xs uppercase tracking-wider font-semibold hover:bg-black"
          >
            Locate
          </button>
        </form>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left: Orders List History (4 Cols) */}
        <div className="lg:col-span-4 space-y-3">
          <h2 className="font-mono text-xs uppercase tracking-wider font-semibold text-stone-800 pb-2 border-b border-stone-200">
            Recent Orders ({orders.length})
          </h2>

          <div className="space-y-3 max-h-[600px] overflow-y-auto pr-1">
            {orders.map((ord) => {
              const isSelected = selectedOrder?.id === ord.id;
              return (
                <div
                  key={ord.id}
                  onClick={() => setSelectedOrder(ord)}
                  className={`p-4 border cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-white border-black shadow-md ring-1 ring-black'
                      : 'bg-[#FAF9F6] border-stone-200 hover:border-stone-400'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="font-mono text-xs font-bold text-black">{ord.orderNumber}</span>
                      <p className="text-[11px] text-stone-500 font-mono mt-0.5">
                        {new Date(ord.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <span className={`px-2 py-0.5 text-[10px] uppercase font-mono font-semibold ${
                      ord.status === 'DELIVERED'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}>
                      {ord.status.replace(/_/g, ' ')}
                    </span>
                  </div>

                  <div className="mt-3 flex items-center justify-between text-xs font-mono pt-2 border-t border-stone-100">
                    <span className="text-stone-600">{ord.items.length} creations</span>
                    <strong className="text-black">${ord.totalAmount}</strong>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Selected Order Detail & Live Timeline (8 Cols) */}
        {selectedOrder ? (
          <div className="lg:col-span-8 bg-white border border-[#E8E4DC] p-6 sm:p-8 space-y-8 shadow-sm">
            
            {/* Header Badge */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-stone-200 gap-4">
              <div>
                <div className="flex items-center space-x-2">
                  <Package className="w-5 h-5 text-amber-800" />
                  <span className="font-serif text-xl font-light">Order {selectedOrder.orderNumber}</span>
                </div>
                <p className="text-xs text-stone-500 font-mono mt-1">
                  Recipient: <strong className="text-black">{selectedOrder.customerName}</strong> ({selectedOrder.customerEmail})
                </p>
              </div>

              <div className="text-left sm:text-right font-mono">
                <span className="text-xs text-stone-500">Estimated Delivery:</span>
                <p className="text-sm font-bold text-stone-900">
                  {selectedOrder.estimatedDelivery
                    ? new Date(selectedOrder.estimatedDelivery).toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' })
                    : 'Within 3 business days'}
                </p>
              </div>
            </div>

            {/* Carrier & Tracking Info Card */}
            <div className="p-4 bg-stone-50 border border-stone-200 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-mono">
              <div>
                <span className="text-stone-500 block">Logistics Partner</span>
                <strong className="text-stone-900 text-sm flex items-center space-x-1 mt-0.5">
                  <Truck className="w-4 h-4 text-stone-700" />
                  <span>{selectedOrder.carrier || 'DHL Luxury Express'}</span>
                </strong>
              </div>

              <div>
                <span className="text-stone-500 block">Air Waybill / Tracking #</span>
                <strong className="text-stone-900 font-mono text-sm block mt-0.5">
                  {selectedOrder.trackingNumber || 'DHL-8849-MIL'}
                </strong>
              </div>

              <div>
                <span className="text-stone-500 block">Payment State</span>
                <span className="inline-block mt-0.5 px-2 py-0.5 bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                  {selectedOrder.paymentStatus} &bull; {selectedOrder.paymentMethod}
                </span>
              </div>
            </div>

            {/* Live Progress Stepper */}
            <div className="space-y-4">
              <h3 className="font-mono text-xs uppercase tracking-wider font-semibold text-stone-800">
                Dispatch Milestones
              </h3>

              <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-stone-200">
                {STEPS.map((step, idx) => {
                  const isDone = idx <= currentStep;
                  const isCurrent = idx === currentStep;

                  return (
                    <div key={idx} className="relative flex items-start space-x-4">
                      <div
                        className={`absolute -left-6 top-0.5 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                          isDone
                            ? 'bg-[#121214] border-[#121214] text-white'
                            : 'bg-white border-stone-300'
                        }`}
                      >
                        {isDone && <CheckCircle2 className="w-3.5 h-3.5" />}
                      </div>

                      <div className="flex-1">
                        <div className="flex items-center space-x-2">
                          <h4 className={`text-xs font-mono uppercase tracking-wider ${isCurrent ? 'font-bold text-black' : isDone ? 'text-stone-800 font-medium' : 'text-stone-400'}`}>
                            {step.label}
                          </h4>
                          {isCurrent && (
                            <span className="px-2 py-0.5 bg-amber-200 text-amber-900 text-[9px] font-mono font-bold animate-pulse">
                              Active Stage
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-stone-500 font-light mt-0.5">
                          {step.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Order Items Breakdown */}
            <div className="pt-6 border-t border-stone-200 space-y-3">
              <h3 className="font-mono text-xs uppercase tracking-wider font-semibold text-stone-800">
                Enclosed Garments ({selectedOrder.items.length})
              </h3>

              <div className="space-y-3">
                {selectedOrder.items.map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-3 bg-stone-50 border border-stone-200">
                    <div className="flex items-center space-x-3">
                      <img src={item.image} alt={item.productName} className="w-12 h-16 object-cover bg-white" />
                      <div>
                        <h4 className="text-xs font-serif font-medium text-black">{item.productName}</h4>
                        <p className="text-[11px] font-mono text-stone-500">
                          {item.color} &bull; Size {item.size} &bull; Qty: {item.quantity}
                        </p>
                      </div>
                    </div>
                    <span className="font-mono text-xs font-bold text-black">
                      ${item.totalPrice}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Delivery Address Summary */}
            <div className="p-4 bg-[#FAF9F6] border border-stone-200 flex items-start space-x-3 text-xs">
              <MapPin className="w-4 h-4 text-stone-700 mt-0.5 flex-shrink-0" />
              <div>
                <span className="font-mono uppercase font-bold text-stone-800">Delivery Destination</span>
                <p className="text-stone-600 mt-0.5">
                  {selectedOrder.shippingAddress.street}, {selectedOrder.shippingAddress.apartment}
                </p>
                <p className="text-stone-600 font-mono">
                  {selectedOrder.shippingAddress.city}, {selectedOrder.shippingAddress.state} {selectedOrder.shippingAddress.postalCode}, {selectedOrder.shippingAddress.country}
                </p>
              </div>
            </div>

          </div>
        ) : (
          <div className="lg:col-span-8 p-12 text-center text-stone-400 font-mono">
            Select an order to view dispatch telemetry.
          </div>
        )}

      </div>
    </div>
  );
};
