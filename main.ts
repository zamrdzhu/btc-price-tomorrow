// Bitcoin Price Tomorrow: One Number, One Reason
// make.fun bounty u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f
//
// A deterministic one-number call for the Binance BTC/USDT daily close at
// 00:00 UTC on 2026-12-07 (the day after the entry deadline).
//
// Model: after a capitulation flush, the relief bounce retraces a fixed
// fraction of the flush range. Every input is an observed daily close
// (CoinGecko, USD) baked in below; nothing is fetched at run time, so the
// program is deterministic and runs with no network.
//
// Observed closes:
//   2026-11-30  $59,963   week high, the top before the flush
//   2026-12-01  $59,552
//   2026-12-02  $59,633
//   2026-12-03  $58,890
//   2026-12-04  $52,886
//   2026-12-05  $45,365
//   2026-12-06  $43,042   daily open, the flush low buyers defend
// Spot at build time (2026-12-06 ~04:40 UTC): $44,221, already +2.7% off
// the open — buyers are stepping in at the flush low.
//
// Call: target = flushLow + 0.15 * (weekHigh - flushLow)
//       = 43042 + 0.15 * 16921 = 45580.15 -> $45,580

import { mkdirSync, writeFileSync } from "node:fs";

// --- observed market data (USD, CoinGecko daily closes) ---
const WEEK_HIGH = 59963; // 2026-11-30 close: the top before the flush
const FLUSH_LOW = 43042; // 2026-12-06 open: the flush low buyers defend
const RETRACEMENT = 0.15; // relief bounce retraces 15% of the flush range
const DEFENDED_LEVEL = 43000; // round level buyers defend at the low
const BREAKDOWN_LEVEL = 45000; // former support the bounce must reclaim
const CLOSE_DATE = "7 Dec 2026";

function usd(n: number): string {
  return "$" + n.toLocaleString("en-US");
}

// --- the call ---
const flushRange = WEEK_HIGH - FLUSH_LOW;
const rawTarget = FLUSH_LOW + RETRACEMENT * flushRange;
const target = Math.round(rawTarget / 10) * 10; // nearest $10: $45,580

const text =
  `${usd(target)} — Bitcoin daily close, ${CLOSE_DATE}. ` +
  `After the ${usd(WEEK_HIGH)}→${usd(FLUSH_LOW)} flush, ` +
  `buyers defend ${usd(DEFENDED_LEVEL)} and the relief bounce retraces ` +
  `15% of the drop, reclaiming ${usd(BREAKDOWN_LEVEL)}.`;

// The gate: /output/entry.txt must be UTF-8 text of 1 to 280 characters.
if (text.length < 1 || text.length > 280) {
  throw new Error(`entry text is ${text.length} chars, outside the 1-280 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
console.log(text);
console.log(`(${text.length} chars)`);
