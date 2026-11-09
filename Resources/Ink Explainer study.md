---
tags: [stix-side-quest, research, editing]
status: done
---
# Ink Explainer study (2026-11-08)
Lobe: [[Skills lobe]]

**Channel:** @Inkexplainer96 · 165K subs from 20 videos. Breakout: "What Did Ancient Humans Actually Do All Day?" **18M views**, 11:13. Others 50K–515K. Long-form 8–21 min.
Studied for technique only. We don't copy their art, characters or scripts (style bible: "study, don't copy").

## What I measured
- **Cuts: 50 in the first 90 s = a new image every 1.8 s.** (Ours: camera move every ~2–3 s, but the same set for 10–40 s.)
- Almost every cut is a **whole new illustration**, not just a camera move.

## Their toolkit (from frames across the whole video)
1. **Paper title cards:** a full-frame white page, handwritten caps, one small doodle icon. Used for time jumps and turns: "FROM THAT SECOND…", "REWIND 50,000 YEARS" (hourglass), "THE OFFICIAL STORY" (book), "TWO HIDES".
2. **Split-screen comparisons:** a dashed vertical line, a label on each side: "YOU | HIM", "SOMEDAY… | ALREADY". This is the core idea of the video (modern you vs ancient them) shown in one glance.
3. **Object close-ups:** a ringing alarm clock with motion lines, bones with a green check ✓. Big, centered, 1–2 s.
4. **Source cards:** "2014 — Polly Wiessner" on paper. Credibility without a lecture.
5. **Maps/diagrams:** simple labeled maps when a place matters.
6. **"You" avatar:** a plain stickman = the viewer, placed in modern rooms, set against the story character.
7. **Look:** warm, muted, paper-like palette, hand-drawn ink lines. Calm and readable, not neon.
8. **Captions:** no burned-in captions; only key words on cards.

## What we take (built into `Kit.tsx` → used in EP01)
- `PaperCard` (title cards for turns and time jumps) · `SplitCompare` (YOU vs THEM, dashed line) · `CloseUp` (object insert) · `SourceCard`
- `Boil` (subtle hand-drawn line wobble) + `Grain` (paper texture) so our flat art feels drawn
- Rule: **a new image every ~2 s.** Mix camera moves, set changes and full-frame inserts (cards, close-ups, splits).

## What we keep as OUR identity (so we don't look like a copy)
- Stix (the gold-coin head + "!" marker), the game frame (HUD, quests, LEVEL 0, boss bars), emotion color grading, gags, Johnny's word-by-word captions, our own signature theme music.
