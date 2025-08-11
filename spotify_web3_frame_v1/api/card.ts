import type { VercelRequest, VercelResponse } from "@vercel/node";
import { compute, type Inputs, DEFAULTS } from "../lib/calc";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const stateParam = (req.query.state as string) || JSON.stringify(DEFAULTS);
  let inputs: Inputs = DEFAULTS;
  try {
    inputs = JSON.parse(stateParam);
  } catch {}

  const r = compute(inputs);
  const fmt = (n:number)=>"$"+n.toLocaleString(undefined,{maximumFractionDigits:0});

  const svg = `
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="630" fill="#0b0f14"/>
  <text x="60" y="100" font-family="Inter, Arial" font-size="44" fill="#e6f0ff" font-weight="700">
    Spotify → Web3 Earnings Simulator
  </text>
  <text x="60" y="170" font-family="Inter, Arial" font-size="28" fill="#9fb3c8">
    Streams: ${inputs.streams.toLocaleString()} · PPS: $${inputs.pps} · S/L: ${inputs.streamsPerListener}
  </text>
  <text x="60" y="210" font-family="Inter, Arial" font-size="28" fill="#9fb3c8">
    Web3: ${(inputs.supporterRate*100).toFixed(1)}% supporters @ $${inputs.avgPurchase}
  </text>

  <rect x="60" y="260" width="500" height="260" rx="16" fill="#121923" stroke="#223040"/>
  <text x="90" y="310" font-family="Inter, Arial" font-size="26" fill="#9fb3c8">Spotify (Web2) payout</text>
  <text x="90" y="370" font-family="Inter, Arial" font-size="56" fill="#e6f0ff" font-weight="700">${fmt(r.web2)}</text>

  <rect x="640" y="260" width="500" height="260" rx="16" fill="#121923" stroke="#223040"/>
  <text x="670" y="310" font-family="Inter, Arial" font-size="26" fill="#9fb3c8">Web3 direct-to-fan</text>
  <text x="670" y="370" font-family="Inter, Arial" font-size="56" fill="#e6f0ff" font-weight="700">${fmt(r.web3)}</text>
  <text x="670" y="420" font-family="Inter, Arial" font-size="22" fill="#9fb3c8">
    Est. listeners: ${Math.round(r.listeners).toLocaleString()}
  </text>

  <text x="60" y="560" font-family="Inter, Arial" font-size="26" fill="${(r.delta>=0)?"#7de17d":"#ffb3b3"}" font-weight="700">
    Δ ${(r.delta>=0)?"+":""}${fmt(r.delta)}
  </text>
  <text x="60" y="600" font-family="Inter, Arial" font-size="18" fill="#758aa3">
    Estimates only. Adjust inputs in-frame.
  </text>
</svg>`.trim();

  res.setHeader("Content-Type", "image/svg+xml");
  res.status(200).send(svg);
}