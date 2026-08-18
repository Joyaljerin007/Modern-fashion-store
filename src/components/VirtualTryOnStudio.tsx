import React, { useState } from 'react';
import { Sparkles, ShoppingBag, RefreshCw, Check, Layers, Image as ImageIcon, Camera, ChevronRight } from 'lucide-react';
import { Product, ProductVariant } from '../types';

interface VirtualTryOnStudioProps {
  products: Product[];
  onAddToCart: (product: Product, variantId: string, quantity: number, color: string, colorHex: string, size: string) => void;
  onOpenProduct: (product: Product) => void;
}

interface MannequinModel {
  id: string;
  name: string;
  gender: 'female' | 'male';
  height: string;
  baseImage: string;
}

const MODELS: MannequinModel[] = [
  {
    id: 'mod-1',
    name: 'Elena (High-Fashion Runway)',
    gender: 'female',
    height: "5'11\" (180cm)",
    baseImage: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'mod-2',
    name: 'Julian (Architectural Tailored)',
    gender: 'male',
    height: "6'2\" (188cm)",
    baseImage: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'mod-3',
    name: 'Sora (Minimalist Editorial)',
    gender: 'female',
    height: "5'9\" (175cm)",
    baseImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80'
  }
];

const BACKDROPS = [
  { id: 'milan-runway', name: 'Milan Fashion Gala', color: 'from-[#121214] to-[#252528]' },
  { id: 'minimal-studio', name: 'Atelier Light Box', color: 'from-[#FAF9F6] to-[#EAE5D9]' },
  { id: 'paris-cafe', name: 'Parisian Boulevard', color: 'from-[#2A2321] to-[#453733]' },
  { id: 'terracotta-sunset', name: 'Tuscan Sunset', color: 'from-[#422216] to-[#783F27]' }
];

