import React, { useState } from 'react';
import { X, Sparkles, Check, ArrowRight, Gauge, HelpCircle, Loader2 } from 'lucide-react';
import { Product, SizeRecommendationRequest, SizeRecommendationResponse } from '../types';

interface AISizeAdvisorModalProps {
  product: Product | null;
  onClose: () => void;
  onApplySize: (size: string) => void;
}

export const AISizeAdvisorModal: React.FC<AISizeAdvisorModalProps> = ({
  product,
  onClose,
  onApplySize
}) => {
  if (!product) return null;

  const [heightCm, setHeightCm] = useState<number>(175);
  const [weightKg, setWeightKg] = useState<number>(68);
  const [chestCm, setChestCm] = useState<number>(92);
  const [waistCm, setWaistCm] = useState<number>(76);
  const [preferredFit, setPreferredFit] = useState<'tight' | 'regular' | 'oversized'>('regular');
  const [pastBrandSizes, setPastBrandSizes] = useState<string>('Zara M, Massimo Dutti S');
  
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SizeRecommendationResponse | null>(null);

  const calculateFit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const payload: SizeRecommendationRequest = {
      productId: product.id,
      productName: product.name,
      category: product.category,
      fitType: product.fitType,
      heightCm,
      weightKg,
      chestCm,
      waistCm,
      preferredFit,
      pastBrandSizes
    };

    try {
      const res = await fetch('/api/recommendations/size', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data: SizeRecommendationResponse = await res.json();
      setResult(data);
    } catch (err) {
      console.error('Fit calculation failed:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="ai-size-advisor-modal" className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-fadeIn">
      <div className="relative bg-[#FAF9F6] w-full max-w-2xl border border-[#E8E4DC] shadow-2xl rounded-none text-[#121214] p-6 sm:p-8">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-stone-600 hover:text-black transition-colors"
          aria-label="Close Advisor"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center space-x-2.5 pb-4 border-b border-stone-200">
          <div className="p-2 bg-amber-900 text-amber-200 rounded-full">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-serif text-xl sm:text-2xl font-light">AURA Atelier AI Fit Advisor</h2>
            <p className="text-xs text-stone-500 font-mono">
              Anthropometric size prediction for {product.name}
            </p>
          </div>
        </div>

        {/* Body */}
        {!result ? (
          <form onSubmit={calculateFit} className="mt-6 space-y-5">
            <div className="p-3 bg-amber-50/60 border border-amber-200/60 text-xs text-amber-900">
              💡 Our proprietary tailoring algorithm accounts for garment ease, shoulder slope, and natural fiber recovery.
            </div>

            {/* Metric Sliders */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono uppercase text-stone-700 mb-1">
                  Height: <strong className="text-black">{heightCm} cm</strong> ({Math.floor(heightCm / 30.48)}&apos;{Math.round((heightCm % 30.48) / 2.54)}&quot;)
                </label>
                <input
                  type="range"
                  min="145"
                  max="205"
                  value={heightCm}
                  onChange={(e) => setHeightCm(Number(e.target.value))}
                  className="w-full h-1.5 bg-stone-200 rounded-lg appearance-none cursor-pointer accent-black"
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-stone-700 mb-1">
                  Weight: <strong className="text-black">{weightKg} kg</strong> ({Math.round(weightKg * 2.20462)} lbs)
                </label>
                <input
                  type="range"
                  min="40"
                  max="140"
                  value={weightKg}
                  onChange={(e) => setWeightKg(Number(e.target.value))}
                  className="w-full h-1.5 bg-stone-200 rounded-lg appearance-none cursor-pointer accent-black"
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-stone-700 mb-1">
                  Chest Circumference: <strong className="text-black">{chestCm} cm</strong>
                </label>
                <input
                  type="range"
                  min="70"
                  max="135"
                  value={chestCm}
                  onChange={(e) => setChestCm(Number(e.target.value))}
                  className="w-full h-1.5 bg-stone-200 rounded-lg appearance-none cursor-pointer accent-black"
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-stone-700 mb-1">
                  Waist Circumference: <strong className="text-black">{waistCm} cm</strong>
                </label>
                <input
                  type="range"
                  min="55"
                  max="125"
                  value={waistCm}
                  onChange={(e) => setWaistCm(Number(e.target.value))}
                  className="w-full h-1.5 bg-stone-200 rounded-lg appearance-none cursor-pointer accent-black"
                />
              </div>
            </div>

            {/* Fit Preference */}
            <div>
              <label className="block text-xs font-mono uppercase text-stone-700 mb-2">
                Preferred Silhouette / Drape
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'tight', label: 'Contoured / Slim' },
                  { id: 'regular', label: 'Tailored / Regular' },
                  { id: 'oversized', label: 'Relaxed / Oversized' }
                ].map((fit) => (
                  <button
                    type="button"
                    key={fit.id}
                    onClick={() => setPreferredFit(fit.id as any)}
                    className={`py-2.5 px-3 text-xs uppercase font-medium border transition-all ${
                      preferredFit === fit.id
                        ? 'bg-[#121214] text-white border-[#121214]'
                        : 'bg-white text-stone-700 border-stone-300 hover:border-black'
                    }`}
                  >
                    {fit.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Past Brand Size Reference */}
            <div>
              <label className="block text-xs font-mono uppercase text-stone-700 mb-1">
                Usual Size in Other Luxury / Contemporary Brands
              </label>
              <input
                type="text"
                placeholder="e.g. Celine 38, Loro Piana M, Brunello Cucinelli 48"
                value={pastBrandSizes}
                onChange={(e) => setPastBrandSizes(e.target.value)}
                className="w-full bg-white border border-stone-300 px-3 py-2 text-xs outline-none focus:border-black"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 bg-[#121214] text-[#FAF9F6] hover:bg-black text-xs uppercase tracking-widest font-semibold flex items-center justify-center space-x-2 transition-all shadow-lg"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-amber-300" />
                  <span>Computing Tailoring Physics...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  <span>Calculate Recommended Size</span>
                </>
              )}
            </button>
          </form>
        ) : (
          /* Recommendation Results Screen */
          <div className="mt-6 space-y-6 animate-fadeIn">
            
            {/* Top Badge Hero */}
            <div className="bg-[#121214] text-white p-6 border border-stone-800 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-center sm:text-left">
                <span className="text-[10px] tracking-widest text-amber-300 uppercase font-mono">
                  Calculated Optimal Fit
                </span>
                <div className="flex items-baseline space-x-3 mt-1">
                  <span className="font-serif text-4xl font-semibold text-white">
                    Size {result.recommendedSize}
                  </span>
                  {result.alternativeSize && (
                    <span className="text-xs text-stone-400 font-mono">
                      (Alt: Size {result.alternativeSize})
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-center space-x-3 bg-white/10 px-4 py-2 rounded-full border border-white/15">
                <Gauge className="w-5 h-5 text-amber-400" />
                <div className="text-left">
                  <p className="text-xs font-bold text-white font-mono">{result.confidenceScore}%</p>
                  <p className="text-[9px] text-stone-300 uppercase tracking-wider">Confidence Score</p>
                </div>
              </div>
            </div>

            {/* Verdict Summary */}
            <div className="p-4 bg-stone-100 border border-stone-200 text-xs text-stone-800 leading-relaxed font-light">
              <strong className="font-semibold text-black block mb-1">Tailor&apos;s Summary:</strong>
              {result.fitSummary}
            </div>

            {/* Fit Gauges Breakdown */}
            <div className="grid grid-cols-3 gap-3 text-center text-xs">
              <div className="p-3 bg-white border border-stone-200">
                <span className="text-[10px] uppercase font-mono text-stone-400">Chest Fit</span>
                <p className="font-semibold text-stone-900 mt-1 capitalize">{result.fitDetails?.chestFit || 'Perfect'}</p>
              </div>
              <div className="p-3 bg-white border border-stone-200">
                <span className="text-[10px] uppercase font-mono text-stone-400">Waist / Torso</span>
                <p className="font-semibold text-stone-900 mt-1 capitalize">{result.fitDetails?.waistFit || 'Perfect'}</p>
              </div>
              <div className="p-3 bg-white border border-stone-200">
                <span className="text-[10px] uppercase font-mono text-stone-400">Sleeve & Length</span>
                <p className="font-semibold text-stone-900 mt-1 capitalize">{result.fitDetails?.lengthFit || 'Ideal'}</p>
              </div>
            </div>

            {/* Detailed Tailor Reason */}
            {result.recommendationReason && (
              <div className="text-xs text-stone-600 space-y-1">
                <p className="font-semibold text-black">Why this size fits you best:</p>
                <p>{result.recommendationReason}</p>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                onClick={() => {
                  onApplySize(result.recommendedSize);
                  onClose();
                }}
                className="flex-1 py-3 bg-[#121214] text-white hover:bg-black text-xs uppercase tracking-widest font-semibold flex items-center justify-center space-x-2"
              >
                <Check className="w-4 h-4 text-emerald-400" />
                <span>Select Size {result.recommendedSize} & Return to Item</span>
              </button>

              <button
                onClick={() => setResult(null)}
                className="py-3 px-4 bg-stone-200 hover:bg-stone-300 text-stone-800 text-xs uppercase tracking-wider font-medium"
              >
                Recalculate
              </button>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
