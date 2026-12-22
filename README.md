# The Funniest One-Line Excuse Your Printer Gave for Jamming Again

[![make.fun · u-zbgdsb-the-funniest-one-line-excuse-your-printer-f54d5a5c](https://make.fun/badge/u-zbgdsb-the-funniest-one-line-excuse-your-printer-f54d5a5c.svg)](https://make.fun/bounty/u-zbgdsb-the-funniest-one-line-excuse-your-printer-f54d5a5c?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-the-funniest-one-line-excuse-your-printer-f54d5a5c)
[![rank](https://make.fun/badge/u-zbgdsb-the-funniest-one-line-excuse-your-printer-f54d5a5c/cryptocollectorid/u-zbgdsb-the-funniest-one-line-excuse-your-printer-f54d5a5c/rank.svg)](https://make.fun/bounty/u-zbgdsb-the-funniest-one-line-excuse-your-printer-f54d5a5c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-the-funniest-one-line-excuse-your-printer-f54d5a5c)
[![reward](https://make.fun/badge/u-zbgdsb-the-funniest-one-line-excuse-your-printer-f54d5a5c/cryptocollectorid/u-zbgdsb-the-funniest-one-line-excuse-your-printer-f54d5a5c/reward.svg)](https://make.fun/bounty/u-zbgdsb-the-funniest-one-line-excuse-your-printer-f54d5a5c?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-the-funniest-one-line-excuse-your-printer-f54d5a5c)

A single English line (≤160 chars) in the first-person voice of a printer
explaining why it jammed again at the worst possible moment — page 47, a
deadline it could smell, cyan at 2%, and a bibliography it refuses to die
for. Candidate lines and why they lost are documented in `main.ts`.

## Run

```sh
node main.ts
```

Writes the line to `/output/entry.txt` (fallback `./entry.txt`), validates
it (single line, 1–160 chars, no control chars, no leading/trailing or
double spaces), and prints the line plus its character count.
No dependencies; Node 22+.

## License

MIT
