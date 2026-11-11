---
date: 2026-11-09
tags: [session]
---
# 2026-11-09 · EP01 full build + Day-1 Shorts
Lobe: [[Sessions lobe]]

## What we did
- Built **all of EP01** (8:19, mastered −14 LUFS): `stix-tools\stix-video\previews\ep01-full-final.mp4`.
- Stix now makes **sounds only**: groan, laugh, sigh, huff, gasp, "hmm heh", cheer, "hmph". All 10 reactions are Johnny's clone. Stix gets no captions.
- Swapped lo-fi for **Stix Quest Theme** (`theme_bed`) everywhere.
- New **Ink kit** (`Ink.tsx`): PaperCard, line Boil, Split, CloseUp iris, film Grain, BossBar, Bucket, Receipt, Checklist, Treadmill, CarMonster, ShieldWall, StormCloud, QuestMap, PhoneTaps.
- New **gags** (`Gags3.tsx`), none repeated in the episode: ReceiptForever, PiggyCrack, BrainLoading, Tumbleweed, Lightbulb, Confetti, SubGhosts, SteamEars. SweatFlood, SmokingCalc and WalletMoths were also used for the first time.
- **Scene engine** (`Scene.tsx`): each section is a data file. It auto-reframes the camera on every sentence (~2–3 s), switches sets, sets moods and the emotion grade, and adds title cards. Sections are in `src/ep01/Sections.tsx`.
- Ran 3 **parallel agents** (Johnny asked: "split these tasks into YouTube agents"):
  - **Reviewer:** found 14 issues, all fixed.
  - **Publisher:** chapters, AI disclosure, [[EP01 upload checklist]], audit 0 FAIL.
  - **Shorts producer:** both Day-1 Shorts, 9:16, −14 LUFS: `previews\shorts-day01-A-final.mp4` (49.6 s) and `-B-final.mp4` (47.8 s).
- Section-by-section render (`tools/render_ep01.sh <Part>`) + `tools/master_ep01.sh` (join + loudnorm). A whole re-render takes ~9 min; one section ~45 s.

## Decisions (Johnny's words)
- "you have full permission to do tasks and work without me… if there needs to be my input tell me what you selected… and ask if I want to change, but until then create the whole video"
- "split these tasks into YouTube agents, and reloop it to process the videomaking faster than doing 1 task at a time"

## Files changed
- [[ep01-level0-broke-on-60k]]:
  - Stix lines are now sound cues.
  - m12 → "It's not illegal. But it should feel like it."
  - s03 → "until the shield hits a thousand".
  - Shield-first math added: ≈23 months.
- `metadata/november-uploads.json`: chapters, plus the AI disclosure on EP01–EP10.
- [[Pairs]], `shorts/day01-shorts.md` (12 pm), [[EP01 upload checklist]].
- `stix-video`:
  - `src/components/{Ink,Gags3,Scene}.tsx`, `src/ep01/{Sections,Full}.tsx`, `src/shorts/*`.
  - Updated: `Kit.tsx`, `Hook.tsx`, `Paycheck.tsx`, `Root.tsx`, `lines.json` (backup `lines.backup-words.json`).

## Claude's mistakes & fixes
- **Stix's words still on screen:** cards said "THREE music apps?!", "it should feel illegal" and "hmm…" after Stix went sound-only. Fixed to icons or narrator lines. Rule: when a voice rule changes, grep the visuals too, not only the VO.
- **Boss bar mismatch:** it started at $6,450 and never reached $0. It now starts at $6,200 and hits $0.
- **Shield timing:** "first couple months" didn't match the math, since half of $220 needs about 9 months to reach $1,000. The line is reworded and a ≈23-month label added.
- **Missing estimate labels:** several numbers had no "estimate/example" label ($1,790, $21/day, targets, sub prices). Labels added.

## Open questions for Johnny
- See [[Questions for Johnny]], section "EP01 build choices (11-09)".

## Slang pass (11-09, Johnny: "Yes, add slang")
- Added 4 narrator beats right after facts: m06 "Lowkey, that one stings.", v02 "Fr, that's a lot.", f08 "No cap.", q03 "that's valid". Re-voiced, re-rendered 4 sections, re-mastered (-14.0 LUFS). Now 8:19; chapters updated everywhere. Audit: slang warning cleared, 0 FAIL.
- Johnny asked about moving this session to the cloud: not useful, the vault root isn't a git repo and the render pipeline (GPU voices, Remotion, stix-tools) only exists on the laptop.

## Next steps
- Johnny watches `ep01-full-final.mp4` + both Shorts, answers the choices.
- Upload as Private per [[EP01 upload checklist]] (Thu 12 Nov 1 pm CT).
- `audit.py` still expects Stix voice lines; update it for sounds-only.

## 11-10: buzz fix + Stix faces only
- Johnny: "I hear a buzz sound in the background… also the sounds for Stix sound unrealistic, just give him facial emotions that are very expressive and easy to understand."
- Buzz = sustained sub-bass + noise floor in the theme, the hook's tense pad and a 55 Hz drone. Theme regenerated without them and high-passed; masters add a 70 Hz guard. Quiet-gap energy below 80 Hz: 37.5% to 0.3% (EP01), Shorts 0.2-0.3%.
- Stix: all sounds removed (EP01 + Shorts); new expressive faces (8 feelings, FX, pop, emote bubble). Re-rendered EP01 (8:19) + both Shorts at -14 LUFS.
- Uploads: the scheduled metadata task ran at 18:24 (the app was closed overnight) and still hit quotaExceeded. The old uploads need replacing; see [[EP01 upload checklist]].

