# Spotify → Web3 Earnings Simulator (Frame v1)

A tiny Farcaster Frame that compares Spotify (Web2) payout vs. a Web3 direct-to-fan model.

## Deploy (Vercel, no CLI)

1. Create a new GitHub repo and upload this folder.
2. On vercel.com → **New Project** → Import the repo.
3. (Optional) Set env `PUBLIC_BASE_URL` to your Vercel URL after first deploy.
4. Visit `/api/frame` to test. Paste that URL into a Warpcast cast to run the Frame.

**Defaults**
- Payout/stream: $0.0035
- Streams per listener: 20
- Supporter rate: 1%
- Avg purchase: $5

All assumptions are editable in code and can be exposed in-frame later.