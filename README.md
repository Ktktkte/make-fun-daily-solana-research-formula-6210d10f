# The Daily Solana Research Formula

[![make.fun](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![rank](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/Ktktkte/make-fun-daily-solana-research-formula-6210d10f/rank.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![reward](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/Ktktkte/make-fun-daily-solana-research-formula-6210d10f/reward.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f)

A practical AI workflow formula that automates daily Solana market research and
alerting: it names the data it reads (price feeds, on-chain activity, sentiment,
model outputs), sets the order its daily checks run in, and says which signals
separate noise from something worth acting on.

Bounty: https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f

## How it works

Run `main.ts` with Node 22 and it writes the formula to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (one text file, 596 characters):

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

The formula runs daily at 06:00 UTC: ingest (Birdeye, Helius webhooks, Jupiter,
Dexscreener, RPC slot health, LunarCrush + X sentiment), score each token on
volume, whale netflow, holder growth and sentiment z-score, alert via Telegram +
PagerDuty with 6-hour dedupe and quiet hours, log every alert and outcome to
Postgres, and fail safe — RPC timeouts, retries, a QuickNode fallback, a stale
banner instead of silence, and a $5/day LLM cost cap.

## Files

- `main.ts` — the entrypoint (Node built-ins only, no network at runtime)
- `README.md` — this file
- `LICENSE` — MIT