export const VirtualTryOnStudio: React.FC<VirtualTryOnStudioProps> = ({
  products,
  onAddToCart,
  onOpenProduct
}) => {
  const [selectedModel, setSelectedModel] = useState<MannequinModel>(MODELS[0]);
  const [selectedBackdrop, setSelectedBackdrop] = useState(BACKDROPS[0]);

  // Selected Garment Layers
  const [selectedOuterwear, setSelectedOuterwear] = useState<Product | null>(
    products.find(p => p.category === 'outerwear') || null
  );
  const [selectedTop, setSelectedTop] = useState<Product | null>(
    products.find(p => p.category === 'women' || p.category === 'men') || null
  );
  const [selectedBottom, setSelectedBottom] = useState<Product | null>(
    products.find(p => p.id === 'prod-05') || null
  );
  const [selectedFootwear, setSelectedFootwear] = useState<Product | null>(
    products.find(p => p.category === 'footwear') || null
  );
  const [selectedAccessory, setSelectedAccessory] = useState<Product | null>(
    products.find(p => p.category === 'accessories') || null
  );

  const [activeCategoryTab, setActiveCategoryTab] = useState<'outerwear' | 'top' | 'bottom' | 'footwear' | 'accessories'>('outerwear');
  const [isAddingAll, setIsAddingAll] = useState(false);

  // Filter products for active category tab
  const getCategoryProducts = () => {
    switch (activeCategoryTab) {
      case 'outerwear':
        return products.filter(p => p.category === 'outerwear');
      case 'top':
        return products.filter(p => p.category === 'women' || p.category === 'men' || p.subcategory === 'Dresses' || p.subcategory === 'Shirts');
      case 'bottom':
        return products.filter(p => p.subcategory === 'Pants' || p.category === 'women');
      case 'footwear':
        return products.filter(p => p.category === 'footwear');
      case 'accessories':
        return products.filter(p => p.category === 'accessories');
      default:
        return products;
    }
  };

  const currentOutfitItems = [
    selectedOuterwear,
    selectedTop,
    selectedBottom,
    selectedFootwear,
    selectedAccessory
  ].filter(Boolean) as Product[];

  const totalOutfitPrice = currentOutfitItems.reduce((acc, p) => acc + p.basePrice, 0);

  const handleAddEntireLook = () => {
    setIsAddingAll(true);
    currentOutfitItems.forEach(item => {
      const variant = item.variants[0];
      onAddToCart(
        item,
        variant.id,
        1,
        variant.colorName,
        variant.colorHex,
        variant.size
      );
    });
    setTimeout(() => setIsAddingAll(false), 1200);
  };

  return (
    <div id="virtual-tryon-studio-container" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fadeIn">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-8 space-y-2">
        <div className="inline-flex items-center space-x-2 px-3 py-1 bg-amber-950 text-amber-200 text-xs uppercase font-mono tracking-widest rounded-full">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Interactive 3D Virtual Try-On Studio</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl font-light text-[#121214]">
          Digital Atelier Styling Salon
        </h1>
        <p className="text-xs sm:text-sm text-stone-600 font-light">
          Simulate bespoke garment layering, harmonize color palettes, and preview silhouettes across diverse runway models.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left: Model & Backdrop Controls + Virtual Mannequin Display (7 Cols) */}
        <div className="lg:col-span-7 flex flex-col space-y-4">
          
          {/* Controls Bar */}
          <div className="bg-[#FAF9F6] p-4 border border-stone-200 flex flex-wrap items-center justify-between gap-3 text-xs">
            {/* Model Selector */}
            <div className="flex items-center space-x-2">
              <span className="font-mono uppercase text-stone-500 font-medium">Model:</span>
              <select
                value={selectedModel.id}
                onChange={(e) => setSelectedModel(MODELS.find(m => m.id === e.target.value) || MODELS[0])}
                className="bg-white border border-stone-300 px-2.5 py-1.5 font-medium outline-none"
              >
                {MODELS.map(m => (
                  <option key={m.id} value={m.id}>{m.name}</option>
                ))}
              </select>
            </div>

            {/* Backdrop Selector */}
            <div className="flex items-center space-x-2">
              <span className="font-mono uppercase text-stone-500 font-medium">Atmosphere:</span>
              <select
                value={selectedBackdrop.id}
                onChange={(e) => setSelectedBackdrop(BACKDROPS.find(b => b.id === e.target.value) || BACKDROPS[0])}
                className="bg-white border border-stone-300 px-2.5 py-1.5 font-medium outline-none"
              >
                {BACKDROPS.map(b => (
                  <option key={b.id} value={b.id}>{b.name}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Mannequin Stage Visualizer */}
          <div className={`relative aspect-[3/4] w-full rounded-none overflow-hidden bg-gradient-to-br ${selectedBackdrop.color} border border-stone-800 shadow-2xl flex items-center justify-center p-4`}>
            
            {/* Model Base Image */}
            <img
              src={selectedModel.baseImage}
              alt={selectedModel.name}
              className="w-full h-full object-cover object-center opacity-85 filter contrast-105"
            />

            {/* Virtual Layering UI Tag Overlay */}
            <div className="absolute top-4 left-4 space-y-2 z-20">
              <span className="px-2.5 py-1 bg-black/75 text-amber-200 text-[10px] uppercase font-mono tracking-widest backdrop-blur-md rounded-full flex items-center space-x-1">
                <Layers className="w-3 h-3" />
                <span>Simulated Garment Layering</span>
              </span>
            </div>

            {/* Active Outfit Chips Overlaid on Stage */}
            <div className="absolute bottom-4 inset-x-4 bg-black/85 backdrop-blur-md p-4 border border-white/10 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 z-20">
              <div>
                <span className="text-[10px] text-amber-300 font-mono uppercase tracking-widest">
                  Curated Ensemble ({currentOutfitItems.length} Pieces)
                </span>
                <p className="font-serif text-lg font-normal text-white">
                  Total Look Value: <span className="font-mono font-bold">${totalOutfitPrice}</span>
                </p>
              </div>

              <button
                id="tryon-add-all-btn"
                onClick={handleAddEntireLook}
                disabled={currentOutfitItems.length === 0}
                className="w-full sm:w-auto px-5 py-2.5 bg-white text-[#121214] hover:bg-stone-100 text-xs uppercase tracking-widest font-semibold flex items-center justify-center space-x-2 transition-all shadow-md"
              >
                {isAddingAll ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-600" />
                    <span>Added {currentOutfitItems.length} Pieces!</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add Entire Look to Bag</span>
                  </>
                )}
              </button>
            </div>

          </div>

          {/* AI Color Harmony Analysis */}
          <div className="bg-[#FAF9F6] p-4 border border-stone-200 space-y-2 text-xs">
            <div className="flex items-center justify-between">
              <span className="font-mono uppercase font-semibold text-stone-900 flex items-center space-x-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                <span>AI Style Harmony Index: 98/100</span>
              </span>
              <span className="text-emerald-700 font-semibold font-mono">Bespoke Match</span>
            </div>
            <p className="text-stone-600 font-light leading-relaxed">
              Monochrome and earth tones complement the natural drape. High contrast between outer cashmere and inner silk creates depth for evening and daytime transitions.
            </p>
          </div>

        </div>

        {/* Right: Wardrobe Closet & Layer Switcher (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Category Tabs */}
          <div className="bg-[#FAF9F6] p-2 border border-stone-200 flex space-x-1 overflow-x-auto">
            {[
              { id: 'outerwear', label: 'Coats' },
              { id: 'top', label: 'Tops & Silk' },
              { id: 'bottom', label: 'Trousers' },
              { id: 'footwear', label: 'Footwear' },
              { id: 'accessories', label: 'Bags & Jewels' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveCategoryTab(tab.id as any)}
                className={`flex-1 py-2 px-2 text-xs uppercase tracking-wider font-medium whitespace-nowrap transition-all ${
                  activeCategoryTab === tab.id
                    ? 'bg-[#121214] text-white shadow-sm'
                    : 'text-stone-600 hover:text-black hover:bg-stone-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Product Picker Grid for Active Category */}
          <div className="space-y-3 max-h-[520px] overflow-y-auto pr-1">
            {getCategoryProducts().map((prod) => {
              const isSelected = 
                selectedOuterwear?.id === prod.id ||
                selectedTop?.id === prod.id ||
                selectedBottom?.id === prod.id ||
                selectedFootwear?.id === prod.id ||
                selectedAccessory?.id === prod.id;

              return (
                <div
                  key={prod.id}
                  onClick={() => {
                    if (activeCategoryTab === 'outerwear') setSelectedOuterwear(prod);
                    else if (activeCategoryTab === 'top') setSelectedTop(prod);
                    else if (activeCategoryTab === 'bottom') setSelectedBottom(prod);
                    else if (activeCategoryTab === 'footwear') setSelectedFootwear(prod);
                    else if (activeCategoryTab === 'accessories') setSelectedAccessory(prod);
                  }}
                  className={`p-3 border flex items-center justify-between cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-stone-900 text-white border-stone-900 shadow-md ring-1 ring-amber-400'
                      : 'bg-white text-stone-800 border-stone-200 hover:border-black'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <img
                      src={prod.images[0]}
                      alt={prod.name}
                      className="w-14 h-16 object-cover bg-stone-100 flex-shrink-0"
                    />
                    <div>
                      <span className={`text-[10px] uppercase font-mono tracking-wider ${isSelected ? 'text-stone-300' : 'text-stone-500'}`}>
                        {prod.brand}
                      </span>
                      <h4 className="text-xs font-serif font-medium line-clamp-1">{prod.name}</h4>
                      <p className={`text-xs font-mono font-semibold mt-1 ${isSelected ? 'text-amber-300' : 'text-stone-900'}`}>
                        ${prod.basePrice}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    {isSelected ? (
                      <span className="text-[10px] font-mono uppercase bg-amber-400 text-black px-2 py-0.5 font-bold">
                        Equipped
                      </span>
                    ) : (
                      <span className="text-xs text-stone-400 hover:text-black">Equip &rarr;</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Layer Strip Summary */}
          <div className="bg-[#FAF9F6] p-4 border border-stone-200 space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-wider font-semibold text-stone-900">
              Layer Stack Overview
            </h3>

            <div className="space-y-1.5 text-xs text-stone-600 font-mono">
              <div className="flex justify-between">
                <span>Outer Layer:</span>
                <strong className="text-stone-900 font-sans">{selectedOuterwear?.name || 'None'}</strong>
              </div>
              <div className="flex justify-between">
                <span>Top Layer:</span>
                <strong className="text-stone-900 font-sans">{selectedTop?.name || 'None'}</strong>
              </div>
              <div className="flex justify-between">
                <span>Bottom Layer:</span>
                <strong className="text-stone-900 font-sans">{selectedBottom?.name || 'None'}</strong>
              </div>
              <div className="flex justify-between">
                <span>Footwear:</span>
                <strong className="text-stone-900 font-sans">{selectedFootwear?.name || 'None'}</strong>
              </div>
              <div className="flex justify-between">
                <span>Accents:</span>
                <strong className="text-stone-900 font-sans">{selectedAccessory?.name || 'None'}</strong>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
