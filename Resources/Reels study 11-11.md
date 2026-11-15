---
tags: [stix-side-quest, research, skill]
status: active
updated: 2026-11-11
---
# Reels study (2026-11-11): editing, motion graphics, hooks, testing
Lobe: [[Skills lobe]]
Related: [[Pair 1 no-views review + stickman restudy]] · [[Paper Billions study]] · [[EP02 rework plan]] · [[video-playbook]]

How I watched them: Instagram captions and stats came from the page. Reel 2 got a full scene-by-scene analysis from vidIQ (10 credits; 5 left until Dec 6). Reels 3 and 6 were sampled frame by frame in the browser. Reel 6 was viewed small, so its fine details are approximate.

| # | Reel | What it is | Proof it works | Take for Stix |
|---|---|---|---|---|
| 1 | nick_saraev (DaagbUMP8Tg) | Promo for Anthropic's official **claude-code-setup** plugin (scans a project, suggests hooks/skills/subagents/MCP) | 6.8K likes | A tool, not a style. It's in the Anthropic Directory; it could suggest automations for the Remotion pipeline |
| 2 | afterhourtheories "How Google will win the AI race" (Dfj4y8RvsRU) | 1:53 2.5D animated explainer, stick-figure-plus character | **26.1K likes in 1 day** | **The motion-graphics bible:** see below |
| 3 | stickmanssportjourney "SAVE THE GYM · PART 1" (DfTt5KgjSje) | 60 s stickman story Short with money stakes | 3.3K likes, 50 comments | **Serialized story Shorts + comment vote decides Part 2** |
| 4 | heystevetan "Founder X" (DfkDDO4o_i2) | A Claude skill made from 20 founders' principles to pressure-test ideas | 510 comments (comment-gated) | We can't get his skill (it's sent by DM), so we built our own evidence-first version into [[video-playbook]] §5 |
| 5 | erika.prompts "3 hooks" (DfSa0c_uH6x) | Anticipation / wrong-place / danger hooks | 68 likes (weak proof) | Useful for **Shorts cold opens only**; the formulas match what we see in stickman hits |
| 6 | sarvesh_visuals "Raw vs Final" (DbBnxQ_Rrt1) | A talking-head edit: punch-ins, pop-up numbers, graphic cutaways, an avatar/emoji cutaway | 3.3K likes | A "pattern interrupt every 2–3 s" system. Ours is animated, so we translate it (below) |

## Reel 2: the techniques to copy (ranked by retention impact)
1. **Hub-and-orbit layout:** the character stays in the center and info cards snap in around him, each with a connector line. Lots of info, no eye fatigue. → Use it for the 3 cracks and the 4 buffs.
2. **One SFX per visual element**, every 0.5–1.2 s (pop, click, ping, snap). Music drops out on punchlines.
3. **Number odometers:** numbers roll up fast instead of appearing static ($2,310 rolling up, miles ticking).
4. **3-layer parallax:** foreground props/UI, midground Stix, background scene, with a slow push-in on every shot. → Our FLUX backgrounds become the back layer, plus a separate foreground prop layer.
5. **Small modular cards** (screenshots, logos, receipts) instead of full-screen takeovers. We keep square corners (style bible).
6. **Match-cut time jump:** a desk calendar flips fast while the camera holds. → **Day 1 → Day 7 → Day 30 jumps in EP02.**
7. **Objects as characters:** a phone or car with stick legs. → The DoorDash app phone walks in; the car-monster.
8. **Whip-pan transitions** between places (kitchen → parking lot → tax desk).
9. **Fourth-wall break at the end:** a play button points at the viewer → an end-card bridge to the next video.
10. Hook: a dramatic setting (storm, flying headlines) plus an instant contrarian line within 2 s.

## Reel 3: the stickman story Short formula
- **Persistent clock HUD top-left** ("11:59 PM", "9:00 AM", "5:40 PM") → a story with a ticking clock. That's our Day counter.
- **Money stakes + a deadline in the first 15 s:** a bank letter "$50,000 BY DEC 1" → a "$50,000" tournament poster.
- Big 2–3 word captions in the lower third (white, black stroke), a character name tag ("REX · OWNER, IRON EMPIRE"), a phone-screen POV.
- **Ends on a choice card: "MEET HER? / BLOCK HER?"** → "Comment which, most votes decide Part 2". Comments became votes, and votes become the reason to come back.
- → **New Shorts lane: "Stix's Rent Run" Parts 1, 2, 3…** Viewers vote on the money choice (take the order or skip it, bike or car, pay the card or save). Real math decides the result.

## Reel 6, translated to animation (we have no face cam)
- Punch-in or reframe every 2–3 s (we have `Camera.tsx`; tighten it).
- A big number pops in exactly on the spoken number (odometer, item 3 above).
- Cutaway every ~5–8 s: a screenshot card, a logo, a mini skit or a Stix face close-up.
- An emoji/avatar-style reaction cutaway = our Stix face close-up + mood SFX.

## Hooks for Shorts (reel 5, plus what the stickman hits do)
- **Anticipation:** something is about to happen (the rent notice slides under the door; the gas needle drops toward E).
- **Wrong place:** something that doesn't belong (Stix delivering food on a skateboard in the snow).
- **Danger:** a near miss (Stix's card hovers over "Pay $1,000"… balance $997).
Use one per Short in the first 1.5 s, before any narration.

## Honest limits
- Likes on Instagram reels are not YouTube views. Reel 2's channel and topic (Google/AI) have a far bigger audience than money explainers.
- No editing trick makes a video "10×" on its own. The data from [[Pair 1 no-views review + stickman restudy]] says **premise + packaging + distribution decide most of the outcome**. Editing decides whether people who click *stay*. Both matter; editing alone won't rescue a weak premise.
