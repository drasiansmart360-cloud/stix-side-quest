---
tags: [session]
---
# 2026-11-11 · Pair 1 review + EP02 rework
Lobe: [[Sessions lobe]]

## What we did
- Pulled Pair 1 stats ~5 h after launch: EP01 1 view, **no custom thumbnail set**; Short A 8 views, 1 like, 2 comments; Short B scheduled 6:30 pm.
- Restudied stickman winners vs our niche (YouTube API): "real math" gig videos get under 500 views; stickman "What If… you" videos get 160K–4.7M, even on 4-video channels → [[Pair 1 no-views review + stickman restudy]].
- Found the Short A tax error the commenter pointed out (mistakes-log #25).
- Wrote [[EP02 rework plan]]: premise A "What If You Had to Pay Rent With Only DoorDash?", new hook, Day-30 structure, computed math, Shorts for Fri/Sat, a pinned correction + reply.

## Decisions (Johnny's words)
- "analyze why our video didn't get any views, and restudy top stickman creators… and work on EP02 for the next posts"

## Open questions for Johnny
- Pick the EP02 premise A/B/C (default A).
- Set the EP01 thumbnail + pin the Short A correction in Studio (Claude doesn't post without OK).

## Next steps
- After the pick: rewrite the full EP02 script (≥1,250 words), update `metadata/november-uploads.json`, then thumbnails → VO → render.

## Later: EP02 v2 script written
- Johnny: "Do the one you recommend will reach more audiences" → premise **A**.
- `scripts/ep02-sidequest-doordash.md` rewritten (old copy `_v1`): Day 1→30 HUD, paradox hook, 3 numbered cracks, a commenter beat, Day 25 panic, 4 buffs, 3 players, end card. 1,335 spoken words, 5 slang moments, audit 0 FAIL for EP02.
- Metadata EP02: titles "What If You Had to Pay Rent With Only DoorDash?" / "The App Said $2,310. You Kept $1,003." / "Can DoorDash Alone Pay Your Rent?", new description + chapters + pinned comment; Sat/Sun cliffhanger Shorts repointed. `metadata/november-uploads.md` regenerated.
- `audit.py` now counts `[STIX]` face beats (Stix has been silent since 11-10). The plan note moved to `Resources/` so the audit no longer reads it as a script.
- Next: thumbnails A/B/C → VO in Voice D → FLUX backgrounds → render, for Sat 11 am.

## Later: 6 reels studied + honest test + agent team
- Johnny sent 6 Instagram reels → [[Reels study 11-11]] (vidIQ analyzed reel 2 for 10 credits, 5 left; the others were read and frame-sampled in the browser).
- EP02 v2 verdict: **FIX then ship**, predicted 60–400 views in 7 days, ~10% chance of >1K (`brain/verdict-log.md`). The script got Edit kit v3, a One Better Rule, a shorter slow section, a YES/NO comment vote, calendar-flip day jumps and a fourth-wall end (audit 0 FAIL, 1,332 words).
- New Shorts lane `shorts/rent-run-series.md` (vote series, Part 1 drafted).
- Johnny: no more skills for this; make it permanent knowledge + sort agents by task, with Fable 5.2 as the Head. → `brain/video-playbook.md` (auto-loaded via CLAUDE.md) + agents in the vault's `.claude/agents/`: stix-scout (Haiku), stix-writer (Sonnet), stix-builder (Sonnet), **stix-head (Fable 5.2)**. The stix-verdict skill was removed (its content now lives in the playbook).

## Later: first Head review (Fable 5.2)
- stix-head verdict on EP02 v2: **FIX**. Prediction cut to 15–200 views in 7 d (median ~50), P(>1K) ~4%. Fixed: spoiler hook, 95 s slow intro → ≤45 s, real-profit labeling, the ×0.85 → ×0.86 formula contradiction, Crack #3 moved before the reveal with the $21/hr miss-rent scenario, titles + a single vote ask. **Still open before Sat:** rebuild thumbnails A/B/C (still v1) + write the 2 EP02 Shorts. Details: `brain/verdict-log.md`.

## Later: EP02 built by the agent team (evening)
- stix-builder: thumbnails v2 A/B/C (`thumbnails/render_ep02_v2.js`, v1 kept as `_v1`), contact sheet `thumbnails/ep02/contact_v2.png`.
- stix-writer: 2 Shorts in `shorts/ep02-shorts.md` (Short 2 cliffhanger Sat 6:30 pm, Short 1 standalone Sun 6:30 pm; Rent Run Part 1 parked because its numbers aren't on the math sheet). Metadata updated + regenerated.
- stix-builder: EP02 in `stix-video/src/ep02/` (10 FLUX bgs, Voice D + 3 skit voices, Edit kit v3), rendered 8:48, -14.0 LUFS / -1.0 dBTP → `previews/ep02-full-final.mp4`. Laptop crashed mid-build; the agent resumed and finished. Chapters re-timed in the metadata.
- stix-head (Fable) final review: **FIX (small), then GO**, prediction kept (15–200 views in 7 d). Fixed here: Short 2 "$2,310 on Day 25" → "on pace for", "Fr." → "For real." (TTS said "if far"), pinned-comment text out of Short descriptions. Builder fixing: DoorDash source tag on our example pay, an invented like count on the comment card, the hook HUD showing $1,003 (spoiler), + rendering both Shorts.
- Open for Johnny: listen to the master once; move Short 1 to Sat 12 pm (24-Hour Rule → Sun)? Upload thumbnail A first (order A, B, C).
- Builder finished all Head fixes + rendered both Shorts (`previews/ep02-short1-final.mp4` 52.5 s, `ep02-short2-final.mp4` 50.3 s). EP02 pair ready for Johnny.
- Johnny: "Yes, swap them" → Short 1 ($2,310 vs a $1,142 Car) now Sat 14 Nov 12 pm (index 14); the 24-Hour Rule moved to Sun 15 Nov 6:30 pm (index 17).

## 11-12 (overnight): 60 fps + reel pace rebuild
- Johnny: "60 frames… narrator slurs some words… more fast and feels like a short/reel" → picked ~185 wpm and "Add lines, stay 8+ min". Rule in the style bible.
- stix-writer added DAY 13: THE DAY THE APP SAYS YOU WON (+ Day 25 vote callback); 1,465 words; math sheet updated. "Your car ate half" → "took half" (TTS said "core eat").
- stix-builder: `--pace reel` voice preset (speed 1.03, gentler gap squeeze, no de-esser, +2 dB at 3.2 kHz), Whisper check on every line, EP02 at 60 fps (EP01/Shorts stay 30) → `previews/ep02-full-final.mp4` 8:54, -14 LUFS (old cut kept as `_30fps`). Shorts re-voiced: 48.3 s / 44.1 s; Short 2 ending now a frozen "?" rent bar, no silence.
- stix-head: long-form GO, Short 1 GO, Short 2 FIX → fixed. Chapters re-timed in the metadata (Day 13 at 3:29).
- Johnny OK'd the slot swap: Short 1 Sat 12 pm, 24-Hour Rule Sun 6:30 pm.
- Studied [[Video study OtbLL6OBNE4 raw]] → playbook "Polish checks" for EP03.
- Open: Johnny listens once; channel name check (Composio sees "StixSideQuestHQ / @stixsidequesthq"); the real Short A "Spark" comment wording unconfirmed (card shows a blurred gist).
- 11-12: posted the reply to the Spark driver + created 3 playlists (Johnny: "Yes, post both"). Johnny flagged spelled-out caption numbers; "dont fix the video now, but just note" → mistakes #26, rule applies from EP03. The caption-fix build was stopped before it changed any file.
