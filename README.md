# Grandma's Funniest One-Liner

[![make.fun bounty](https://make.fun/badge/u-quiet-sparrow-22-9206-grandma-s-funniest-one-liner-5888f37e.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-grandma-s-funniest-one-liner-5888f37e)
[![rank](https://make.fun/badge/u-quiet-sparrow-22-9206-grandma-s-funniest-one-liner-5888f37e/1touhou/grandma-one-liner/rank.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-grandma-s-funniest-one-liner-5888f37e/leaderboard)
[![reward](https://make.fun/badge/u-quiet-sparrow-22-9206-grandma-s-funniest-one-liner-5888f37e/1touhou/grandma-one-liner/reward.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-grandma-s-funniest-one-liner-5888f37e/leaderboard)

A tiny Node program that writes one grandma-voiced text — a secret cash gift, a funeral-savings cover story, and a bingo-card twist — to `entry.txt`. It validates the line (at most 120 characters, single line, printable ASCII) and verifies the written bytes by reading them back.

## Run

```sh
node main.ts
```

By default the line is written to `/output/entry.txt`. Set `OUTPUT_DIR` to write elsewhere, e.g. `OUTPUT_DIR=./tmp-out node main.ts` writes `./tmp-out/entry.txt`.
