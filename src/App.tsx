import { useState } from 'react';
import InputPanel from './components/InputPanel';
import SignalPanel from './components/SignalPanel';
import PivotLevels from './components/PivotLevels';
import SquareOf9 from './components/SquareOf9';
import ReversalPanel from './components/ReversalPanel';
import LevelChart from './components/LevelChart';
import TimeCycles from './components/TimeCycles';
import GannAnglesPanel from './components/GannAngles';
import {
  GannInput,
  GannPivotLevels,
  GannSquare9Level,
  GannSignal,
  GannReversalPoint,
  calculateGannPivots,
  calculateSquareOf9,
  generateSignal,
  calculateReversals,
} from './utils/gannCalculations';
import { Activity, TrendingUp, BarChart3, RotateCcw, Grid3x3, Compass, Clock } from 'lucide-react';

type TabId = 'signal' | 'levels' | 'chart' | 'reversals' | 'sq9' | 'angles' | 'time';

const tabs: { id: TabId; label: string; icon: React.ReactNode }[] = [
  { id: 'signal', label: 'Signal', icon: <TrendingUp className="w-4 h-4" /> },
  { id: 'levels', label: 'Levels', icon: <BarChart3 className="w-4 h-4" /> },
  { id: 'chart', label: 'Chart', icon: <Activity className="w-4 h-4" /> },
  { id: 'reversals', label: 'Reversals', icon: <RotateCcw className="w-4 h-4" /> },
  { id: 'sq9', label: 'Square 9', icon: <Grid3x3 className="w-4 h-4" /> },
  { id: 'angles', label: 'Angles', icon: <Compass className="w-4 h-4" /> },
  { id: 'time', label: 'Time', icon: <Clock className="w-4 h-4" /> },
];

