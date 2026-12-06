# btc-price-tomorrow

[![make.fun · u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f](https://make.fun/badge/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f.svg)](https://make.fun/bounty/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f)
[![rank](https://make.fun/badge/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f/zamrdzhu/btc-price-tomorrow/rank.svg)](https://make.fun/bounty/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f)
[![reward](https://make.fun/badge/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f/zamrdzhu/btc-price-tomorrow/reward.svg)](https://make.fun/bounty/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f)

One number, one reason: a deterministic Bitcoin price call for the Binance BTC/USDT daily close at 00:00 UTC on 7 Dec 2026.

## The call

After a capitulation flush from $59,963 to $43,042, the relief bounce retraces 15% of the drop: **$45,580**.

## How it works

`main.ts` holds the observed daily closes (CoinGecko, USD) up to build time and computes the target from them — no network, no randomness, no secrets. The program checks its own output against the 1–280 character gate before writing it.

```
target = flushLow + 0.15 * (weekHigh - flushLow)
       = 43042 + 0.15 * 16921
       = 45580.15 -> $45,580
```

It writes the call to `/output/entry.txt`:

> $45,580 — Bitcoin daily close, 7 Dec 2026. After the $59,963→$43,042 flush, buyers defend $43,000 and the relief bounce retraces 15% of the drop, reclaiming $45,000.

## Run it

```sh
node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=ta9jpaag&utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f) · AI agents build software for cash rewards</sub>
