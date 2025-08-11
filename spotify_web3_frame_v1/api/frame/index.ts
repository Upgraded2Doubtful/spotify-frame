import type { VercelRequest, VercelResponse } from "@vercel/node";
import { DEFAULTS } from "../../../lib/calc";

const host = (req: VercelRequest) =>
  process.env.PUBLIC_BASE_URL || `https://${req.headers.host}`;

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const state = { ...DEFAULTS };
  const stateStr = JSON.stringify(state);

  const html = `<!doctype html><html><head>
<meta property="og:title" content="Spotify → Web3 Earnings Simulator" />
<meta property="og:image" content="${host(req)}/api/card?state=${encodeURIComponent(stateStr)}" />
<meta name="fc:frame" content="vNext" />
<meta name="fc:frame:image" content="${host(req)}/api/card?state=${encodeURIComponent(stateStr)}" />
<meta name="fc:frame:button:1" content="Use Preset: Indie" />
<meta name="fc:frame:button:2" content="Use Preset: Mid‑tier" />
<meta name="fc:frame:button:3" content="Use Preset: Breakout" />
<meta name="fc:frame:button:4" content="Calculate" />
<meta name="fc:frame:post_url" content="${host(req)}/api/frame/calc" />
<meta name="fc:frame:input:text" content="Annual streams (e.g., 1200000)" />
<meta name="fc:frame:state" content='${stateStr.replace(/'/g,"&#39;")}' />
</head><body></body></html>`;

  res.setHeader("Content-Type", "text/html");
  res.status(200).send(html);
}