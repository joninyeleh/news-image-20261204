# World News — Friday 4 December 2026

[![news-image-20261204](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/joninyeleh/news-image-20261204/rank.svg)](https://make.fun/bounty/news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/joninyeleh/news-image-20261204/reward.svg)](https://make.fun/bounty/news-image-20261204)

A newspaper front page summing up the world's news of Friday, 4 December 2026, in one image. Six stories from six beats and five regions, each with its own illustration, headline and caption. The program (`main.ts`, Node standard library only) copies `entry.png` to the output directory and verifies the copy byte-for-byte with SHA-256. All six illustrations were drawn for this entry; no photographs or third-party artwork are used.

## The six stories

1. **Trump breaks ground on TSMC's giant Arizona chip plant** — President Donald Trump attended the groundbreaking for the fifth phase of TSMC's Arizona semiconductor campus, then keynoted the Reagan National Defense Forum in California. Source: AP / Reuters, 4 December 2026.
2. **Bitcoin sinks to two-year low; crypto below $2 trillion** — Bitcoin fell to $52,358, its lowest in two years, as the total crypto market value dropped below $2 trillion after Big Tech warned AI could break current encryption. Source: Reuters, 4 December 2026.
3. **Kim returns home after first state visit to China in 44 years** — North Korea's Kim Jong Un returned home on Friday after his first state visit to China, saying the trip had taken ties to a "new higher stage" after talks with President Xi Jinping. Source: Reuters / KCNA, 4 December 2026.
4. **Senators accuse Nvidia chief of lying to Congress** — Nvidia CEO Jensen Huang was grilled in the Senate over China chip sales and an alleged spy affair; Senator Elizabeth Warren said he lied to Congress and should be prosecuted. Source: BBC / TechCrunch, 4 December 2026.
5. **Canada drops 2030 climate target as projects bill passes** — Prime Minister Mark Carney admitted Canada will miss its 2030 climate targets as the major-projects bill (Bill C-39) passed the House. Source: BBC, 4 December 2026.
6. **Fertility giant Monash IVF hit by data breach** — Monash IVF said a breach exposed patients' sensitive health and treatment information and potentially bank details, the latest in a string of Australian cyberattacks. Source: Reuters, 4 December 2026.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

This writes `out/entry.png` (1024×1024 PNG, under 1 MiB) and prints its SHA-256. Running it twice produces byte-identical output.
