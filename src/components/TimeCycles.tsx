import { getGannTimeCycles } from '../utils/gannCalculations';
import { Clock, Timer } from 'lucide-react';

export default function TimeCycles() {
  const cycles = getGannTimeCycles();

  const getTimeColor = (idx: number) => {
    if (idx === 0 || idx === 2) return 'border-green-500/30 bg-green-500/5';
    if (idx === 4 || idx === 8) return 'border-red-500/30 bg-red-500/5';
    if (idx === 5 || idx === 7) return 'border-amber-500/30 bg-amber-500/5';
    return 'border-gray-700/30 bg-gray-800/30';
  };

  const getTimeBadge = (idx: number) => {
    if (idx === 0) return { label: 'OPEN', color: 'bg-green-500/20 text-green-400' };
    if (idx === 2) return { label: 'KEY', color: 'bg-emerald-500/20 text-emerald-400' };
    if (idx === 4) return { label: 'REVERSAL', color: 'bg-red-500/20 text-red-400' };
    if (idx === 7) return { label: 'POWER', color: 'bg-amber-500/20 text-amber-400' };
    if (idx === 8) return { label: 'REVERSAL', color: 'bg-red-500/20 text-red-400' };
    if (idx === 9) return { label: 'CLOSE', color: 'bg-purple-500/20 text-purple-400' };
    return null;
  };

  return (
    <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-2xl p-6 border border-gray-700/50 shadow-2xl">
      <div className="flex items-center gap-3 mb-5">
        <div className="p-2.5 bg-teal-500/20 rounded-xl">
          <Clock className="w-6 h-6 text-teal-400" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-white">Gann Time Cycles</h2>
          <p className="text-gray-400 text-sm">Key intraday time zones for reversals</p>
        </div>
      </div>

      <div className="space-y-2">
        {cycles.map((cycle, idx) => {
          const badge = getTimeBadge(idx);
          const time = cycle.split(' - ')[0];
          const desc = cycle.split(' - ')[1];
          return (
            <div
              key={idx}
              className={`flex items-center gap-3 p-3 rounded-xl border transition-all hover:scale-[1.01] ${getTimeColor(idx)}`}
            >
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gray-800/80 flex-shrink-0">
                <Timer className="w-4 h-4 text-teal-400" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-white font-bold text-sm">{time}</span>
                  {badge && (
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${badge.color}`}>
                      {badge.label}
                    </span>
                  )}
                </div>
                <p className="text-gray-400 text-xs mt-0.5 truncate">{desc}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-4 bg-gray-800/40 rounded-xl p-3 border border-gray-700/30">
        <p className="text-gray-400 text-xs leading-relaxed">
          ⏰ <span className="text-gray-300 font-medium">Indian Market Timings (NSE/BSE).</span>{' '}
          Key reversal windows: 12:00 PM and 3:00 PM. Power hour begins at 2:30 PM.
        </p>
      </div>
    </div>
  );
}
