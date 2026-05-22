import { GannAngle, calculateGannAngles } from '../utils/gannCalculations';
import { Compass } from 'lucide-react';

interface GannAnglesProps {
  basePrice: number;
  range: number;
}

export default function GannAnglesPanel({ basePrice, range }: GannAnglesProps) {
  const angles: GannAngle[] = calculateGannAngles(basePrice, range);

  const getAngleImportance = (angle: string) => {
    if (angle === '1×1') return { label: '⭐ Most Important', color: 'text-amber-400 bg-amber-500/10 border-amber-500/30' };
    if (angle === '1×2' || angle === '2×1') return { label: 'Important', color: 'text-blue-400 bg-blue-500/10 border-blue-500/30' };
    return { label: 'Standard', color: 'text-gray-400 bg-gray-500/10 border-gray-500/30' };
  };

  return (
    <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-2xl p-6 border border-gray-700/50 shadow-2xl">
      <div className="flex items-center gap-3 mb-5">
        <div className="p-2.5 bg-orange-500/20 rounded-xl">
          <Compass className="w-6 h-6 text-orange-400" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-white">Gann Angles</h2>
          <p className="text-gray-400 text-sm">Price-Time relationship angles from low</p>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-gray-700/50">
        <div className="grid grid-cols-4 bg-gray-800/80 px-4 py-3 text-xs font-bold text-gray-400 uppercase tracking-wider">
          <div>Angle</div>
          <div className="text-center">Price Level</div>
          <div className="text-center">Priority</div>
          <div className="text-right">Description</div>
        </div>

        <div className="divide-y divide-gray-700/30">
          {angles.map((angle, idx) => {
            const importance = getAngleImportance(angle.angle);
            return (
              <div
                key={idx}
                className={`grid grid-cols-4 px-4 py-3 items-center transition-colors hover:bg-gray-800/40 ${
                  angle.angle === '1×1' ? 'bg-amber-500/5' : ''
                }`}
              >
                <div className="font-bold text-white">{angle.angle}</div>
                <div className="text-center font-semibold text-cyan-400">{angle.value.toFixed(2)}</div>
                <div className="text-center">
                  <span className={`text-xs px-2 py-1 rounded-full border ${importance.color}`}>
                    {importance.label}
                  </span>
                </div>
                <div className="text-right text-xs text-gray-400">{angle.description}</div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-4 bg-gray-800/40 rounded-xl p-3 border border-gray-700/30">
        <p className="text-gray-400 text-xs leading-relaxed">
          📐 <span className="text-gray-300 font-medium">1×1 (45°) is the key angle.</span>{' '}
          Price above 1×1 = Bullish. Price below 1×1 = Bearish. This is Gann's most powerful rule.
        </p>
      </div>
    </div>
  );
}
