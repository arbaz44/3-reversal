import { GannPivotLevels } from '../utils/gannCalculations';
import { Layers, ArrowUp, ArrowDown, Minus } from 'lucide-react';

interface PivotLevelsProps {
  levels: GannPivotLevels;
  todayOpen: number;
}

export default function PivotLevels({ levels, todayOpen }: PivotLevelsProps) {
  const allLevels = [
    { label: 'Extreme Buy', value: levels.extremeBuy, type: 'extreme-buy' },
    { label: 'Resistance 3', value: levels.resistance3, type: 'resistance' },
    { label: 'Strong Buy', value: levels.strongBuy, type: 'strong-buy' },
    { label: 'Resistance 2', value: levels.resistance2, type: 'resistance' },
    { label: 'Buy Above', value: levels.buyAbove, type: 'buy' },
    { label: 'Resistance 1', value: levels.resistance1, type: 'resistance' },
    { label: '🎯 PIVOT', value: levels.pivot, type: 'pivot' },
    { label: 'Support 1', value: levels.support1, type: 'support' },
    { label: 'Sell Below', value: levels.sellBelow, type: 'sell' },
    { label: 'Support 2', value: levels.support2, type: 'support' },
    { label: 'Strong Sell', value: levels.strongSell, type: 'strong-sell' },
    { label: 'Support 3', value: levels.support3, type: 'support' },
    { label: 'Extreme Sell', value: levels.extremeSell, type: 'extreme-sell' },
  ].sort((a, b) => b.value - a.value);

  const getRowStyle = (type: string) => {
    switch (type) {
      case 'extreme-buy': return 'bg-green-500/10 border-green-500/30 text-green-400';
      case 'strong-buy': return 'bg-green-500/8 border-green-500/20 text-green-400';
      case 'buy': return 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400';
      case 'resistance': return 'bg-orange-500/8 border-orange-500/20 text-orange-400';
      case 'pivot': return 'bg-amber-500/15 border-amber-500/40 text-amber-400';
      case 'support': return 'bg-blue-500/8 border-blue-500/20 text-blue-400';
      case 'sell': return 'bg-red-500/10 border-red-500/30 text-red-400';
      case 'strong-sell': return 'bg-red-500/8 border-red-500/20 text-red-400';
      case 'extreme-sell': return 'bg-red-500/10 border-red-500/30 text-red-400';
      default: return 'bg-gray-800/50 border-gray-700/30 text-gray-400';
    }
  };

  const getIcon = (type: string) => {
    if (['extreme-buy', 'strong-buy', 'buy', 'resistance'].includes(type))
      return <ArrowUp className="w-3.5 h-3.5" />;
    if (['extreme-sell', 'strong-sell', 'sell', 'support'].includes(type))
      return <ArrowDown className="w-3.5 h-3.5" />;
    return <Minus className="w-3.5 h-3.5" />;
  };

  return (
    <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-2xl p-6 border border-gray-700/50 shadow-2xl">
      <div className="flex items-center gap-3 mb-5">
        <div className="p-2.5 bg-purple-500/20 rounded-xl">
          <Layers className="w-6 h-6 text-purple-400" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-white">Gann Pivot Levels</h2>
          <p className="text-gray-400 text-sm">Support, Resistance & Action Levels</p>
        </div>
      </div>

      {/* Today's Open marker */}
      <div className="mb-4 bg-cyan-500/10 border border-cyan-500/30 rounded-xl px-4 py-2.5 flex items-center justify-between">
        <span className="text-cyan-400 font-medium text-sm">📍 Today's Open</span>
        <span className="text-cyan-300 font-bold text-lg">{todayOpen.toFixed(2)}</span>
      </div>

      <div className="space-y-1.5 max-h-[500px] overflow-y-auto pr-1 custom-scrollbar">
        {allLevels.map((level, idx) => {
          const isOpenNear = Math.abs(todayOpen - level.value) < (allLevels[0].value - allLevels[allLevels.length - 1].value) * 0.01;
          return (
            <div
              key={idx}
              className={`flex items-center justify-between px-4 py-2.5 rounded-xl border transition-all hover:scale-[1.01] ${getRowStyle(level.type)} ${isOpenNear ? 'ring-2 ring-cyan-400/50' : ''}`}
            >
              <div className="flex items-center gap-2">
                {getIcon(level.type)}
                <span className="font-medium text-sm">{level.label}</span>
              </div>
              <span className="font-bold text-base tabular-nums">{level.value.toFixed(2)}</span>
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="mt-4 grid grid-cols-3 gap-2 text-xs">
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-green-500"></div>
          <span className="text-gray-400">Buy Zones</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-amber-500"></div>
          <span className="text-gray-400">Pivot</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500"></div>
          <span className="text-gray-400">Sell Zones</span>
        </div>
      </div>
    </div>
  );
}
