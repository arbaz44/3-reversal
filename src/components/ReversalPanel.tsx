import { GannReversalPoint } from '../utils/gannCalculations';
import { RotateCcw, AlertTriangle, CheckCircle, Info } from 'lucide-react';

interface ReversalPanelProps {
  reversals: GannReversalPoint[];
  todayOpen: number;
}

export default function ReversalPanel({ reversals, todayOpen }: ReversalPanelProps) {
  const getProbIcon = (prob: string) => {
    if (prob === 'HIGH') return <AlertTriangle className="w-4 h-4 text-red-400" />;
    if (prob === 'MEDIUM') return <CheckCircle className="w-4 h-4 text-yellow-400" />;
    return <Info className="w-4 h-4 text-blue-400" />;
  };

  const getProbBadge = (prob: string) => {
    if (prob === 'HIGH') return 'bg-red-500/20 text-red-400 border-red-500/30';
    if (prob === 'MEDIUM') return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
    return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
  };

  // Separate bullish and bearish reversals
  const bullishReversals = reversals.filter(r => r.type === 'BULLISH_REVERSAL');
  const bearishReversals = reversals.filter(r => r.type === 'BEARISH_REVERSAL');

  // Find nearest reversal levels
  const nearestBullish = bullishReversals
    .filter(r => r.level < todayOpen)
    .sort((a, b) => b.level - a.level)[0];
  const nearestBearish = bearishReversals
    .filter(r => r.level > todayOpen)
    .sort((a, b) => a.level - b.level)[0];

  return (
    <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-2xl p-6 border border-gray-700/50 shadow-2xl">
      <div className="flex items-center gap-3 mb-5">
        <div className="p-2.5 bg-rose-500/20 rounded-xl">
          <RotateCcw className="w-6 h-6 text-rose-400" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-white">Reversal Points</h2>
          <p className="text-gray-400 text-sm">Key levels where price may reverse direction</p>
        </div>
      </div>

      {/* Nearest Reversals Highlight */}
      <div className="grid grid-cols-2 gap-3 mb-5">
        <div className="bg-green-900/20 border border-green-500/30 rounded-xl p-4">
          <div className="text-xs text-green-400 font-medium mb-1 uppercase tracking-wider">Nearest Bullish Reversal ↗</div>
          <div className="text-2xl font-black text-green-400">
            {nearestBullish ? nearestBullish.level.toFixed(2) : 'N/A'}
          </div>
          <div className="text-xs text-gray-400 mt-1">
            {nearestBullish ? `${(((todayOpen - nearestBullish.level) / todayOpen) * 100).toFixed(2)}% below open` : '—'}
          </div>
        </div>
        <div className="bg-red-900/20 border border-red-500/30 rounded-xl p-4">
          <div className="text-xs text-red-400 font-medium mb-1 uppercase tracking-wider">Nearest Bearish Reversal ↘</div>
          <div className="text-2xl font-black text-red-400">
            {nearestBearish ? nearestBearish.level.toFixed(2) : 'N/A'}
          </div>
          <div className="text-xs text-gray-400 mt-1">
            {nearestBearish ? `${(((nearestBearish.level - todayOpen) / todayOpen) * 100).toFixed(2)}% above open` : '—'}
          </div>
        </div>
      </div>

      {/* All Reversal Points */}
      <div className="space-y-2 max-h-[400px] overflow-y-auto pr-1 custom-scrollbar">
        {reversals.map((rev, idx) => {
          const isBullish = rev.type === 'BULLISH_REVERSAL';
          const isNearest = (nearestBullish && rev.level === nearestBullish.level) || 
                           (nearestBearish && rev.level === nearestBearish.level);
          return (
            <div
              key={idx}
              className={`p-3.5 rounded-xl border transition-all hover:scale-[1.01] ${
                isBullish
                  ? 'bg-green-900/10 border-green-500/20'
                  : 'bg-red-900/10 border-red-500/20'
              } ${isNearest ? 'ring-2 ring-amber-400/40' : ''}`}
            >
              <div className="flex items-start justify-between mb-1.5">
                <div className="flex items-center gap-2">
                  <span className={`text-lg font-bold ${isBullish ? 'text-green-400' : 'text-red-400'}`}>
                    {rev.level.toFixed(2)}
                  </span>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${isBullish ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                    {isBullish ? '↗ BULLISH' : '↘ BEARISH'}
                  </span>
                  {isNearest && (
                    <span className="text-xs px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-400 font-medium animate-pulse">
                      ⭐ NEAREST
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-1.5">
                  {getProbIcon(rev.probability)}
                  <span className={`text-xs px-2 py-0.5 rounded-full border font-medium ${getProbBadge(rev.probability)}`}>
                    {rev.probability}
                  </span>
                </div>
              </div>
              <p className="text-gray-400 text-xs leading-relaxed">{rev.description}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
