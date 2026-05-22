// W.D. Gann Intraday Calculation Utilities

export interface GannInput {
  prevHigh: number;
  prevLow: number;
  prevClose: number;
  todayOpen: number;
}

export interface GannPivotLevels {
  pivot: number;
  buyAbove: number;
  sellBelow: number;
  strongBuy: number;
  strongSell: number;
  extremeBuy: number;
  extremeSell: number;
  stopLossBuy: number;
  stopLossSell: number;
  resistance1: number;
  resistance2: number;
  resistance3: number;
  support1: number;
  support2: number;
  support3: number;
}

export interface GannSquare9Level {
  degree: number;
  resistance: number;
  support: number;
  label: string;
}

export interface GannSignal {
  type: 'BUY' | 'SELL' | 'NEUTRAL';
  strength: 'STRONG' | 'MODERATE' | 'WEAK';
  message: string;
  entryPrice: number;
  targetPrice: number;
  stopLoss: number;
  reversalLevel: number;
  riskReward: string;
}

export interface GannReversalPoint {
  level: number;
  type: 'BULLISH_REVERSAL' | 'BEARISH_REVERSAL';
  description: string;
  probability: 'HIGH' | 'MEDIUM' | 'LOW';
}

// Calculate Gann Pivot Levels
export function calculateGannPivots(input: GannInput): GannPivotLevels {
  const { prevHigh, prevLow, prevClose } = input;
  const range = prevHigh - prevLow;

  // Gann Pivot Point
  const pivot = (prevHigh + prevLow + prevClose) / 3;

  // Buy/Sell Levels
  const buyAbove = 2 * pivot - prevLow;
  const sellBelow = 2 * pivot - prevHigh;

  // Strong Buy/Sell
  const strongBuy = pivot + range;
  const strongSell = pivot - range;

  // Extreme Buy/Sell
  const extremeBuy = buyAbove + range;
  const extremeSell = sellBelow - range;

  // Resistance Levels
  const resistance1 = 2 * pivot - prevLow;
  const resistance2 = pivot + (prevHigh - prevLow);
  const resistance3 = prevHigh + 2 * (pivot - prevLow);

  // Support Levels
  const support1 = 2 * pivot - prevHigh;
  const support2 = pivot - (prevHigh - prevLow);
  const support3 = prevLow - 2 * (prevHigh - pivot);

  // Stop Loss Levels
  const stopLossBuy = sellBelow;
  const stopLossSell = buyAbove;

  return {
    pivot: round(pivot),
    buyAbove: round(buyAbove),
    sellBelow: round(sellBelow),
    strongBuy: round(strongBuy),
    strongSell: round(strongSell),
    extremeBuy: round(extremeBuy),
    extremeSell: round(extremeSell),
    stopLossBuy: round(stopLossBuy),
    stopLossSell: round(stopLossSell),
    resistance1: round(resistance1),
    resistance2: round(resistance2),
    resistance3: round(resistance3),
    support1: round(support1),
    support2: round(support2),
    support3: round(support3),
  };
}

// Calculate Gann Square of 9 Levels
export function calculateSquareOf9(price: number): GannSquare9Level[] {
  const sqrtPrice = Math.sqrt(price);
  const levels: GannSquare9Level[] = [];

  const degrees = [
    { deg: 45, label: '45°' },
    { deg: 90, label: '90°' },
    { deg: 120, label: '120°' },
    { deg: 135, label: '135°' },
    { deg: 180, label: '180°' },
    { deg: 225, label: '225°' },
    { deg: 270, label: '270°' },
    { deg: 315, label: '315°' },
    { deg: 360, label: '360°' },
  ];

  for (const { deg, label } of degrees) {
    const increment = (deg / 360) * 2;

    const resistanceSqrt = sqrtPrice + increment;
    const supportSqrt = sqrtPrice - increment;

    levels.push({
      degree: deg,
      resistance: round(resistanceSqrt * resistanceSqrt),
      support: round(Math.max(0, supportSqrt * supportSqrt)),
      label,
    });
  }

  return levels;
}

