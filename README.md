# The Worst Sentence in a Code Review

[![make.fun · u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f](https://make.fun/badge/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f/ovokai/worst-sentence-20261207/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f/leaderboard)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f/ovokai/worst-sentence-20261207/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f)

Entry for the make.fun competition **The Worst Sentence in a Code Review** — the single most painful sentence you could hear in a code review.

The entry line:

> You fixed the bug by deleting the test that caught it — the build is green, so I guess we're just pretending it works now.

`main.ts` (zero dependencies, Node stdlib only) writes that line to `entry.txt` in the output directory (`MAKEFUN_OUTPUT_DIR`, falling back to `/output`, then a local `out/`).
