import { GannSignal } from '../utils/gannCalculations';
import { ArrowUpCircle, ArrowDownCircle, MinusCircle, Target, Shield, RotateCcw, Zap } from 'lucide-react';

interface SignalPanelProps {
  signal: GannSignal;
}

export default function SignalPanel({ signal }: SignalPanelProps) {
  const isBuy = signal.type === 'BUY';
  const isSell = signal.type === 'SELL';

  const bgGradient = isBuy
    ? 'from-green-900/40 via-green-800/20 to-emerald-900/30'
    : isSell
    ? 'from-red-900/40 via-red-800/20 to-rose-900/30'
    : 'from-yellow-900/40 via-yellow-800/20 to-amber-900/30';

  const borderColor = isBuy
    ? 'border-green-500/40'
    : isSell
    ? 'border-red-500/40'
    : 'border-yellow-500/40';

  const signalBg = isBuy
    ? 'bg-green-500'
    : isSell
    ? 'bg-red-500'
    : 'bg-yellow-500';

  const strengthBadge = signal.strength === 'STRONG'
    ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
    : signal.strength === 'MODERATE'
    ? 'bg-blue-500/20 text-blue-400 border-blue-500/30'
    : 'bg-gray-500/20 text-gray-400 border-gray-500/30';

  const SignalIcon = isBuy ? ArrowUpCircle : isSell ? ArrowDownCircle : MinusCircle;

  return (
    <div className={`bg-gradient-to-br ${bgGradient} rounded-2xl p-6 border ${borderColor} shadow-2xl`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <div className={`p-3 ${signalBg} rounded-xl shadow-lg animate-pulse`}>
            <SignalIcon className="w-8 h-8 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-2xl font-black text-white">{signal.type} SIGNAL</h2>
              <Zap className="w-5 h-5 text-amber-400" />
            </div>
            <span className={`inline-block mt-1 px-3 py-0.5 text-xs font-bold rounded-full border ${strengthBadge}`}>
              {signal.strength} SIGNAL
            </span>
          </div>
        </div>
      </div>

      {/* Message */}
      <div className="bg-gray-800/60 rounded-xl p-4 mb-5 border border-gray-700/50">
        <p className="text-gray-200 text-sm leading-relaxed">{signal.message}</p>
      </div>

      {/* Key Levels */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-gray-800/40 rounded-xl p-4 border border-gray-700/30">
          <div className="flex items-center gap-2 mb-1">
            <Target className="w-4 h-4 text-blue-400" />
            <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">Entry Price</span>
          </div>
          <p className="text-xl font-bold text-white">{signal.entryPrice.toFixed(2)}</p>
        </div>
        <div className="bg-gray-800/40 rounded-xl p-4 border border-gray-700/30">
          <div className="flex items-center gap-2 mb-1">
            <Target className="w-4 h-4 text-green-400" />
            <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">Target Price</span>
          </div>
          <p className="text-xl font-bold text-green-400">{signal.targetPrice.toFixed(2)}</p>
        </div>
        <div className="bg-gray-800/40 rounded-xl p-4 border border-gray-700/30">
          <div className="flex items-center gap-2 mb-1">
            <Shield className="w-4 h-4 text-red-400" />
            <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">Stop Loss</span>
          </div>
          <p className="text-xl font-bold text-red-400">{signal.stopLoss.toFixed(2)}</p>
        </div>
        <div className="bg-gray-800/40 rounded-xl p-4 border border-gray-700/30">
          <div className="flex items-center gap-2 mb-1">
            <RotateCcw className="w-4 h-4 text-amber-400" />
            <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">Reversal At</span>
          </div>
          <p className="text-xl font-bold text-amber-400">{signal.reversalLevel.toFixed(2)}</p>
        </div>
      </div>

      {/* Risk Reward */}
      <div className="mt-4 flex items-center justify-center gap-2 bg-gray-800/60 rounded-xl py-3 border border-gray-700/30">
        <span className="text-gray-400 text-sm font-medium">Risk : Reward Ratio</span>
        <span className="text-lg font-black text-amber-400">{signal.riskReward}</span>
      </div>
    </div>
  );
}
