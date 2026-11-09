---
date: 2026-11-08
tags: [session]
---
# 2026-11-08 · EP01 paycheck scene + emotion color grade (desktop session)
Lobe: [[Sessions lobe]]

## What we did
- Built the **EP01 0:40 "The paycheck isn't what you think"** scene (`stix-video/src/ep01/Paycheck.tsx`, composition `EP01-Paycheck`, 49.9 s): $60K ÷ 12, a rolling $5,000 coin, 3 monsters (TAXES, SS + MEDICARE, HEALTH + 401K) bite chunks out, live count-ups to $1,790 and $3,880, a "varies by state" lower third, the LARP GAP bars ($5,000 vs $3,880), and main character / side character cards. Preview: `previews/ep01-paycheck-v1-preview.mp4`.
- New gags (`Gags2.tsx`): JawDrop and ScratchFreeze ("YEP, THAT'S YOU." with a record scratch) are used here; SmokingCalc, WalletMoths and SweatFlood are ready for 1:50.
- New shared kit (`Kit.tsx`): line timing, VO + captions + ducked music, Pop/Card/CountUp/LowerThird/Stage. Each remaining section is now a small file.
- 11 new synthesized SFX (chomp, scratch, womp, thud, gulp, coin, check, levelup, growl, boing, fizz).
- Camera now stays inside the room on punch-ins (no dark edge strips).
- **Emotion color grade** (Johnny's request) → `MoodGrade` + rule in [[style-bible]].
- VO for 1:50 "Follow the money" (m01–m12) generated in voice A, **before** Johnny rejected that voice. They're placeholders only.

## Decisions (Johnny's words)
- "color code scenes where emotion is visually shown on screen (… I am angry -> red is shown on the screen …)"
- Via the HQ session: voice A rejected ("I do not like this voice AT ALL, it sounds like the voice was just deepened"). Voice generation is paused until he picks from the lineup (his clone with no pitch shift, or Kokoro voices). Then all VO gets regenerated, and the scenes re-time automatically.

- Johnny: "use the voice that I chose" → **Voice B** (Kokoro 50% Fenrir + 50% Adam). HQ regenerated all narrator lines; this session re-rendered the hook + paycheck previews in Voice B.

- Johnny: background sets should change and match the words → 6 new sets (`Sets.tsx`) + whip-pan `SetSwitch`, wired into the hook and paycheck scenes.
- Johnny: Stix should sound like a realistic human reacting, male → lineup A/B/C → he picked **"B"** (his own clone, no pitch shift, high emotion). Stix lines rewritten with reactions; h02, p02, p06, m04, m11 regenerated. Previews: `previews/ep01-hook-v2-preview.mp4`, `previews/ep01-paycheck-v2-preview.mp4`.
- Blocked: installing Dia (real gasps/laughs) was denied by the permission check. Needs Johnny's OK.

## Open questions
- None for this scene. Johnny to watch the Voice B previews.

## Next steps
1. Build the 1:50 "Follow the money" scene (bucket + pipes, receipt total, takeout stack, the car eats, −$248 puddle; gags SmokingCalc, WalletMoths, SweatFlood; grade anger/sad/shock), using the m01–m12 clips as timing placeholders.
2. Then 3:50 Leak #1 → outro, same pattern (1 file per section), then join everything into one `EP01` composition and master to −14 LUFS.
