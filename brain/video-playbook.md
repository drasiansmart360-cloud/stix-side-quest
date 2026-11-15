# Video playbook: permanent rules for EVERY video and Short (auto-loaded)

Johnny (2026-11-11): "instead of adding everything as a skill, I want you to remember this and keep these new 'skills' into permanent knowledge that is stuck with you everytime we create a video or short." This file is imported by `CLAUDE.md`, so it loads every session. Sources: [[Reels study 11-11]], [[Pair 1 no-views review + stickman restudy]], [[Paper Billions study]]. Style details stay in `style-bible.md`.

## 0. Upload schedule (Johnny 11-14)
Johnny (11-14): "Okay lets do the change starting now, and rebuild the whole setup around it." Replaces "1 long-form + 2 Shorts every 2 days". Full plan: [[05-november-plan]]; analysis: [[Channel analysis 11-14]].
- **Long-form:** 2 a week, **Mon + Thu 1:00 pm CT** (8-9 a month). **Shorts:** 1 a day at **12:00 pm CT**; on long-form days the Short goes at 12 pm and the long-form at 1 pm.
- **Shorts mix:** 4 a week are cutdowns from that week's long-form skits (Related video = the long-form, set once it is live) + 3 a week **Stix's Rent Run** with a comment vote. Every Short is also posted to TikTok + Instagram Reels ([[09 TikTok + Instagram setup]]).
- **Sunday:** weekly review, then ONE rule to beat next week (the "One Better Rule").
- **Kill trigger:** after 8 skit-first long-forms (about 4 weeks), if the median is under 100 views, change the format, not the schedule.
- **Why:** per-video reach is the bottleneck, not volume; EP03 quality suffered at the old pace; the Claude usage limit was hit mid-build; mass-produced pace is the inauthentic-content risk. Targets (estimates): 30 days Shorts 500-2,000 views avg and 50-150 subs; 90 days 300-1,000 subs; YPP 4-8 months; $4K/month is a 9-12 month goal.
- Every Short's numbers come from its long-form's math sheet (or the Rent Run sheet); mark unknowns 🔎, never invent.

## 1. Who does what (agent team, to save usage and work faster)
Johnny: "utilize and sort agents to perform task that they are best at to minimize usage credits, work faster, and also use Fable 5.2 as the 'Head' of everything before it is shown to me (so it works the hardest tasks that are needed)."
| Agent (`.claude/agents/` at the vault root) | Model | Best at | Never |
|---|---|---|---|
| `stix-scout` | Haiku | Stats pulls, YouTube searches, comparable-video view counts, caption/transcript reading, dashboard number updates | Writing scripts, making final calls |
| `stix-writer` | Sonnet | Scripts, Shorts, titles/descriptions, math sheets, metadata JSON | Publishing, final verdicts |
| `stix-builder` | Sonnet | Remotion scenes, VO/SFX/music generation, renders, thumbnails code, audits | Changing scripts or numbers |
| **`stix-head`** | **Fable 5.2** | **The Head:** reviews EVERYTHING before Johnny sees it, runs the go/fix/kill verdict, does the hardest thinking (premise, hook, packaging, honesty) | Bulk data pulls or routine edits (hand those down) |
- **Flow:** scout gathers → writer/builder make → **head reviews and approves or sends it back** → shown to Johnny. Nothing reaches Johnny without a head pass (the main chat may do tiny fixes itself).
- Run independent agents in parallel (scout + builder at once); agents never edit the same files.
- Cost honesty: Fable is the most expensive per token, so it only gets judgment work with a short, complete brief (the files to read, the question to answer). Haiku and Sonnet do the volume.

