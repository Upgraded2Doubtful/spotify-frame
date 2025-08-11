export type Inputs = {
  streams: number;             // annual streams
  pps: number;                 // payout per stream (USD)
  streamsPerListener: number;  // avg streams per unique listener
  supporterRate: number;       // 0.01 = 1%
  avgPurchase: number;         // USD
};

export type Result = {
  web2: number;     // Spotify payout
  listeners: number;
  web3: number;     // direct-to-fan payout
  delta: number;    // web3 - web2
};

export function compute(i: Inputs): Result {
  const web2 = i.streams * i.pps;
  const listeners = i.streamsPerListener > 0 ? i.streams / i.streamsPerListener : 0;
  const web3 = listeners * i.supporterRate * i.avgPurchase;
  return { web2, listeners, web3, delta: web3 - web2 };
}

export const DEFAULTS: Inputs = {
  streams: 1200000,
  pps: 0.0035,
  streamsPerListener: 20,
  supporterRate: 0.01, // 1%
  avgPurchase: 5
};