export default function App() {
  const [input, setInput] = useState<GannInput | null>(null);
  const [pivots, setPivots] = useState<GannPivotLevels | null>(null);
  const [sq9Levels, setSq9Levels] = useState<GannSquare9Level[]>([]);
  const [signal, setSignal] = useState<GannSignal | null>(null);
  const [reversals, setReversals] = useState<GannReversalPoint[]>([]);
  const [activeTab, setActiveTab] = useState<TabId>('signal');
  const [calculated, setCalculated] = useState(false);

  const handleCalculate = (gannInput: GannInput) => {
    setInput(gannInput);
    setPivots(calculateGannPivots(gannInput));
    setSq9Levels(calculateSquareOf9(gannInput.prevClose));
    setSignal(generateSignal(gannInput));
    setReversals(calculateReversals(gannInput));
    setCalculated(true);
    setActiveTab('signal');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-black text-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-gray-950/80 backdrop-blur-xl border-b border-gray-800/50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="p-2.5 bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl shadow-lg shadow-amber-500/20">
                  <Activity className="w-6 h-6 text-white" />
                </div>
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-gray-950 animate-pulse"></div>
              </div>
              <div>
                <h1 className="text-xl md:text-2xl font-black bg-gradient-to-r from-amber-400 via-orange-400 to-red-400 bg-clip-text text-transparent">
                  W.D. GANN CALCULATOR
                </h1>
                <p className="text-gray-500 text-xs font-medium tracking-wider">INTRADAY BUY / SELL SIGNALS & REVERSALS</p>
              </div>
            </div>
            <div className="hidden md:flex items-center gap-2 text-xs">
              <span className="px-3 py-1.5 bg-gray-800/80 rounded-lg border border-gray-700/50 text-gray-400">
                📊 Gann Theory Based
              </span>
              <span className="px-3 py-1.5 bg-green-500/10 rounded-lg border border-green-500/30 text-green-400 font-medium">
                ● Live Calculator
              </span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Sidebar - Input */}
          <div className="lg:col-span-4 space-y-6">
            <InputPanel onCalculate={handleCalculate} />

            {/* Quick Summary Card */}
            {calculated && input && pivots && signal && (
              <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-2xl p-5 border border-gray-700/50 shadow-2xl">
                <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">Quick Summary</h3>

                <div className="space-y-3">
                  {/* Signal */}
                  <div className={`flex items-center justify-between p-3 rounded-xl ${
                    signal.type === 'BUY' ? 'bg-green-500/10 border border-green-500/30' :
                    signal.type === 'SELL' ? 'bg-red-500/10 border border-red-500/30' :
                    'bg-yellow-500/10 border border-yellow-500/30'
                  }`}>
                    <span className="text-sm font-medium text-gray-300">Signal</span>
                    <span className={`text-lg font-black ${
                      signal.type === 'BUY' ? 'text-green-400' :
                      signal.type === 'SELL' ? 'text-red-400' :
                      'text-yellow-400'
                    }`}>
                      {signal.type} ({signal.strength})
                    </span>
                  </div>

                  {/* Key Levels */}
                  <div className="grid grid-cols-2 gap-2">
                    <div className="bg-gray-800/40 rounded-xl p-3 border border-gray-700/30 text-center">
                      <div className="text-[10px] text-gray-500 uppercase tracking-wider">Pivot</div>
                      <div className="text-lg font-bold text-amber-400">{pivots.pivot.toFixed(2)}</div>
                    </div>
                    <div className="bg-gray-800/40 rounded-xl p-3 border border-gray-700/30 text-center">
                      <div className="text-[10px] text-gray-500 uppercase tracking-wider">Range</div>
                      <div className="text-lg font-bold text-cyan-400">{(input.prevHigh - input.prevLow).toFixed(2)}</div>
                    </div>
                    <div className="bg-green-500/5 rounded-xl p-3 border border-green-500/20 text-center">
                      <div className="text-[10px] text-gray-500 uppercase tracking-wider">Buy Above</div>
                      <div className="text-lg font-bold text-green-400">{pivots.buyAbove.toFixed(2)}</div>
                    </div>
                    <div className="bg-red-500/5 rounded-xl p-3 border border-red-500/20 text-center">
                      <div className="text-[10px] text-gray-500 uppercase tracking-wider">Sell Below</div>
                      <div className="text-lg font-bold text-red-400">{pivots.sellBelow.toFixed(2)}</div>
                    </div>
                  </div>

                  {/* Position relative to pivot */}
                  <div className="bg-gray-800/30 rounded-xl p-3 border border-gray-700/20">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-gray-500">Open vs Pivot</span>
                      <span className={`text-xs font-bold ${input.todayOpen >= pivots.pivot ? 'text-green-400' : 'text-red-400'}`}>
                        {input.todayOpen >= pivots.pivot ? '▲ ABOVE' : '▼ BELOW'} ({((input.todayOpen - pivots.pivot) / pivots.pivot * 100).toFixed(2)}%)
                      </span>
                    </div>
                    <div className="w-full bg-gray-700/50 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full transition-all ${input.todayOpen >= pivots.pivot ? 'bg-green-500' : 'bg-red-500'}`}
                        style={{
                          width: `${Math.min(100, Math.abs((input.todayOpen - pivots.pivot) / (input.prevHigh - input.prevLow) * 100))}%`
                        }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Time Cycles - always visible */}
            <div className="hidden lg:block">
              <TimeCycles />
            </div>
          </div>

          {/* Right Content Area */}
          <div className="lg:col-span-8">
            {!calculated ? (
              /* Welcome Screen */
              <div className="flex flex-col items-center justify-center min-h-[600px] text-center">
                <div className="relative mb-8">
                  <div className="w-24 h-24 bg-gradient-to-br from-amber-500/20 to-orange-500/20 rounded-3xl flex items-center justify-center border border-amber-500/30">
                    <Activity className="w-12 h-12 text-amber-400" />
                  </div>
                  <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center shadow-lg">
                    <TrendingUp className="w-4 h-4 text-white" />
                  </div>
                </div>
                <h2 className="text-3xl font-black text-white mb-3">W.D. Gann Intraday Calculator</h2>
                <p className="text-gray-400 max-w-md mb-8 leading-relaxed">
                  Enter previous day's High, Low, Close and today's Open to calculate Gann levels,
                  buy/sell signals, reversal points, and Square of 9 levels.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-lg">
                  <div className="bg-gray-800/40 rounded-xl p-4 border border-gray-700/30 text-center">
                    <div className="text-2xl mb-2">📊</div>
                    <div className="text-sm font-bold text-white">Pivot Levels</div>
                    <div className="text-xs text-gray-500 mt-1">S1-S3 & R1-R3</div>
                  </div>
                  <div className="bg-gray-800/40 rounded-xl p-4 border border-gray-700/30 text-center">
                    <div className="text-2xl mb-2">🎯</div>
                    <div className="text-sm font-bold text-white">Buy/Sell Signals</div>
                    <div className="text-xs text-gray-500 mt-1">With Targets & SL</div>
                  </div>
                  <div className="bg-gray-800/40 rounded-xl p-4 border border-gray-700/30 text-center">
                    <div className="text-2xl mb-2">🔄</div>
                    <div className="text-sm font-bold text-white">Reversals</div>
                    <div className="text-xs text-gray-500 mt-1">Key turning points</div>
                  </div>
                </div>

                <div className="mt-8 bg-amber-500/10 border border-amber-500/30 rounded-xl px-6 py-3">
                  <p className="text-amber-400 text-sm font-medium">👈 Enter price data in the left panel to begin</p>
                </div>
              </div>
            ) : (
              <>
                {/* Tabs */}
                <div className="flex flex-wrap gap-1.5 mb-6 bg-gray-800/40 p-1.5 rounded-xl border border-gray-700/30">
                  {tabs.map(tab => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                        activeTab === tab.id
                          ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-gray-900 shadow-lg shadow-amber-500/20'
                          : 'text-gray-400 hover:text-white hover:bg-gray-700/50'
                      }`}
                    >
                      {tab.icon}
                      <span className="hidden sm:inline">{tab.label}</span>
                    </button>
                  ))}
                </div>

                {/* Tab Content */}
                <div className="space-y-6">
                  {activeTab === 'signal' && signal && (
                    <SignalPanel signal={signal} />
                  )}
                  {activeTab === 'levels' && pivots && input && (
                    <PivotLevels levels={pivots} todayOpen={input.todayOpen} />
                  )}
                  {activeTab === 'chart' && pivots && input && (
                    <LevelChart levels={pivots} todayOpen={input.todayOpen} />
                  )}
                  {activeTab === 'reversals' && input && (
                    <ReversalPanel reversals={reversals} todayOpen={input.todayOpen} />
                  )}
                  {activeTab === 'sq9' && input && (
                    <SquareOf9 levels={sq9Levels} basePrice={input.prevClose} />
                  )}
                  {activeTab === 'angles' && input && (
                    <GannAnglesPanel basePrice={input.prevLow} range={input.prevHigh - input.prevLow} />
                  )}
                  {activeTab === 'time' && (
                    <div className="lg:hidden">
                      <TimeCycles />
                    </div>
                  )}
                  {activeTab === 'time' && (
                    <div className="hidden lg:block">
                      <TimeCycles />
                    </div>
                  )}
                </div>

                {/* Trading Rules Footer */}
                <div className="mt-8 bg-gradient-to-r from-gray-800/40 via-gray-800/60 to-gray-800/40 rounded-2xl p-6 border border-gray-700/30">
                  <h3 className="text-lg font-bold text-white mb-4">📜 W.D. Gann Trading Rules</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                    <div className="flex items-start gap-2">
                      <span className="text-amber-400 font-bold mt-0.5">1.</span>
                      <p className="text-gray-400"><span className="text-gray-300 font-medium">Buy above Buy Level</span> with target at Strong Buy. StopLoss at Pivot.</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-amber-400 font-bold mt-0.5">2.</span>
                      <p className="text-gray-400"><span className="text-gray-300 font-medium">Sell below Sell Level</span> with target at Strong Sell. StopLoss at Pivot.</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-amber-400 font-bold mt-0.5">3.</span>
                      <p className="text-gray-400"><span className="text-gray-300 font-medium">Pivot is the key level.</span> Above = Bullish bias. Below = Bearish bias.</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-amber-400 font-bold mt-0.5">4.</span>
                      <p className="text-gray-400"><span className="text-gray-300 font-medium">Square of 9:</span> 180° & 360° are strongest reversal levels.</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-amber-400 font-bold mt-0.5">5.</span>
                      <p className="text-gray-400"><span className="text-gray-300 font-medium">1×1 Angle (45°)</span> is the most important. Price above = Bullish.</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-amber-400 font-bold mt-0.5">6.</span>
                      <p className="text-gray-400"><span className="text-gray-300 font-medium">Time cycles:</span> Watch 12 PM and 3 PM for key reversals.</p>
                    </div>
                  </div>
                </div>

                {/* Disclaimer */}
                <div className="mt-4 text-center">
                  <p className="text-gray-600 text-xs">
                    ⚠️ This calculator is for educational purposes only. Trading involves risk. Past performance does not guarantee future results. Always use proper risk management.
                  </p>
                </div>
              </>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