## 2. Edit kit v3 (every long-form and Short)
- 3-layer parallax (FLUX scene · Stix · props/cards) + a slow push-in on every shot; reframe or punch-in every 2–3 s.
- One SFX per new element (pop/click/ping/snap); music drops out on punchlines.
- Every spoken number = an **odometer** roll-up that lands on the word (JetBrains Mono).
- Time jumps = **calendar-flip match cut**; place changes = **whip pan**; lists = **hub-and-orbit** (Stix center, square cards snap around him with connector lines).
- **Objects as characters** (the app phone with stick legs, the car-monster); cutaway every 5–8 s (screenshot card, logo, Stix close-up, mini skit).
- Persistent **top-left HUD** (clock/day + money bar vs the goal line) whenever there's a deadline.
- **Fourth-wall bridge** into the end card (Stix points the play button at the viewer).
- **Polish checks (from [[Video study OtbLL6OBNE4 raw]], start EP03):** depth blur on the FLUX background layer, coloured (not black) shadows under Stix and cards, eased camera glides between cuts, consistent ink-line weight. Before stix-head, stix-builder compares extracted frames to one reference frame, one check per topic.
- **On-screen numbers (11-12, mistakes #26):** every number in captions, cards, bars and props is shown as digits with thousands commas and comes from the math sheet; builders never invent a value for a visual. stix-head's frame check includes "digits + sheet numbers only". VO is Whisper-checked line by line, and Johnny's one listen-through is a gate before upload.
- **Painted 2D look (11-12, Johnny):** Stix, props and scenes match the shaded, thick-outlined painted style of the EP02 v3 thumbnails (style bible "Painted 2D look"); `Stix.tsx` + props kit upgraded before EP03 renders.
- **From [[Reels study 11-13]] (start EP03), use where they fit:** a **build-up board** (a persistent table/chart that adds one cell or row per spoken line; the main "tracker" of a video) · **explainer cards** for definitions (one template: cream paper, ink line art, one accent colour, a quote footer; 1 idea per card) · **chapter tracker** "N/total" in the HUD · **myth → contradict** hook and a "this won't work unless…" rehook mid-video · **one-word keyword captions** on key beats · comment-keyword CTA only for something we really deliver · a short **8-bit gag** (3–5 s) allowed for game moments; never a whole-video style.
- **Show, don't calculate (Johnny 11-14, after EP03):** "these videos utilize TOO much math and not enough real-life application or visual examples/skits/scenes to elaborate instead of describing it with words." From EP04: every idea is shown as a real-life scene or skit first (what it looks/feels like in someone's day), and the number comes after as the punchline. Max ~1 on-screen number per 20–30 s; no back-to-back number cards; tables/boards only as a quick recap, never the main event. If a line explains something in words, replace it with a scene that shows it.
- **No visual covers another (Johnny 11-14):** a new pop-up, card, prop, caption or effect never overlaps text, a face or another card. Each element gets its own screen zone; when something new enters, the old one moves or leaves first. stix-builder runs an overlap sweep (frames every 0.5 s, check every pop-in) before stix-head, and stix-head's frame check includes "nothing blocks anything".
- **From [[Video study 11-14]] (Head-approved, start EP04):** numbers live on in-scene props (price tag, receipt, sign, clock face): the object shows the amount, the label comes after · **zone map:** fixed screen zones, one hero per shot, the old element exits 0.2 s before the new one enters · **skit ratio:** ≥80% of runtime has a character acting, ≤10% on cards/boards, skits held 4–8 s · cast colour-coded, name label on first entry only · **real-life ending:** last scene = one action in the viewer's own day + a one-word comment question · **crop guard:** at max camera zoom nothing sits within 5% of the frame edge; banners have a minimum font size; the 0.5 s sweep checks crops as well as overlaps.
- Plus all style-bible rules (3–5 word captions, square corners, Voice D, Stix silent faces + mood SFX, real screenshots with source tags, logos, the end-screen zones).

## 3. Premise + packaging (what the data says decides views)
- Stickman audiences click **"What If… you"** premises with stakes; faceless "real math" lessons get under 500 views. Real math goes **inside** a story with a goal and a deadline.
- Title = the question in the viewer's head, ≤60 chars. Thumbnail ≤3 words + one red number + panicked Stix, readable at 320×180. (Role A only; all thumbnails follow **Thumbnail template v6** in the style bible: 3 roles A number / B mechanism / C before-after, max 3 elements, labelled numbers, no caution triangle.) **Custom thumbnail set and verified via API before publishing.**
- Hook: a number or shock in 5 s, a paradox, "short answer… long answer starts on Day 1".
- A comment vote early (~1:00) and paid off at the end.

