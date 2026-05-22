import { GannPivotLevels } from '../utils/gannCalculations';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine, Cell } from 'recharts';
import { BarChart3 } from 'lucide-react';

interface LevelChartProps {
  levels: GannPivotLevels;
  todayOpen: number;
}

export default function LevelChart({ levels, todayOpen }: LevelChartProps) {
  const allLevels = [
    { name: 'Ext Sell', value: levels.extremeSell, type: 'sell' },
    { name: 'Str Sell', value: levels.strongSell, type: 'sell' },
    { name: 'S3', value: levels.support3, type: 'support' },
    { name: 'S2', value: levels.support2, type: 'support' },
    { name: 'Sell', value: levels.sellBelow, type: 'sell' },
    { name: 'S1', value: levels.support1, type: 'support' },
    { name: 'PIVOT', value: levels.pivot, type: 'pivot' },
    { name: 'R1', value: levels.resistance1, type: 'resistance' },
    { name: 'Buy', value: levels.buyAbove, type: 'buy' },
    { name: 'R2', value: levels.resistance2, type: 'resistance' },
    { name: 'Str Buy', value: levels.strongBuy, type: 'buy' },
    { name: 'R3', value: levels.resistance3, type: 'resistance' },
    { name: 'Ext Buy', value: levels.extremeBuy, type: 'buy' },
  ].sort((a, b) => a.value - b.value);

  const minVal = Math.min(...allLevels.map(l => l.value), todayOpen);
  const maxVal = Math.max(...allLevels.map(l => l.value), todayOpen);
  const padding = (maxVal - minVal) * 0.05;

  const getColor = (type: string) => {
    switch (type) {
      case 'buy': return '#22c55e';
      case 'sell': return '#ef4444';
      case 'resistance': return '#f97316';
      case 'support': return '#3b82f6';
      case 'pivot': return '#eab308';
      default: return '#6b7280';
    }
  };

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-gray-800 border border-gray-600 rounded-lg px-3 py-2 shadow-xl">
          <p className="text-white font-bold">{data.name}</p>
          <p className="text-amber-400 font-semibold">{data.value.toFixed(2)}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-2xl p-6 border border-gray-700/50 shadow-2xl">
      <div className="flex items-center gap-3 mb-5">
        <div className="p-2.5 bg-cyan-500/20 rounded-xl">
          <BarChart3 className="w-6 h-6 text-cyan-400" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-white">Level Visualization</h2>
          <p className="text-gray-400 text-sm">All Gann levels with today's open marker</p>
        </div>
      </div>

      <div className="h-[350px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={allLevels} layout="vertical" margin={{ top: 5, right: 30, left: 50, bottom: 5 }}>
            <XAxis
              type="number"
              domain={[minVal - padding, maxVal + padding]}
              tick={{ fill: '#9ca3af', fontSize: 11 }}
              tickFormatter={(val: number) => val.toFixed(0)}
            />
            <YAxis
              dataKey="name"
              type="category"
              tick={{ fill: '#9ca3af', fontSize: 11 }}
              width={60}
            />
            <Tooltip content={<CustomTooltip />} />
            <ReferenceLine
              x={todayOpen}
              stroke="#06b6d4"
              strokeWidth={2}
              strokeDasharray="5 5"
              label={{
                value: `Open: ${todayOpen.toFixed(0)}`,
                fill: '#06b6d4',
                fontSize: 12,
                fontWeight: 700,
                position: 'top'
              }}
            />
            <Bar dataKey="value" radius={[0, 6, 6, 0]} barSize={18}>
              {allLevels.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={getColor(entry.type)} fillOpacity={0.8} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap items-center justify-center gap-4 mt-4 text-xs">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded bg-green-500"></div>
          <span className="text-gray-400">Buy Levels</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded bg-red-500"></div>
          <span className="text-gray-400">Sell Levels</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded bg-orange-500"></div>
          <span className="text-gray-400">Resistance</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded bg-blue-500"></div>
          <span className="text-gray-400">Support</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded bg-yellow-500"></div>
          <span className="text-gray-400">Pivot</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-1 border-t-2 border-dashed border-cyan-500"></div>
          <span className="text-gray-400">Today's Open</span>
        </div>
      </div>
    </div>
  );
}
