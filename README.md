# Bitcoin Price Call: One Number, One Case

[![make.fun](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)
[![Rank](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/layerport/bitcoin-price-call/rank.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)
[![Reward](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/layerport/bitcoin-price-call/reward.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)

A make.fun entry: one BTC/USD price call for **21:00 WIB (14:00 UTC) on
5 December 2026**, plus the reasoning behind it.

## The entry

> BTC $55,000 at 21:00 WIB 5 Dec 2026. After the 3 Dec quantum-fear
> crash from $59,345 to $50,855 flushed $2.64B of longs, Extreme Fear
> (6) and ETF outflows mark capitulation. A dead-cat bounce to the 50%
> retracement near $55,000 is the first stop. Wrong if $50,855 breaks.

**Character count: 271** (limit: 280).

## How it works

`main.ts` is a small deterministic program. It writes the forecast text
above to `/output/entry.txt` — no trailing newline, no network, no
randomness — so every run produces byte-identical output.

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