## 4. Shorts
- One hook type in the first 1.5 s, before narration: **anticipation** (something about to happen) · **wrong place** (something that doesn't belong) · **danger** (a near miss).
- Lane **Stix's Rent Run** (`shorts/rent-run-series.md`): serialized parts that end on a money choice; the comment vote decides the next part; real math in the reveal.
- Shorts math always comes from the long-form math sheet (mistake #25).
- **Shorts safe zone (EP03, 11-14):** Stix's head stays above y≈1,500 of 1,920 even at max push-in (YouTube's handle/title/related pill sit below); captions ~y 1,000; nothing in the right rail. Hide the "!" marker on the disclaimer line. Johnny sets Related video = the long-form on every Short.

- **From [[Reels study 11-15]] (Johnny: "the script change for emotion/buildup, and strange hooks"), start with scripts written after 11-15 (EP07 + new Shorts):**
  - **4th hook type: rule-world.** "In my town / In this world" + one absurd rule that makes money visible, and the rule is already on screen in frame 1 (e.g. bank balances float over heads). It's told as 2–4 s vignettes of recognisable people, escalating to a punchline. Test it as a pilot Short before any long-form uses it.
  - **Emotional buildup arc** for cold opens and series finales: ritual → payoff → loss → time skip → role reversal. The callback reuses the same place and sound.
  - **Life counter:** one small corner counter that rises, freezes, then moves once at the end (it lives in the top-left HUD). It carries the feeling without narration.
  - **Feeling lines** in a calm upright serif, second person ("You were 19…"); Anton stays for shock numbers.
  - **Emotional endings:** a share CTA ("Send this to someone who…") + one memory question. "Wait for the ending" only if the last 5 s really flip the meaning.

## 5. Honest test: before AND after every upload (done by `stix-head`)
Johnny: "no emotional support answers I need true honest backup evidence that it is going to work or fail and continue by noting the mistakes, fixing problems, and doing one thing better than the last vid posted continously."
**Before (verdict first, numbers, sources; never "this will go viral"):**
1. Evidence: YouTube API search for 2–3 queries matching the premise *shape* (last 90–180 days, by views) → split comparables into small faceless/animated channels (<10K subs; this predicts us) vs everyone else (the ceiling). Add our own last 3 results from `brain/verdict-log.md`.
2. Founder panel (sharp questions, beware survivorship bias): Graham "do people want it? show numbers" · Bezos "title + thumbnail first: would a stranger click it over the 3 videos beside it?" · Thiel "what does this say that most money videos miss?" · Jobs "one idea; cut the rest" · Hoffman "ship by the deadline" · Ries "which metric proves it, and what changes if it fails?" · Donaldson/MrBeast "first 30 s keeps >70%? a wow in the thumbnail?" · Fried "can we repeat this on schedule?"
3. Gates (FIX on 1–3 blocks upload): 1 demand · 2 packaging · 3 hook · 4 retention design (2–3 s picture changes, SFX per element, ≥3 open loops, numbered sections, a gag every 30–60 s, no silence >0.6 s) · 5 honesty (`audit.py` 0 FAIL, one number per quantity) · 6 distribution (2 Shorts point at it, pinned question, end screen).
4. Write the prediction in `brain/verdict-log.md`: 48 h + 7-day view ranges, P(>1K), P(>10K), the biggest risk, and fix triggers (CTR <2% after 500 impressions → swap thumbnail; avg % viewed <30% → rebuild the next first minute; 0 comments at 48 h → move the vote earlier).
**After (48 h and 7 days):** views/likes/comments (`YOUTUBE_GET_VIDEO_DETAILS_BATCH`) + retention (`YOUTUBE_QUERY_ANALYTICS`, filters video==ID, metrics averageViewDuration, averageViewPercentage; dimension elapsedVideoTimeRatio + audienceWatchRatio for the curve). CTR/impressions aren't in the API: ask Johnny for Studio's Reach tab. Score vs the prediction, log mistakes, then set exactly **one "One Better Rule"** the next video must beat; write it at the top of the next script. Update the HQ dashboard.

- **Low-heat renders (John, 11-12):** 60 fps and quality stay; render at low priority, --concurrency=2, one section at a time with 60 s cooldowns, --crf=18, ffmpeg -threads 4; never run FLUX and Remotion at the same time.
