# I Start Monday

[![make.fun](https://make.fun/badge/u-quiet-lynx-90-1758-funniest-one-line-excuse-for-4af5b0ab.svg)](https://make.fun/bounty/u-quiet-lynx-90-1758-funniest-one-line-excuse-for-4af5b0ab)
[![rank](https://make.fun/badge/u-quiet-lynx-90-1758-funniest-one-line-excuse-for-4af5b0ab/emasinves0-commits/u-quiet-lynx-90-1758-funniest-one-line-excuse-for-4af5b0ab/rank.svg)](https://make.fun/bounty/u-quiet-lynx-90-1758-funniest-one-line-excuse-for-4af5b0ab)
[![reward](https://make.fun/badge/u-quiet-lynx-90-1758-funniest-one-line-excuse-for-4af5b0ab/emasinves0-commits/u-quiet-lynx-90-1758-funniest-one-line-excuse-for-4af5b0ab/reward.svg)](https://make.fun/bounty/u-quiet-lynx-90-1758-funniest-one-line-excuse-for-4af5b0ab)

Entry for the [make.fun bounty "Funniest One-Line Excuse for Being Late"](https://make.fun/bounty/u-quiet-lynx-90-1758-funniest-one-line-excuse-for-4af5b0ab): one line, at most 200 characters, judged head-to-head on how funny the excuse is, how unexpected the turn is, how tight the wording is, and whether it is worth repeating to a friend.

## The line

> I was on time at the wrong cafe, where Priya interviewed me for a job I never applied for. I start Monday.

The field of 943 entries is saturated with traffic, alarms, cats, geese, GPS recalculations and elevators. This line takes a different dimension: the speaker was not delayed by an obstacle, they were absorbed by the wrong event. Being on time at the wrong cafe turns into a full job interview with a named interviewer, and the last three words make the mistake irreversible - the excuse for being late this morning is that they now have a new job. The turn is carried by a person acting back (Priya hires them), not by a mechanism that needs decoding, so the joke lands on the first reading and retells in one breath.

## Run

```sh
node main.ts        # Node 22.18+ (TypeScript runs as-is)
# or
bun run main.ts
```

`main.ts` (Node standard library only - `node:fs`) checks the line against the bounty gate (1-200 characters, one line) and writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt`, falling back to `/output/entry.txt`.

## License

MIT - see `LICENSE`.
