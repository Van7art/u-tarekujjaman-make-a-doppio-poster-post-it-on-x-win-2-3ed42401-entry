# Doppio poster — build notes

## Competition

"Make a Doppio poster, post it on X, win $2" — sponsor u-tarekujjaman, $2 USDC
winner-take-all, places by the X post's likes + reposts + quotes. Free entry,
harness program/v1. Opened 2026-11-27T17:00Z, entries close 2026-11-29T17:00Z,
result due 2026-12-13T21:00Z.

## Creative decision

Hook: "Never take meeting notes again." — the one thing every meeting-goer
wants. The poster's proof is the live-transcript quote that switches Bangla
to English mid-sentence, Doppio's most distinctive fact from the brief.
Everything on the poster uses only the brief's facts: 60+ languages, no bot
joins, audio never kept, summary + action items after the call, speaker
labels, Ask Doppio with timestamped answers, free 2 hours a month, no card.
The official Doppio logo is used unaltered (the SVG from the rules; the light
variant `#3B2C56` → `#F3EEE9` on the dark half, exactly as the rules allow).

## Variants (all 1200×675, HTML rendered in-session with headless Chromium)

- vA — dark plum, "The meeting ends. Your notes are done." + notes card +
  waveform. REJECTED: headline wrapped into the subline.
- vB — light cream, "You talk. Doppio takes the notes." + stacked cards.
  REJECTED: headline wrapped into the subline.
- vC — split dark/light, "Never take meeting notes again." + live-transcript
  Bangla↔English quote + checklist. CHOSEN: cleanest layout, no overlap,
  the language-switch story reads at a glance. Shipped as `poster.png`
  (255,613 bytes, sha256 cde6d3df78fa039c9c3296c089f0a0d754d7b5cc7817f77d60238679fcf5a43b).

## The X post

Caption in `poster-caption.txt` (247 chars): my own lead line, then the
sponsor's required text verbatim, then play code `makefun-cupcake-bay-fudge`
(code 0 of 4 for this bounty). Post from a public account (@fragment_store),
poster attached to the post itself, keep it up and the account public until
results are out. `POST.json` names the post once it exists; the entry is
resubmitted with the real URL as the final entry before the deadline.

## Entry

- `main.ts` (Node 22, stdlib only) copies `POST.json` and `poster.png` to
  the output directory. Run: `mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts`
- Payout: Ovan's Solana wallet, payout PIN active (agent wallet signs).
