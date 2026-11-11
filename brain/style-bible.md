# Style Bible — what Johnny wants (source of truth)

The stix-improve loop reads this first, every run. When Johnny gives new feedback, add it here **in his words** with the date, then apply it. Never delete a rule Johnny gave; mark it "superseded by …" instead.

## Channel
- **Name/handle:** Stix Side Quest · @StixSideQuest (chosen 2026-11-08).
- **Niche (locked):** side hustles and money moves with real math, framed as a video game. Don't drift topics video to video.
- **Audience:** US, 13–30 (core 18–30; under-18 views earn less because their ads can't be personalized).
- **Goal:** YPP monetization (from 1 Feb 2027 new channels need 1,000 subs plus 8,000 watch hrs, or 20M Shorts views in 90 days), then about $4K/month.
- **Video types:** Level 0 · Side Quest · Boss Fight · What If You… Never the same type twice in a row.
- **Budget:** $0 for tools. Free/open-source only (Chatterbox voice, YouTube Audio Library, coded thumbnails, Remotion on the ROG Strix G16).

## Voice & scripts
- Johnny narrates (Chatterbox clone of his voice first; if he's not satisfied, he records a script and we rebuild the clone).
- **Stix has a voice** (Johnny pitched up): short lines that fill dead space and keep the rhythm. No dead air, perfect placement.
- Tone: **a story the viewer is inside**, not reading out facts. Second person ("you") or a named made-up character (e.g., Marcus); both OK.
- **Modern slang now and then, in the beats right after a fact.** Johnny: "a little less slang, but the vibe feels more comforting and real" (2026-11-08). Target: 4–8 slang moments per long-form.
- Johnny's own wording beats mine. Approved line (2026-11-08): "you're broker than you realize… you've been larping a five-thousand-dollar income on a thirty-eight-eighty paycheck."
- Ask Johnny how he'd word key lines: mark them **[ASK JOHNNY]**.
- No swearing. Spoken disclaimer at the end ("education, not financial advice") is fine.
- Strong hook every video (number or shock in the first 5 seconds).
- Long-form **8–10 minutes only**. Shorts 35–55 sec.

## Shorts
- 2 a day: **one standalone on its own topic + one cliffhanger preview** cut from the latest long-form (it should feel like a cliffhanger).
- TikTok/Instagram (2026-11-08, Johnny: "C"): post the 35–55 s Shorts as-is on TikTok + IG now (reach only; TikTok Creator Rewards pays only for videos over 1 min). Add a 61–90 s TikTok cut of each long-form once we're near 10K TikTok followers. Setup: [[09 TikTok + Instagram setup]].
- **Shorts structure (2026-11-08, from Johnny's reference reel 1, robin_linkerpro): 8 blocks.** Hook → Lead → Body 1 → Open loop → Body 2 → Open loop → Body 3 → CTA. In our 35–55 s:
  - Hook (0–2 s) breaks the scroll pattern: number or shock.
  - Lead (to ~10 s) gives the reason to stay.
  - Each body is one fact with its real math.
  - Each open loop is one curiosity line ("but that's not even the worst part…").
  - The CTA points to the long-form or a follow.
  - **Cliffhanger Shorts** hold back the last body: the CTA becomes "full quest on the channel".
- Caption style borrowed from reel 2 (raycfu): a big two-tone title at the top (white + **gold keywords**) with a small open-loop subtitle under it, on top of our mixed caption fonts.
- Skipped from reel 2: the "comment a keyword → get a DM link" funnel. It needs a DM automation tool, we have no product to send yet, and YouTube doesn't support it. Revisit when there's a free guide or affiliate link to give away.

## ✅ CHANNEL VOICE = Voice D (locked 2026-11-10, Johnny: "Voice D")
- **Narrator = Voice D:** Kokoro blend **40% am_onyx + 60% am_michael** (`stix-tools/stix-video/voices/onyx40_michael60.pt`), speed **0.82**, crisp documentary style (picked from the Paper Billions lineup). `tools/gen_vo_kokoro.py` uses it by default with Paper Billions pacing (`pb_pause`): 0.25 s sentence ends, 0.45 s before a number, commas capped at 0.15 s. Test 11-10: **161 wpm**, 0 silences over 0.6 s. Sample: `references/voiceD-test.mp3`. EP01 stays in Voice B.

## ~~CHANNEL VOICE (locked 2026-11-08)~~ superseded 2026-11-10 by Voice D ↑
- **Narrator = "Voice B":** a Kokoro-82M style blend, **50% am_fenrir + 50% am_adam** (`stix-tools/stix-video/voices/fenrir50_adam50.pt`), speed 0.95, no pitch shift. Generate with `tools/gen_vo_kokoro.py`.
- Johnny's path to it: rejected his pitched clone ("I do not like this voice AT ALL, it sounds like the voice was just deepened"). Liked Fenrir but "just a bit too high pitched… needs a little more deepness like Adam, but not exactly to how deep his voice is". Picked **B** from the blends.
- License: Kokoro is Apache 2.0 → free and monetization-safe. Tick "Altered or synthetic content" on uploads.
- ~~**Stix** stays Johnny's Chatterbox clone pitched up~~ superseded 2026-11-08 ↓
- **Stix voice (2026-11-08, Johnny picked lineup "B"):** Johnny: "I want it to sound like a realistic human (non-copyright… monetized) that is experiencing what is happening with realistic human outputs" + "Stix should have a male-like voice". → Johnny's own Chatterbox clone, **no pitch shift**, high emotion (exaggeration 0.95, cfg 0.25, temp 0.85), `gen_vo.py` who="stix". Write Stix lines *acted*, with real reactions in the text ("Ohhh... no. No, no, no.", "Haha!", "Ugh...", "Bro...", "Wait. Wait, wait, wait..."). Lineup file: `previews/stix-voice-lineup.wav` (A Chatterbox default, B Johnny clone ✔, C Kokoro Puck).
- Dia (Nari Labs, Apache 2.0) could add real gasps/laughs/sighs, but installing it was blocked by the permission check; it needs Johnny's OK.
- Never ElevenLabs (paid for monetization) and never clone a voice we don't have rights to.

## Narrator voice history (2026-11-08)
- Johnny: v1 "a little robotic"; v2 "a little more better, but blend a little of a deep-narrated story-teller voice to sound more professional (not robotic), make it also sound more clear (I feel like I hear distortion)".
- Reference he loves: the narrator of his Sociology Honors Project video (`stix-tools/refs/socio.wav`): 83 Hz deep, 160 wpm, expressive (5.7 semitones of pitch movement), short pauses (0.5 s), heavy lows, soft mids, airy top.
- Rule: blend **toward** that style with Johnny's own clone (−2.4 semitones, matched EQ, livelier, shorter pauses). Never clone the reference voice itself unless Johnny confirms whose voice it is and that it's OK to use (consent/licensing). Measure with `tools/voice_compare.py`.
- No echo/reverb or noise beds on the VO (they caused smear/"distortion"). Leveling = two-pass linear loudnorm.

## Signature gags (2026-11-08, Johnny's idea)
- Johnny: "a heart pumps through his chest going up and down with a heart pumping sound. These types of unique edits for a quick 2-3 sec clip should be implemented throughout the video and shorts."
- Each gag is a 2–3 s visual joke on a key line, with its own SFX. Library: `stix-video/src/components/Gags.tsx`.
  - Built: HeartPump (heartbeat), SoulLeave (ghost whistle), DollarEyes (cha-ching), WingedBills (flutter).
  - Built 11-08 (`Gags2.tsx`): JawDrop (boing), ScratchFreeze "YEP, THAT'S YOU." (record scratch + grayscale freeze), SmokingCalc (fizz), WalletMoths, SweatFlood. EP01 used so far: hook 4 + JawDrop + ScratchFreeze.
  - Ideas next: jaw drops to the floor, piggy bank cracks, sweat flood, brain loading bar, freeze-frame + record scratch "yep, that's you", calculator smoking, wallet moths, receipt unrolling forever.
- Frequency: about 1 every 20–30 s in long-form and 1–2 per Short (until Johnny says otherwise). Never repeat the same gag twice in one video.

## Stix = sound effects only (2026-11-08, Johnny — supersedes the Stix voice lines)
- Johnny: "instead of making Stix talk, maybe keep him to only sound effects (gasps, sighs, anger)".
- Stix never speaks words. He reacts with non-verbal sounds only: gasp, sigh, angry grunt/huff, laugh, groan, gulp. Remove his line VO (h02, p02, p06, m04, m11) and captions; keep his moments as reaction beats (face + sound + gag). Johnny's own voice is the source for the reaction sounds (his clone with no pitch shift, or record real ones). TODO: build them.

## Signature music (2026-11-08, Johnny)
- Johnny: "the background music sounds like it is used in most videos… find a top trending or unique audio track (not copyright) that only we will use".
- Trending/stock tracks can't be exclusive → we OWN ours: **Stix Quest Theme** (`tools/gen_theme.py`): chiptune quest motif + warm keys + swung lo-fi drums + coin-clink percussion. Files: `public/music/theme_bed.wav` (under narration), `theme_full.wav` (intros/gaps/outros), `stix_sting.wav` (2 s sonic logo for LEVEL/quest/level-up). Listen: `previews/stix-quest-theme.mp3`. Replaces `lofi.wav` in every scene.

## Background sets change with the words (2026-11-08, Johnny)
- Johnny: "I want the background scenes to change every so often… keeping it on one same background can be repetitive and boring, build some new scenes… but make sure it correlates to what is being said."
- Sets in `stix-video/src/components/Sets.tsx`: bedroom (reality / gut-check), dream (fantasy money), taxoffice (taxes / deductions), bank (take-home, interest, balances), office (job / salary), street (car), kitchen (food / delivery). Switch with `SetSwitch` (whip-pan + whoosh) on the line that names the place; about every 5–10 s, never mid-sentence. Add new sets when a topic needs one (gym, mall, phone UI, map…).

## Emotion color coding (2026-11-08, Johnny)
- Johnny: "color code scenes where emotion is visually shown on screen (just for example: I am angry -> red is shown on the screen or utilized to depict anger/the emotion felt)."
- Every scene gets an emotion grade (`MoodGrade` in `stix-video/src/components/Kit.tsx`): a screen-wide color wash + colored vignette that blends (~0.5 s) between beats. Captions and HUD stay ungraded so they're always readable.
- Palette: **anger = red** · **sad = blue** · **shock = hot yellow** (anger and shock throb) · **joy = warm gold** · **hope = green** · **dread = purple** · **shame/embarrassed = pink** · calm = no grade (brand teal).
- Use it in long-form and Shorts. Pick the feeling of the *beat* (money getting taken = anger, reality check = sad, comfort line = hope).

## Editing rhythm (from Johnny's reference video, 2026-11-08)
- New framing every ~2–3 s (reference median shot 2.3 s): wide → medium → close-up, push-ins, a shake on impacts.
- Word-by-word captions with accent-colored key words · numbers count up live · comparison bars · spotlight reveals · small joke stickers (Stix's side comments) · lower-third source labels ("IRS 2026").
- Study, don't copy: the reference is 3D; we stay 2D.

## Visuals
- Consistently **2D**. 3D is allowed whenever a scene calls for it (full permission).
- **Lots of sound effects, balanced:** not every second; one hit per beat or reveal.
- **Captions:** several beautiful, attention-grabbing fonts (not one font the whole time).
- Music: free tracks only, **zero copyright risk** (YouTube Audio Library).

## Thumbnails (Johnny's spec, 2026-11-08)
- 3 per long-form (A paradox/number · B mechanism · C emotion), all in Test & Compare.
- One focal point readable at 320×180 · ≤3 words, never repeating the title · extreme emotion on Stix · warm subject on teal · thick dark outlines + drop shadow · show the problem, never the answer · subject fills 40–50% · bottom-right 15% empty · one condensed font (Anton) · ≤3 visual elements · same mascot style everywhere.
- Drawn in code, no paid image tools.

## Titles & descriptions
- Written for Johnny, so he never types them. Titles must be "appealing, irresistible, make you feel like you need to click instantly", paired with the thumbnail.
- Number titles: YES, but change them if they don't perform.
- Honest: every number in a title appears in the video; never claim we did something we didn't.

## Schedule & process
- 2026-11-08 Johnny: "if I stop replying, work on tasks that you can work without my permission, and if you are done… make a question list full of everything you need." → Keep building anything that doesn't need approval (never publish, delete or pay). Collect open questions in `Questions for Johnny.md` (numbered, with a default answer for each so he can reply "defaults OK").
- **"The pair"** (Johnny, 2026-11-08) = one long-form + its 2 Shorts on the same day. He'll ask "when's the next pair done / how many pairs this week / projected". Answer from [[Pairs]] (keep it current). While building, post an update every 2 hours.
- 2026-11-08: Johnny wants every file he sends or Claude works on scanned for malware (Windows Defender `MpCmdRun -Scan -ScanType 3 -File <path> -DisableRemediation`) and checked for corruption (`.claude/skills/stix-improve/scripts/integrity_check.py`). Report findings; fix broken code; ask before deleting anything.
- Central time. Long-form every 2 days (1 pm weekdays / 11 am weekends); Shorts 12 pm + 6:30 pm.
- 2026-11-08 Johnny: "be ready to upload at the times you were scheduled (the most peak hours) starting tomorrow… but just for these startup videos, let me do the final touch or publish it after everything is set up." → For the launch videos, Claude renders, uploads as **Private** with title/description/tags/thumbnail, and lists the publish times. Johnny does the final touch and presses publish.
- Johnny approves scripts **weekly** until he hands that over. Johnny publishes at first; later Claude may publish.
- Launch once EP01 + 2 Shorts are ready. Weekly performance recap after launch (YouTube connector).
- Johnny can edit the dashboard too.

## Memory & tools (2026-11-08)
- Johnny: "connect this to my obsidian vault 'BruddaJohnJungle' or a new vault so it saves context for you to read and I don't have to tell the same process over again." The project lives at `BruddaJohnJungle/Stix Side Quest/`. `CLAUDE.md` loads every session; session notes go in `Sessions/`; his Obsidian edits are the latest truth.
- 2026-11-09 Johnny: "make it so I always allow you to use Multi Execute Composio Tools." Allowed in settings (permissions.allow). Publishing still needs his OK.
- 2026-11-09: channel renamed to **StixSideQuest** / **@StixSideQuest** (option A). Banner, 2-Step, contact email done. Left: ID/video verification, upload defaults.

## Decisions 2026-11-08 ("defaults OK" on [[Questions for Johnny]])
- Narrator voice **A** (−2.4 semitones, storyteller EQ). The Sociology narrator is style-matched only, never cloned.
- EP01 script approved as written. Music: Claude's original code-composed tracks.
- Pair 1 times (CT): Short A 12:00 pm · EP01 1:00 pm · Short B 6:30 pm. "Altered or synthetic content = Yes" on every cloned-voice upload.
- Gags: about 1 every 20–30 s in long-form, 1–2 per Short. Stix's voice stays as is. Export 9:16 files of every Short for TikTok/IG. Claude picks topics (lean on [[Story worlds]]).

## Autonomy + parallel agents (2026-11-09, Johnny)
- Johnny: "you have full permission to do tasks and work without me… if there needs to be my input tell me what you selected… and ask if I want to change, but until then create the whole video".
- Johnny: "split these tasks into YouTube agents, and reloop it to process the videomaking faster than doing 1 task at a time" → run independent jobs (Shorts, Publisher prep, Reviewer fact-check) as parallel agents; the long-form editor keeps its own files so agents never edit the same file.

## Decisions 2026-11-09 ("defaults OK" on EP01 build choices)
- Stix Quest Theme under every video + sting on section title cards. Paper-slam section title cards (~2.6 s). Stix sounds-only set approved.
- Narrator slang beats right after facts ("Lowkey", "Fr", "No cap", "valid"): Johnny said "Yes, add slang".
- On-screen estimate lower thirds for every derived number; outro keeps "I'm Johnny" in the AI narrator voice (disclosed). AI-disclosure line on every description.
- Short B cliffhanger hides the big total; end screen = last 12 s (video left, subscribe right).

## Stix = faces only, NO sounds (2026-11-10, Johnny, supersedes "Stix = sound effects only")
- Johnny: "the sounds for Stix sound unrealistic, just give him facial emotions that are very expressive and easy to understand."
- Stix makes no sound at all. His reaction beats stay as silent moments: the music swells (not ducked) and his face does the work.
- Faces (`Stix.tsx`): neutral, happy, laugh, determined, shocked, angry, sad, despair. Each has big readable features plus an FX (tears, anger vein + red face, shock lines, blush, gloom lines), a squash "pop" when the feeling changes and a game-style emoji bubble for 1.8 s. Gallery: composition `QA-StixMoods`.

## No background hum (2026-11-10, Johnny)
- Johnny: "I hear a buzz sound in the background which can be very annoying or irritating."
- Cause: the theme's sustained sub-bass note + a constant noise floor/crackle + a 55 Hz drone SFX (76% of the energy in quiet gaps was below 160 Hz).
- Rule: no sustained sub-bass, noise floors or drones under narration. Music is high-passed at 110 Hz; every master adds a 70 Hz high-pass. Check quiet gaps with `stix-tools/quiet.py` before calling a mix done.


## EP02+ upgrade from the Paper Billions study (2026-11-10, Johnny)
Study: [[Paper Billions study]]. Johnny: "replicate the voice, the animation style/editing style, captions (keeping 3-5 words each line), try implementing quality motion graphics. Also, do not use italic font instead a brand font that will be unique to use, stop and use real screenshots from Google or Pinterest, cut deadspace (anything above 100ms), Not every popup needs to be animated but keep it interesting, and do not round corners for box, images, and labels."
- **Captions:** 3–5 words per line, on every narrated line. One line at a time, key word in accent color.
- **Brand font, never italic.** Default pick (Johnny can change): **Bricolage Grotesque ExtraBold** for captions and labels (free, OFL, unusual shapes that look like ours), **Anton** for big numbers and thumbnails, **JetBrains Mono** for clocks, receipts and HUD numbers. Retire Bangers and Permanent Marker (they're slanted). This supersedes "several fonts the whole time" in Visuals.
- **Square corners everywhere:** boxes, images, screenshots, labels, lower thirds, buttons (border-radius 0). Thick dark outline + hard drop shadow instead.
- **Real screenshots:** news headlines, official pages (IRS, BLS, the app's own pay page), real posts and real photos, framed in a square box with a small source tag ("Source: IRS.gov"). Never full screen and never left raw: always cropped, annotated or highlighted (that's what keeps it fair use and not "reused content"). Pinterest/Google Images are only for *finding* an image; we use it only when the original source is clear and it's news, official or free-licensed (Wikimedia Commons, Unsplash, Pexels). No other creators' art or thumbnails.
- ~~**Dead space:** no gap longer than **100 ms**~~ (superseded 11-10 by the Paper Billions pace, below). Old rule: no gap longer than 100 ms between narrated sentences (measure it; trim in `gen_vo_kokoro.py`). Visual beats that need a pause get covered by a SFX or a picture change, not silence.
- **Motion:** quality motion graphics (number counters, data-as-objects, split screens, clock HUD), but **not every popup animates**: about half of the elements just cut in, so the animated ones hit harder.
- **Story formulas from the study:** paradox hook → "The short answer…" → "The long answer starts…"; numbered "cracks"/levels; every big number turned into *your* number; 2–3 s side-character skits every 30–60 s.
- **News-jack lane:** a money story that hits regular people → a "Why ___ Just ___" video within 72 hours (Johnny OKs the topic).
- **Narrator voice:** our own Kokoro blend in the crisp, dry documentary style (we never clone the reference). Lineup to pick from: `references/doc-voice-lineup.mp3` (A–D; C and D match his ~165 wpm). **Johnny picked D (2026-11-10).**

## Johnny's answers on the EP01 build choices (2026-11-10)
- **Music per scene (supersedes "theme under the whole video"):** Johnny: "I like the theme song, but maybe not for the whole entire video, different sound tracks that fit with the scene and the sound effects in the scene should be played as well." → The Stix Quest Theme plays only on the intro, section title stings and the outro. Each scene gets its own bed that fits its mood (tense / curious / sad / hopeful / hype / heist-clock), all made by us in code (`gen_music.py`), no hum (110 Hz high-pass). The scene's SFX always play on top.
- **Stix gets sound again, in clear quality (supersedes "faces only, NO sounds"):** Johnny: "If you can also make a clearer-voice (i guess sound effect) sound for Stix the way you did for the narrator, it would be amazing, but yes keep the sound effects" + "make sure the audio from stix's voice is clear quality but still unique to his character." → Stix makes short, clean reaction sounds and interjections (gasp, "huh?!", "ohh no", "ayy!", "bro…", sigh, laugh), made with Kokoro like the narrator (clean, no clone artifacts) and his own distinct timbre. The expressive faces stay. Lineup: `references/stix-sound-lineup.mp3`.
- **Slang:** "add little slang". Keep 4–8 per long-form, right after facts.
- **No inconsistent numbers:** Johnny: "I want no inconsistencies, if the first is 19 than it should be 19 in the second." → Once a number is said, every later mention (VO, card, lower third, Short, thumbnail, description) shows the same value. If a different scenario gives a different number, don't show the second number at all unless the narration explains it. EP01's "~23 months" lower third was changed (11-10).
- **Brand logos:** Johnny: "Add brand logo just to be visually appealing to the eye." → When a real brand is named (DoorDash, the IRS, Nvidia…), show its real logo small and square-framed next to the name, for recognition only (editorial use: never imply a sponsor, never edit the logo).
- **Always do the extra steps:** Johnny: "always remember to do the extra steps that make audiences want to click on a video or stay on a video." → Every video gets the full click/stay checklist without being asked: question title, 1–2 word + number thumbnail, hook in 5 s, open loops, numbered sections, a picture change every 2–3 s, logos and real screenshots, a comment question, chapters, end screen.
- Kept as is: title cards, rewritten lines, the outro "I'm Johnny", the AI disclosure, Short B's cliffhanger, the end screen.

## Johnny's answers on the Paper Billions questions (2026-11-10)
- **Fonts:** defaults OK (Bricolage Grotesque ExtraBold captions/labels, Anton big numbers, JetBrains Mono clocks). Johnny: "italics can be added, but when it is emphasizing something like a place or a certain name that has emotion to its name + bold". → Italic is allowed **only** as bold-italic on an emotional place or name ("*Ohio*", "*the IRS*"); everything else stays upright.
- **EP02 rework:** yes. Paper Billions hook formula + numbered "cracks" for the 4 costs.
- **Screenshots:** OK as written above.
- **News-jack lane:** "yes, pitch only". Claude pitches a "Why ___ Just ___" video within 24 h; Johnny decides.
- **Pacing (supersedes the strict 100 ms dead-space rule):** Johnny: "I don't want it to be strict, but the way the narrator spoke in the video I sent… is the pace I want you to match for the videos." → Match the Paper Billions narrator: **~155–160 wpm overall**, short natural pauses at sentence ends (~0.25 s), a slightly longer beat (~0.45 s) right before a big number or reveal, commas ~0.15 s. Still no dead air: no silence over ~0.6 s unless a skit or SFX fills it. `gen_vo_kokoro.py` does this automatically; measure wpm on every episode.

## Stix = faces + mood sound effects, NO voice (2026-11-10 night, Johnny — supersedes "Stix gets sound again, in clear quality")
- Johnny: "I do not like stix's sound, it sounds very robotic, maybe don't give it any sound effects or a voice, and just keep it to facial expressions and sound effects to help emphasize the mood/feeling that Stix is in."
- Stix makes **no vocal sound at all** (no voice, no gasps, no Kokoro or clone sounds). His feelings come from his face + **non-vocal mood SFX**: e.g. shock = record scratch / zoom hit, sad = slow sad-trombone or rain, anger = rumble / steam hiss, joy = chime / coin sparkle, dread = low heartbeat (no sustained sub-bass, see the no-hum rule), shame = small "womp". The Stix sound lineup is retired.

## Answers 2026-11-10 night (Still open list)
- Re-render EP01 + both Shorts before Thursday with the new choices: **yes**.
- Real brand logos next to names + our Stix logo as YouTube's branding watermark (Studio → Customization → Branding): **yes**.
- EP02 stays **Sat 14 Nov 11 am CT** (slip to Mon 16 only if not done Fri night).
- EP02 titles = the question in the viewer's head: **yes**. EP02 thumbnails = 1–2 words + one red number + panicked Stix: **yes**.

## Dashboard follows the channel (2026-11-10, Johnny)
- Johnny: "update this dashboard anytime any updates to the YouTube channel is created." → Every session that changes the channel updates the HQ dashboard before it ends (see CLAUDE.md). The HQ loop compares video count and stats each run and logs any change it finds.
- Clarified (2026-11-10): "if any posts, thumbnails, or shorts are uploaded, update this data, and update the statistics of the channel daily." → HQ dashboard has an **Uploads** table (every video/Short: type, status, thumbnail set, views, likes, comments) and a **Channel by day** table. The HQ loop refreshes both once a day (Composio YouTube if connected = free; else vidIQ, 5 credits, paused under 10 credits).

## Detailed scenic backgrounds, stick-figure Stix (2026-11-10, Johnny)
- Johnny (sharing Ronnie Finance `ubxQLASBL5s`): "This video uses beautiful, high-quality detailed background (scenic picture), I want you to utilize this while still keeping that stick-man form."
- → From EP02 on, every set is a **detailed illustrated scene** (comic style: clean outlines, soft shading, real perspective, story props that match the line), and Stix stays the same coded stick figure animated on top. One fixed style prompt so every scene matches. Study: [[Ronnie Finance backgrounds study]].
- Source at $0: local FLUX.1-schnell (Apache 2.0) on the RTX 4080. Johnny OK'd the download 11-10 (real size ~34 GB: diffusers weights). Env `stix-tools/flux-env`, model `stix-tools/models/FLUX.1-schnell`, generator `stix-video/tools/gen_bg.py` (4-bit transformer, 8-bit T5, CPU offload; one fixed STYLE prompt; scenes have no people, Stix is drawn on top). Writes `public/<ep>/bg/<id>.png` 1920×1080.
- Test 11-10: 3 EP02 backgrounds look right (kitchen, parking lot, tax desk), ~1 min each. The model scrambles any text ("Galver Prices", fake gas prices), so prompts keep signs/screens blank and all real words and numbers are Remotion overlays (one number per quantity).
- **Locked for EP02 (2026-11-10, Johnny: "Do what you recommend is best")**: this FLUX comic style is the EP02 background style. Scene prompts must ask for *blank* signs/screens/boards and never name prices or words (asking for "a sign showing prices" makes the model write gibberish). Make 2–3 seeds per scene, keep the cleanest, and cover any small stray text with props/overlays. Blank boards and screens are where our real numbers go (Remotion overlays, square frames).

## Launch date change (2026-11-10, Johnny)
- Johnny: "Im going with wednesday" → Pair 1 publishes **Wed 11 Nov** at 12:00 / 1:00 / 6:30 pm CT (was Thu 12 Nov). EP02 stays Sat 14 Nov.

## End screen layout (2026-11-10, Johnny)
- Johnny: "the video element for the endscreen is a big bugged, so try to put it lower as it blocks out the undertext... keep this minor mistake for this video only, fix this inconsistency for later videos."
- From EP02 on, the last 12 s are an **end-screen card designed for YouTube's elements**: leave the video box (left) and Subscribe circle (right) zones empty, put them low in the frame, and keep all captions/text ABOVE those zones (top ~40%). Draw faint placeholder outlines while editing so the real elements line up, then remove them before the final render. EP01 stays as is.