// Generate Buy/Sell Signal
export function generateSignal(input: GannInput): GannSignal {
  const pivots = calculateGannPivots(input);
  const { todayOpen } = input;
  const range = input.prevHigh - input.prevLow;

  // Determine signal based on open vs pivot levels
  if (todayOpen > pivots.strongBuy) {
    return {
      type: 'BUY',
      strength: 'STRONG',
      message: 'Strong Bullish! Price opened above Strong Buy level. Expect continued upward momentum.',
      entryPrice: round(todayOpen),
      targetPrice: round(pivots.extremeBuy),
      stopLoss: round(pivots.buyAbove),
      reversalLevel: round(pivots.pivot),
      riskReward: calculateRiskReward(todayOpen, pivots.extremeBuy, pivots.buyAbove),
    };
  } else if (todayOpen > pivots.buyAbove) {
    return {
      type: 'BUY',
      strength: 'MODERATE',
      message: 'Bullish Signal! Price opened above Buy level. Look for long entries on dips to pivot.',
      entryPrice: round(todayOpen),
      targetPrice: round(pivots.strongBuy),
      stopLoss: round(pivots.pivot),
      reversalLevel: round(pivots.sellBelow),
      riskReward: calculateRiskReward(todayOpen, pivots.strongBuy, pivots.pivot),
    };
  } else if (todayOpen > pivots.pivot) {
    return {
      type: 'BUY',
      strength: 'WEAK',
      message: 'Mild Bullish Bias. Price opened above pivot. Wait for confirmation above Buy level.',
      entryPrice: round(pivots.buyAbove),
      targetPrice: round(pivots.strongBuy),
      stopLoss: round(pivots.pivot - range * 0.25),
      reversalLevel: round(pivots.sellBelow),
      riskReward: calculateRiskReward(pivots.buyAbove, pivots.strongBuy, pivots.pivot - range * 0.25),
    };
  } else if (todayOpen > pivots.sellBelow) {
    return {
      type: 'NEUTRAL',
      strength: 'WEAK',
      message: 'Neutral Zone. Price between Sell and Pivot. Wait for breakout direction.',
      entryPrice: round(todayOpen),
      targetPrice: round(pivots.buyAbove),
      stopLoss: round(pivots.strongSell),
      reversalLevel: round(pivots.pivot),
      riskReward: calculateRiskReward(todayOpen, pivots.buyAbove, pivots.strongSell),
    };
  } else if (todayOpen > pivots.strongSell) {
    return {
      type: 'SELL',
      strength: 'MODERATE',
      message: 'Bearish Signal! Price opened below Sell level. Look for short entries on rallies to pivot.',
      entryPrice: round(todayOpen),
      targetPrice: round(pivots.strongSell),
      stopLoss: round(pivots.pivot),
      reversalLevel: round(pivots.buyAbove),
      riskReward: calculateRiskReward(todayOpen, pivots.strongSell, pivots.pivot),
    };
  } else {
    return {
      type: 'SELL',
      strength: 'STRONG',
      message: 'Strong Bearish! Price opened below Strong Sell level. Expect continued downward momentum.',
      entryPrice: round(todayOpen),
      targetPrice: round(pivots.extremeSell),
      stopLoss: round(pivots.sellBelow),
      reversalLevel: round(pivots.pivot),
      riskReward: calculateRiskReward(todayOpen, pivots.extremeSell, pivots.sellBelow),
    };
  }
}

