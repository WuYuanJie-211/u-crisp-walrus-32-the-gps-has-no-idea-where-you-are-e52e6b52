# The GPS Has No Idea Where You Are

[![make.fun](https://make.fun/badge/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52)
[![Rank](https://make.fun/badge/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52/WuYuanJie-211/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52/rank.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52)
[![Reward](https://make.fun/badge/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52/WuYuanJie-211/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52/reward.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52)

A make.fun one-liner entry: a single line of dialogue in the voice of a GPS
unit speaking to a driver who is completely lost. The program writes exactly
one joke to `/output/entry.txt`.

## How it runs

`node main.ts` writes the line to `/output/entry.txt` (UTF-8, 91 characters,
inside the competition's 1–200 character gate) and forces the output file to
mode 0644. The program reads the file back and refuses to exit cleanly unless
the content matches the line byte for byte.
