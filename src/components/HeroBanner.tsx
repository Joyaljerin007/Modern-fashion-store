import React from 'react';
import { ArrowRight, Sparkles, Compass, ShieldCheck } from 'lucide-react';

interface HeroBannerProps {
  onExploreClick: () => void;
  onTryOnOpen: () => void;
  onSelectCollection: (name: string) => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
  onExploreClick,
  onTryOnOpen,
  onSelectCollection,
}) => {
  return (
    <div id="hero-banner-section" className="relative bg-[#18181A] text-white overflow-hidden">
      {/* Background Image with refined gradient overlay */}
      <div className="absolute inset-0 opacity-40 mix-blend-luminosity">
        <img
          src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1800&q=85"
          alt="AURA Couture Spring Campaign"
          className="w-full h-full object-cover object-center"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-[#121214] via-[#121214]/80 to-transparent"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-32 flex flex-col justify-center min-h-[500px]">
        <div className="max-w-2xl space-y-6">
          
          <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs tracking-widest uppercase font-medium text-[#EAE5D9]">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
            <span>Spring / Summer 2026 Atelier Collection</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight leading-[1.15] text-[#FAF9F6]">
            Architectural silhouettes. <br />
            <span className="italic font-normal text-amber-200/90">Pure cashmere & mulberry silk.</span>
          </h1>

          <p className="text-sm sm:text-base text-stone-300 font-light leading-relaxed max-w-xl">
            Engineered with bespoke Milanese precision, modular size tailoring, and AI-powered anthropometric fit recommendations.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              id="hero-explore-btn"
              onClick={onExploreClick}
              className="px-6 py-3.5 bg-[#FAF9F6] text-[#121214] hover:bg-white text-xs uppercase tracking-widest font-semibold rounded-none flex items-center space-x-2 transition-all transform hover:-translate-y-0.5 shadow-lg"
            >
              <span>Explore The Collection</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              id="hero-virtual-tryon-btn"
              onClick={onTryOnOpen}
              className="px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white text-xs uppercase tracking-widest font-semibold backdrop-blur-md border border-white/25 rounded-none flex items-center space-x-2 transition-all"
            >
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Virtual Try-On Salon</span>
            </button>
          </div>

          {/* Quick Collection Badges */}
          <div className="pt-6 border-t border-white/10 flex flex-wrap items-center gap-2 sm:gap-4 text-xs text-stone-400">
            <span className="uppercase tracking-wider text-[10px] text-stone-500 font-mono">Curated Edits:</span>
            <button
              onClick={() => onSelectCollection('Winter / Spring 2026 Archive')}
              className="hover:text-amber-200 transition-colors underline decoration-stone-600 underline-offset-4"
            >
              Double-Faced Cashmere
            </button>
            <span className="text-stone-600">&bull;</span>
            <button
              onClick={() => onSelectCollection('Spring Gala Edit')}
              className="hover:text-amber-200 transition-colors underline decoration-stone-600 underline-offset-4"
            >
              Mulberry Silk Gala
            </button>
            <span className="text-stone-600">&bull;</span>
            <button
              onClick={() => onSelectCollection('all')}
              className="hover:text-amber-200 transition-colors underline decoration-stone-600 underline-offset-4"
            >
              Tuscan Leatherware
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};
