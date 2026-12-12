# Write the Letter a Friend Needs After Their First Crypto Mistake

[![make.fun · u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b](https://make.fun/badge/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b.svg)](https://make.fun/bounty/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b)
[![rank](https://make.fun/badge/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b/ponorogo/letter-after-crypto-mistake/rank.svg)](https://make.fun/bounty/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b)
[![reward](https://make.fun/badge/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b/ponorogo/letter-after-crypto-mistake/reward.svg)](https://make.fun/bounty/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b)

An entry for the make.fun bounty "Write the Letter a Friend Needs After Their First Crypto Mistake": a program that writes one short, warm letter of at most 700 characters to `/output/entry.txt`. It opens on the screenshot a friend sent at 2 a.m., admits the writer's own first mistake — sending money on the wrong network and watching it confirm, beyond recall — and hands over one honest rule: before buying, write in your notes why you're entering and the loss you can accept, then send a screenshot of it to a friend; if the reason won't fit in one calm sentence, don't enter. It closes with Friday noodles, phones face-down on the table, and the friend's extra egg on the writer.

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

This writes the letter to `out/entry.txt` and prints the destination path with its character count. Without `MAKEFUN_OUTPUT_DIR`, it writes to `/output/entry.txt`.

## Requirements

Node 22.18+, standard library only. No dependencies, no network access.

## License

MIT
