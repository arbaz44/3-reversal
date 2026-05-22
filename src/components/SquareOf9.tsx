import { GannSquare9Level } from '../utils/gannCalculations';
import { Grid3x3, ArrowUp, ArrowDown } from 'lucide-react';

interface SquareOf9Props {
  levels: GannSquare9Level[];
  basePrice: number;
}

export default function SquareOf9({ levels, basePrice }: SquareOf9Props) {
  const getDegreeColor = (degree: number) => {
    if (degree === 90 || degree === 270) return 'text-amber-400';
    if (degree === 180 || degree === 360) return 'text-red-400';
    return 'text-blue-400';
  };

  const getImportance = (degree: number) => {
    if (degree === 180 || degree === 360) return '🔴 Major';
    if (degree === 90 || degree === 270) return '🟡 Key';
    return '🔵 Minor';
  };

  return (
    <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-2xl p-6 border border-gray-700/50 shadow-2xl">
      <div className="flex items-center gap-3 mb-5">
        <div className="p-2.5 bg-indigo-500/20 rounded-xl">
          <Grid3x3 className="w-6 h-6 text-indigo-400" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-white">Gann Square of 9</h2>
          <p className="text-gray-400 text-sm">Based on Previous Close: <span className="text-indigo-400 font-semibold">{basePrice.toFixed(2)}</span></p>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-gray-700/50">
        {/* Table Header */}
        <div className="grid grid-cols-4 bg-gray-800/80 px-4 py-3 text-xs font-bold text-gray-400 uppercase tracking-wider">
          <div>Degree</div>
          <div className="text-center">Support</div>
          <div className="text-center">Resistance</div>
          <div className="text-right">Priority</div>
        </div>

        {/* Table Body */}
        <div className="divide-y divide-gray-700/30">
          {levels.map((level, idx) => (
            <div
              key={idx}
              className={`grid grid-cols-4 px-4 py-3 items-center transition-colors hover:bg-gray-800/40 ${
                level.degree === 180 || level.degree === 360 ? 'bg-gray-800/30' : ''
              }`}
            >
              <div className={`font-bold ${getDegreeColor(level.degree)}`}>
                {level.label}
              </div>
              <div className="text-center">
                <div className="inline-flex items-center gap-1 text-green-400 font-semibold">
                  <ArrowDown className="w-3 h-3" />
                  {level.support.toFixed(2)}
                </div>
              </div>
              <div className="text-center">
                <div className="inline-flex items-center gap-1 text-red-400 font-semibold">
                  <ArrowUp className="w-3 h-3" />
                  {level.resistance.toFixed(2)}
                </div>
              </div>
              <div className="text-right text-xs">
                {getImportance(level.degree)}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 bg-gray-800/40 rounded-xl p-3 border border-gray-700/30">
        <p className="text-gray-400 text-xs leading-relaxed">
          💡 <span className="text-gray-300 font-medium">Tip:</span> 180° and 360° levels are the strongest reversal points.
          90° and 270° levels act as intermediate support/resistance.
        </p>
      </div>
    </div>
  );
}
