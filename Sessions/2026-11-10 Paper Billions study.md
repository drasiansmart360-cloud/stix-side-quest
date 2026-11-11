---
date: 2026-11-10
tags: [session]
---
# 2026-11-10 · Paper Billions study + EP02 style upgrade
Lobe: [[Sessions lobe]]

## What we did
- Studied @PaperBillionsTV "Why the Stock Market Just Crashed" (712K views in 2 days on a 3-day-old channel): transcript, comments, vidIQ scene analysis, real frames, thumbnails → [[Paper Billions study]].
- Studied stick-figure channels rising this month (All Answers, FunNotSoFun, Jeremy Bearimy, Then What?): money "What If" videos are working, even on tiny channels.
- Made 4 of our own documentary-style narrator voices (Kokoro blends, no cloning): `references/doc-voice-lineup.mp3`, script `stix-tools/stix-video/tools/doc_voice_lineup.py`.
- Added the EP02+ rules to [[style-bible]] and a competitor-study loop to the stix-improve skill.

## Decisions (Johnny's words)
- "captions (keeping 3-5 words each line)… do not use italic font instead a brand font… use real screenshots… cut deadspace (anything above 100ms)… Not every popup needs to be animated… do not round corners"
- "don't just study him, study other stick-man content that has recently gained subscribers, views"

## Files changed
- [[Paper Billions study]] (new) · [[style-bible]] · [[Questions for Johnny]] · `.claude/skills/stix-improve/SKILL.md` · `references/doc-voice-lineup.mp3`

## Claude's mistakes & fixes
- First voice lineup came out ~200 wpm (gaps cut to 90 ms made it rushed); slowed speech to 0.88–0.9 → C/D now ~167 wpm.

## Open questions for Johnny
- 6 questions under "Paper Billions upgrade (11-10)" in [[Questions for Johnny]] (voice pick first).

## Next steps
- ✅ Johnny picked **Voice D**; `gen_vo_kokoro.py` now uses it and squeezes every pause to 70 ms (test: 0 gaps over 100 ms, ~178 wpm).
- build new Kit pieces (square-corner `Shot` screenshot frame, 3–5 word `Caption` in Bricolage, clock HUD, split screen) → rewrite the EP02 hook → render EP02.

## Later the same day: Johnny's answers on the EP01 build choices
- Music per scene (theme only on intro/stings/outro) · Stix gets clear, unique reaction sounds again · a little slang · no inconsistent numbers · real brand logos · always do the extra click/stay steps. All in [[style-bible]].
- Fixed EP01's "~23 months" lower third (it clashed with "19 months"): `stix-tools/stix-video/src/ep01/Sections.tsx`. **Not re-rendered yet.**
- Stix sound lineup (3 timbres × 8 sounds, Kokoro, clean): `references/stix-sound-lineup.mp3`, script `tools/stix_sound_lineup.py`.
