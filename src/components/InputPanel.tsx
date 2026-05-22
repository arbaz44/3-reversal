import { useState } from 'react';
import { GannInput } from '../utils/gannCalculations';
import { Calculator, TrendingUp, TrendingDown, BarChart3, Target } from 'lucide-react';

interface InputPanelProps {
  onCalculate: (input: GannInput) => void;
}

export default function InputPanel({ onCalculate }: InputPanelProps) {
  const [prevHigh, setPrevHigh] = useState<string>('');
  const [prevLow, setPrevLow] = useState<string>('');
  const [prevClose, setPrevClose] = useState<string>('');
  const [todayOpen, setTodayOpen] = useState<string>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const h = parseFloat(prevHigh);
    const l = parseFloat(prevLow);
    const c = parseFloat(prevClose);
    const o = parseFloat(todayOpen);

    if (isNaN(h) || isNaN(l) || isNaN(c) || isNaN(o)) return;
    if (h <= l) return;

    onCalculate({ prevHigh: h, prevLow: l, prevClose: c, todayOpen: o });
  };

  const loadSample = () => {
    setPrevHigh('22500');
    setPrevLow('22150');
    setPrevClose('22380');
    setTodayOpen('22420');
  };

  return (
    <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-2xl p-6 border border-gray-700/50 shadow-2xl">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2.5 bg-amber-500/20 rounded-xl">
          <Calculator className="w-6 h-6 text-amber-400" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-white">Price Input</h2>
          <p className="text-gray-400 text-sm">Enter previous day's data & today's open</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-green-400 mb-1.5">
              <TrendingUp className="w-4 h-4" /> Previous High
            </label>
            <input
              type="number"
              step="0.01"
              value={prevHigh}
              onChange={e => setPrevHigh(e.target.value)}
              placeholder="e.g. 22500"
              className="w-full px-4 py-3 bg-gray-800/80 border border-gray-600/50 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500/50 transition-all"
              required
            />
          </div>
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-red-400 mb-1.5">
              <TrendingDown className="w-4 h-4" /> Previous Low
            </label>
            <input
              type="number"
              step="0.01"
              value={prevLow}
              onChange={e => setPrevLow(e.target.value)}
              placeholder="e.g. 22150"
              className="w-full px-4 py-3 bg-gray-800/80 border border-gray-600/50 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500/50 transition-all"
              required
            />
          </div>
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-blue-400 mb-1.5">
              <BarChart3 className="w-4 h-4" /> Previous Close
            </label>
            <input
              type="number"
              step="0.01"
              value={prevClose}
              onChange={e => setPrevClose(e.target.value)}
              placeholder="e.g. 22380"
              className="w-full px-4 py-3 bg-gray-800/80 border border-gray-600/50 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all"
              required
            />
          </div>
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-amber-400 mb-1.5">
              <Target className="w-4 h-4" /> Today's Open
            </label>
            <input
              type="number"
              step="0.01"
              value={todayOpen}
              onChange={e => setTodayOpen(e.target.value)}
              placeholder="e.g. 22420"
              className="w-full px-4 py-3 bg-gray-800/80 border border-gray-600/50 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500/50 transition-all"
              required
            />
          </div>
        </div>

        <div className="flex gap-3 pt-2">
          <button
            type="submit"
            className="flex-1 py-3.5 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-gray-900 font-bold rounded-xl transition-all transform hover:scale-[1.02] active:scale-95 shadow-lg shadow-amber-500/25"
          >
            ⚡ Calculate Gann Levels
          </button>
          <button
            type="button"
            onClick={loadSample}
            className="px-5 py-3.5 bg-gray-700/50 hover:bg-gray-600/50 text-gray-300 font-medium rounded-xl border border-gray-600/50 transition-all"
          >
            Sample
          </button>
        </div>
      </form>
    </div>
  );
}
