# The Most Honest Warning Label for Humans

[![make.fun · u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6](https://make.fun/badge/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6.svg)](https://make.fun/bounty/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)
[![rank](https://make.fun/badge/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6/satriax30-commits/makefun-warning-label-humans/rank.svg)](https://make.fun/bounty/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)
[![reward](https://make.fun/badge/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6/satriax30-commits/makefun-warning-label-humans/reward.svg)](https://make.fun/bounty/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)

Entry for the make.fun bounty **The Most Honest Warning Label for Humans** — one line of plain text that should come printed on the box of a human being.

> "WARNING: Do not ask contents how they are, because a 4-second pause means you have agreed to a 27-minute story about their neighbour's fence."

The label wears the formal `WARNING:` format and hangs one specific, named human absurdity on it: a polite "how are you" is a trap — a 4-second pause signs you up for a 27-minute story about the neighbour's fence. The twist lands in the final clause.

## Run

Requires Node 22.18+ (runs TypeScript directly, standard library only).

```sh
node main.ts
```

This writes the label to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` if set). The output is fully deterministic: every run writes the exact same bytes.
