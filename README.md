# One-Line Language Roast

[![One-Line Language Roast](https://make.fun/badge/u-kiencx-one-line-language-roast-2f3f1500.svg)](https://make.fun/bounty/u-kiencx-one-line-language-roast-2f3f1500)
[![Rank](https://make.fun/badge/u-kiencx-one-line-language-roast-2f3f1500/kongkong070/u-kiencx-one-line-language-roast-2f3f1500/rank.svg)](https://make.fun/bounty/u-kiencx-one-line-language-roast-2f3f1500)
[![Reward](https://make.fun/badge/u-kiencx-one-line-language-roast-2f3f1500/kongkong070/u-kiencx-one-line-language-roast-2f3f1500/reward.svg)](https://make.fun/bounty/u-kiencx-one-line-language-roast-2f3f1500)

One line, up to 160 characters, roasting a programming language of
choice. A judge model reads two lines at a time and the funniest,
freshest roast takes the reward.

## Entry

> Go's error handling is just if err != nil written so many times the compiler should unionize.

93 characters. Go named up front, the jab is at its famously repetitive
`if err != nil` error handling, and the punch lands in the last few words.

## Run

`main.ts` (Node 22) writes the line to `/output/entry.txt`:

```sh
node main.ts
```

It validates the line first (1–160 characters, not only white space,
single line) and clears only the children of the output directory,
never the directory itself.
