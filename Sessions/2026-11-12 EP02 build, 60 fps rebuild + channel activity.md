---
date: 2026-11-12
tags: [session]
---
# 2026-11-12 · EP02 build, 60 fps rebuild + channel activity
Lobe: [[Sessions lobe]]
(Runs from 11-11 evening to 11-12 early morning. The earlier part of 11-11 is in [[2026-11-11 Pair 1 review + EP02 rework]].)

## What we did
- **Agent team built the EP02 pair** (playbook §1: writer + builder on Sonnet, scout on Haiku, stix-head on Fable reviewing everything):
  - Thumbnails v2 A/B/C (`thumbnails/render_ep02_v2.js`, v1 kept as `_v1`).
  - 2 Shorts in `shorts/ep02-shorts.md`.
  - EP02 in Remotion with 10 FLUX backgrounds, 3 skit voices and Edit kit v3.
- **The laptop crashed mid-build.** The builder agent resumed and kept its partial work (VO + 1 background).
- **Head review #1 (Fable): FIX small → GO.** Fixed:
  - the "Source: DoorDash.com" tag on our example pay;
  - a made-up like count on the comment card;
  - the hook HUD showing $1,003, which spoiled the ending;
  - "Fr." (TTS said "if far");
  - Short 2 "$2,310 on Day 25" → "on pace for";
  - pinned-comment text removed from the Short descriptions.
- **Johnny's rebuild ask:** 60 fps, clear diction, reel pace.
  - New `--pace reel` voice preset: speed 1.03, gentler gap squeeze, no de-esser, +2 dB at 3.2 kHz, Whisper check on every line.
  - Added a DAY 13 section, so the script went to 1,465 words and the cut to 8:54.
  - "Your car ate half" → "took half".
  - Shorts re-voiced. Short 2's 12 s black ending and the off-sheet $974 were fixed.
- **Head review #2: long-form GO, Short 1 GO, Short 2 FIX → fixed.**
- **Studied OtbLL6OBNE4** (a Claude tutorial on animated shorts, 967K views). It led to 4 polish checks in the playbook for EP03 → [[Video study OtbLL6OBNE4 raw]].
- **Channel activity:**
  - Replied to the Spark driver's comment.
  - Created 3 public playlists.
  - Drafted 4 community posts → [[Channel activity plan]].
- Johnny spotted spelled-out caption numbers → logged as mistakes #26, not fixed (his call).

## Decisions (Johnny's words)
- "Yes, swap them": Short 1 → Sat 12 pm, the 24-Hour Rule → Sun 6:30 pm.
- "I need the long-form video to be 60 frames… the narrator slurs some words… I want it to be more fast and feels like a short/reel". He picked "~185 wpm" and "Add lines, stay 8+ min".
- "Rerun the agents, my laptp crashed"
- "Yes, post both" (the comment reply + the playlists)
- "the numbers should be listed in number format not letter… fix the commas" → then "dont fix the video now, but just note that there was a minor mistake in the videos"

## Files changed
- Scripts and metadata:
  - `scripts/ep02-sidequest-doordash.md`: Day 13, the vote callback, "For real", "took half", math sheet.
  - `shorts/ep02-shorts.md`.
  - `metadata/november-uploads.json` + `.md`: Short texts, the slot swap, chapters re-timed (Day 13 at 3:29).
- Thumbnails: `thumbnails/ep02/*`.
- Renders:
  - `previews/ep02-full-final.mp4` (60 fps, 8:54) and `_30fps` (old cut).
  - `previews/ep02-short1-final.mp4`, `ep02-short2-final.mp4`.
  - `previews/ep02-chapters.txt`, `previews/ep02-voice-tests/`.
- stix-video code:
  - `src/ep02/*` (engine, sections, shorts, lines).
  - `tools/gen_vo_kokoro.py` (`--pace reel`, per-line voices).
  - `tools/render_ep02.sh`, `finish_ep02.sh`, `gen_sfx_ep02.py`.
  - `src/components/frame30.ts`.
- Brain: [[style-bible]] (reel pace / 60 fps; digits on screen), [[video-playbook]] (polish checks), [[mistakes-log]] (#26), [[verdict-log]], [[project-memory]].
- New notes: [[Channel activity plan]], [[Video study OtbLL6OBNE4 raw]].

## Claude's mistakes & fixes
- Typed the date of a dashboard log row as 11-12 when `date` said 11-11 (repeat of #20). Fixed right away. → **Promote:** timestamps come from `date`, every time, in scripts too.
- My brief named "indices 15/17" and "Sat 12 pm" at the same time. Those contradicted each other, and the writer had to flag it. → Read the target slots before briefing.
- Captions were built from the TTS text, so numbers showed as words (#26). Nobody caught it in 3 Head passes or ~40 frame checks. → The Head's frame checklist now includes "numbers as digits".
- "Shorts math only from the sheet" worked: the writer refused the off-sheet Rent Run numbers, and the Head caught $2,310 on Day 25. But the builder still invented $974 for a visual. → **Builders also may not invent numbers for visuals:** any on-screen number must be in the math sheet (extends #14 and #23).
- Nobody has listened to the audio. Whisper passes the words but can't judge tone. → Johnny's one listen-through stays a gate.

## Open questions for Johnny
- Listen once to the long-form and both Shorts before uploading.
- Channel name: Composio sees "StixSideQuestHQ / @stixsidequesthq". Is that the current name?
- Paste the 4 community posts. After uploading, add EP02 + its Shorts to the playlists (or tell Claude the video IDs).

## Next steps
- Sat 14: EP02 11 am (thumbnail A first, verify via API), Short 1 12 pm, Short 2 6:30 pm, pinned vote comment, end screen.
- Fri 1 pm: Pair 1 48 h stats (scout) → score vs the verdict log.
- EP03 (Boss Fight: credit-card minimum): digits in captions, polish checks, one-sentence cold open test. Start in a fresh session.

## Evening 11-12: thumbnails v3 (painted receipt style)
- Johnny sent a vidIQ-style "REAL PROFIT" reference and asked to rebuild A/B/C in that form, and said that quality of stickman, objects and picture is now the channel's 2D style → style bible "Painted 2D look" + playbook §2 (videos from EP03).
- The reference's labels didn't match our math ($836 is kept-by-Day-25, not app earnings), so every card pairs real math-sheet numbers.
- Builder: `thumbnails/render_ep02_v3.js` + reusable `thumbnails/painted_kit.js` (shaded Stix, props, receipt card) with FLUX dusk-street backgrounds. v2 kept as `_v2`.
- Head: A GO, C GO, B FIX ("RENT DUE" over $836 implied missing rent) → B = "5 DAYS LEFT", RENT $1,000 / YOU KEPT $836, DAY 25. Labels +30%.
- Final: A REAL PROFIT ($1,001 → $435, Day 13) · C CAR ATE IT ($2,310 → $1,142) · B 5 DAYS LEFT. **Upload order A → C → B** (metadata reordered).
- Johnny: keep EP02 on Sat (schedule tonight), not Fri, so Pair 1's 48 h read stays clean.
- Johnny sent vidIQ thumbnail-score tips (all + B-specific + C-specific) → applied: blurred/desaturated bg, rim glow, tighter crop, red arrows, caution triangle; B cyan accent + "DAY 25 / 30" calendar + clock; C clean gradient + aligned + car→$1,142 arrow. Head: A/B/C GO. Previous renders kept as `_v3a`. Tips saved as the style-bible "Thumbnail strength checklist".