// Generate Reversal Points
export function calculateReversals(input: GannInput): GannReversalPoint[] {
  const pivots = calculateGannPivots(input);
  const sq9 = calculateSquareOf9(input.prevClose);
  const reversals: GannReversalPoint[] = [];

  // Gann Pivot Based Reversals
  reversals.push({
    level: pivots.sellBelow,
    type: 'BEARISH_REVERSAL',
    description: `If price falls below ${pivots.sellBelow}, expect bearish reversal. Sell with target ${pivots.strongSell}`,
    probability: 'HIGH',
  });

  reversals.push({
    level: pivots.buyAbove,
    type: 'BULLISH_REVERSAL',
    description: `If price rises above ${pivots.buyAbove}, expect bullish reversal. Buy with target ${pivots.strongBuy}`,
    probability: 'HIGH',
  });

  reversals.push({
    level: pivots.pivot,
    type: input.todayOpen > pivots.pivot ? 'BULLISH_REVERSAL' : 'BEARISH_REVERSAL',
    description: `Pivot level ${pivots.pivot} is key. Break below = bearish, hold above = bullish`,
    probability: 'HIGH',
  });

  // Square of 9 based reversals (90° and 180° are strongest)
  const sq9_90 = sq9.find(l => l.degree === 90);
  const sq9_180 = sq9.find(l => l.degree === 180);
  const sq9_360 = sq9.find(l => l.degree === 360);

  if (sq9_90) {
    reversals.push({
      level: sq9_90.resistance,
      type: 'BEARISH_REVERSAL',
      description: `Sq9 90° resistance at ${sq9_90.resistance}. Price may reverse downward here`,
      probability: 'MEDIUM',
    });
    reversals.push({
      level: sq9_90.support,
      type: 'BULLISH_REVERSAL',
      description: `Sq9 90° support at ${sq9_90.support}. Price may reverse upward here`,
      probability: 'MEDIUM',
    });
  }

  if (sq9_180) {
    reversals.push({
      level: sq9_180.resistance,
      type: 'BEARISH_REVERSAL',
      description: `Sq9 180° resistance at ${sq9_180.resistance}. Strong reversal zone`,
      probability: 'HIGH',
    });
    reversals.push({
      level: sq9_180.support,
      type: 'BULLISH_REVERSAL',
      description: `Sq9 180° support at ${sq9_180.support}. Strong reversal zone`,
      probability: 'HIGH',
    });
  }

  if (sq9_360) {
    reversals.push({
      level: sq9_360.resistance,
      type: 'BEARISH_REVERSAL',
      description: `Sq9 360° resistance at ${sq9_360.resistance}. Major cycle completion`,
      probability: 'MEDIUM',
    });
    reversals.push({
      level: sq9_360.support,
      type: 'BULLISH_REVERSAL',
      description: `Sq9 360° support at ${sq9_360.support}. Major cycle completion`,
      probability: 'MEDIUM',
    });
  }

  // Gann 50% retracement reversal
  const midPoint = round((input.prevHigh + input.prevLow) / 2);
  reversals.push({
    level: midPoint,
    type: input.todayOpen > midPoint ? 'BULLISH_REVERSAL' : 'BEARISH_REVERSAL',
    description: `Gann 50% level at ${midPoint}. Classic retracement reversal zone`,
    probability: 'MEDIUM',
  });

  // Sort by level
  return reversals.sort((a, b) => a.level - b.level);
}

// Calculate Gann Time Cycles for intraday (key times)
export function getGannTimeCycles(): string[] {
  return [
    '09:15 - Market Open (Watch first 5 min range)',
    '09:45 - First 30-min candle close (Key direction)',
    '10:15 - 1st Hour completion (Trend confirmation)',
    '11:15 - Gann Mid-Morning cycle',
    '12:00 - Noon reversal window',
    '13:00 - Post-lunch trend resumption',
    '14:00 - Gann Afternoon cycle point',
    '14:30 - Last 90-min power zone begins',
    '15:00 - Final reversal window',
    '15:15 - Closing auction / EOD',
  ];
}

// Utility functions
function round(value: number): number {
  return Math.round(value * 100) / 100;
}

function calculateRiskReward(entry: number, target: number, stopLoss: number): string {
  const risk = Math.abs(entry - stopLoss);
  const reward = Math.abs(target - entry);
  if (risk === 0) return 'N/A';
  const ratio = reward / risk;
  return `1:${ratio.toFixed(2)}`;
}

// Calculate Gann Angles from a price point
export interface GannAngle {
  angle: string;
  value: number;
  description: string;
}

export function calculateGannAngles(basePrice: number, range: number): GannAngle[] {
  return [
    { angle: '1×8', value: round(basePrice + range * 0.125), description: 'Weakest upward angle' },
    { angle: '1×4', value: round(basePrice + range * 0.25), description: 'Moderate support' },
    { angle: '1×3', value: round(basePrice + range * 0.333), description: '33% angle' },
    { angle: '1×2', value: round(basePrice + range * 0.5), description: '50% angle (important)' },
    { angle: '1×1', value: round(basePrice + range * 1.0), description: '45° angle (most important)' },
    { angle: '2×1', value: round(basePrice + range * 2.0), description: 'Strong upward angle' },
    { angle: '3×1', value: round(basePrice + range * 3.0), description: 'Very strong angle' },
    { angle: '4×1', value: round(basePrice + range * 4.0), description: 'Extreme bullish angle' },
    { angle: '8×1', value: round(basePrice + range * 8.0), description: 'Strongest upward angle' },
  ];
}
