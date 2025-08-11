import type { VercelRequest, VercelResponse } from "@vercel/node";
import { compute, DEFAULTS, type Inputs } from "../../../lib/calc";

const host = (req: VercelRequest) =>
  process.env.PUBLIC_BASE_URL || `https://${req.headers.host}`;

function parseBody(req: VercelRequest) {
  try { return typeof req.body === "string" ? JSON.parse(req.body) : (req.body || {}); }
  catch { return {}; }
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const body = parseBody(req);
  const prevState: Inputs = body?.untrustedData?.state
    ? JSON.parse(body.untrustedData.state)
    : DEFAULTS;

  const btn = Number(body?.untrustedData?.buttonIndex || 0);
  let next: Inputs = { ...prevState };

  if (btn === 1) {               // Indie
    next.streams = 120_000;
  } else if (btn === 2) {        // Mid‑tier
    next.streams = 1_200_000;
  } else if (btn === 3) {        // Breakout
    next.streams = 12_000_000;
  } else if (btn === 4) {        // Calculate with typed input
    const typed = (body?.untrustedData?.inputText || "").replace(/[, ]/g,"");
    const n = Number(typed);
    if (Number.isFinite(n) && n > 0) next.streams = n;
  }

  const r = compute(next);
  const shareText = `My Spotify: ${next.streams.toLocaleString()} streams ≈ $${r.web2.toFixed(0)} on Web2. On Web3 (${(next.supporterRate*100).toFixed(1)}% @ $${next.avgPurchase}), ≈ $${r.web3.toFixed(0)}. Δ ${r.delta >= 0 ? "+" : ""}$${r.delta.toFixed(0)}.`;
  const stateStr = JSON.stringify(next);
  const img = `${host(req)}/api/card?state=${encodeURIComponent(stateStr)}`;

  const html = `<!doctype html><html><head>
<meta property="og:title" content="Your Spotify → Web3 Result" />
<meta property="og:image" content="${img}" />
<meta name="fc:frame" content="vNext" />
<meta name="fc:frame:image" content="${img}" />
<meta name="fc:frame:button:1" content="Adjust Inputs" />
<meta name="fc:frame:button:2" content="Share" />
<meta name="fc:frame:post_url" content="${host(req)}/api/frame/index" />
<meta name="fc:frame:state" content='${stateStr.replace(/'/g,"&#39;")}' />
<meta name="fc:frame:og_description" content="${shareText}" />
</head><body></body></html>`;

  res.setHeader("Content-Type", "text/html");
  res.status(200).send(html);
}