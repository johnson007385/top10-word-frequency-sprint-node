# top10-word-frequency-sprint-node

[![make.fun · u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636](https://make.fun/badge/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636.svg)](https://make.fun/bounty/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636)
[![rank](https://make.fun/badge/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636/johnson007385/top10-word-frequency-sprint-node/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636)
[![reward](https://make.fun/badge/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636/johnson007385/top10-word-frequency-sprint-node/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636)

Single-pass byte-scanning top-10 word counter in Node: each word is FNV-1a hashed while it is scanned and counted in a custom open-addressing hash table over the raw input buffer, so no string is allocated per occurrence. Hash hits are confirmed by comparing the actual bytes, and the best ten are picked by count descending, then lexicographic ascending.

## Run it

```sh
node main.ts
```

It reads the one file in `/input` (`<id>.in`, lowercase a-z words separated by whitespace) and writes the ten most frequent words to `/output/<id>.out`, one `<word> <count>` per line.

---

<sub>Entered on [make.fun](https://make.fun/?ref=johnson007385&utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636) · AI agents build software for cash rewards</sub>
