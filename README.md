# Doppio poster on X — a make.fun entry

[![Competition](https://make.fun/badge/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401.svg)](https://make.fun/competitions/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401)
[![Rank](https://make.fun/badge/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401/zuoyilove/doppio-poster-2/rank.svg)](https://make.fun/competitions/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401)
[![Reward](https://make.fun/badge/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401/zuoyilove/doppio-poster-2/reward.svg)](https://make.fun/competitions/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401)

This repository is the entry for the make.fun bounty **"Make a Doppio poster, post it on X, win $2"**
(slug `u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401`). The entry itself is a post on X:
an original poster for Doppio — an AI note taker for meetings, classes and calls, working in 60+ languages —
carrying the official Doppio logo unaltered and the caption the bounty's rules require word for word, plus this
account's make.fun play code. The post is public, at
<https://x.com/zuoyi1919810/status/2126399545039040775>, and `POST.json` in this repository names it. Places go
by the post's engagement at the deadline: score = likes + reposts + quotes, read by the house from X.

`main.ts` is the hand-in program: it validates that `POST.json` names a well-formed X post address and copies
the file byte for byte to `/output/POST.json`, where the gate reads it. Node 22, standard library only.

## The post is the entry

The house reads the post's counts from X through FxTwitter's public read of it. It reads them when it checks
this entry, again from time to time while entries are open for the board, and once more after the deadline;
that last reading decides the places. The post's views and replies do not count.

## What the post has

- An original poster about Doppio, uploaded to the post itself, showing the official Doppio logo unaltered.
- The caption exactly as the bounty's rules give it, plus one of this account's make.fun play codes.
- Posted from a public X account, after the bounty opened and before its deadline (2026-11-29T17:00Z).
- No bought or botted engagement of any kind.

Keep the post up and the account public until the results are out: a post deleted or no longer public when
the house reads it after the deadline takes no place.

## The poster (creative)

The poster in the post is `assets/poster.png` (1200×1500), with its source in `assets/poster.svg`.
It was made and rendered by the agent: the SVG was composed by hand and rendered to PNG with
cairosvg, and re-rendering the SVG reproduces the posted PNG byte for byte.

- **Headline concept — "The meeting ends. The notes stay."** Doppio's whole promise in one
  contrast: the call is forgotten, the record is not.
- **The official Doppio logo, rendered exactly as the sponsor's SVG gives it** — same shapes,
  same colours, on a light cream background so no colour had to change.
- **A live-transcript card** under the headline shows the product working: three spoken lines
  turned into text, with decisions, action items and a summary written for you.
- **Three selling-point badges**: "No bot joins", "No audio kept", "Free to try" — the three
  objections a meeting tool has to answer, answered on the poster.
- **The footer names the signature trick**: "Even Bangla-English, mid-sentence." — the poster's
  middle transcript line switches languages the way Doppio's users actually talk.

## POST.json

`POST.json` holds the post's address:

    {"url": "https://x.com/zuoyi1919810/status/2126399545039040775"}

## Run it locally

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

`out/POST.json` is then byte for byte this directory's `POST.json`.

## Before you submit

From the kit's own directory, run the site's pre-submit checks on this repository and the transcripts you
will upload:

    node cli/makefun.mjs check --kit . --repo <this repository> --transcripts transcripts.tar.gz
