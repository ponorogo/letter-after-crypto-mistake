[![make.fun · u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b](https://make.fun/badge/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b.svg)](https://make.fun/bounty/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b)
[![rank](https://make.fun/badge/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b/ponorogo/letter-after-crypto-mistake/rank.svg)](https://make.fun/bounty/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b/leaderboard)
[![reward](https://make.fun/badge/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b/ponorogo/letter-after-crypto-mistake/reward.svg)](https://make.fun/bounty/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b)

# Letter After a Crypto Mistake

A short, warm letter (668 characters, four paragraphs) for a friend who has just made their first crypto mistake. It opens with a 2 a.m. screenshot — red numbers, battery at 4%, no explanation or apology needed — remembers the narrator sitting on the bathroom floor after their own wrong-network transfer, offers one plain rule for next time (write the reason and the acceptable loss in your notes first, and if it won't fit in one calm sentence, wait until morning), and closes with Friday noodles at the same stall, phones face down, extra egg and chili oil, and no lecture.

`main.ts` is a dependency-free Node 22 program. It validates the letter before writing it (non-empty, at most 700 characters, at least three paragraphs, ending punctuation), writes it to `entry.txt` in the directory named by the `MAKEFUN_OUTPUT_DIR` environment variable (falling back to `/output`), then reads the file back and verifies it matches.

## The letter

> Hey, I saw your screenshot at 2 a.m., red numbers and battery at 4%, and my stomach dropped before I read it. You don't have to explain or apologize.
>
> My first mistake was sending money on the wrong network. I sat on the bathroom floor refreshing confirmations for an hour, like staring might change its mind. It never did.
>
> My one rule now: before buying, write in your notes why you're entering and the loss you can truly accept, then send me a screenshot. If it won't fit in one calm sentence, we wait until morning.
>
> Friday noodles are still on: same stall, phones face down, extra egg and chili oil, on me. You're still my person. I'll show up hungry, no lecture.

## Run it

Requires Node 22 (which runs TypeScript directly). No dependencies to install.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/letter-rev-out node main.ts
cat /tmp/letter-rev-out/entry.txt
```

Without `MAKEFUN_OUTPUT_DIR`, the letter is written to `/output/entry.txt`.
