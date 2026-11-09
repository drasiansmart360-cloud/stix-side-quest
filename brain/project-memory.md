# Project memory: everything we did (auto-loaded every session)

Compact record of the whole project so far. Full word-for-word chat: `Sessions/2026-11-07 to 11-09 Full cloud chat transcript.md`. Update this file at the end of every session (add to the timeline, update "Where we are now").

## Where we are now (update every session)
- **EP01 BUILT (11-09):** `stix-tools/stix-video/previews/ep01-full-final.mp4`, 8:19, -14 LUFS. Day-1 Shorts: `previews/shorts-day01-A-final.mp4` (49.6 s), `-B-final.mp4` (47.8 s). Stix = sounds only everywhere; theme music everywhere. New: `Scene.tsx` data-driven engine (sections = data in `src/ep01/Sections.tsx`), `Ink.tsx` kit, `Gags3.tsx`, `src/shorts/Vertical.tsx`. Render per section: `sh tools/render_ep01.sh [Part]`, then `sh tools/master_ep01.sh`. Upload steps: [[EP01 upload checklist]]. **Waiting on Johnny:** watch + answer [[Questions for Johnny]] "EP01 build choices (11-09)". Session: [[2026-11-09 EP01 full build + Day-1 Shorts]].
- **Channel live and set up:** StixSideQuest · @StixSideQuest · ID `UC0TJx-hQfy2fKQpYN7E5rgQ`. Done: profile pic, banner, About text, keywords, US/English, not made for kids, phone verified, 2-Step, contact email.
- **Left on the channel:** ID/video verification (for Test & Compare), upload defaults.
- **Laptop (ASUS ROG Strix G16, Windows):** steps 1–3 ✔ (11-08): Node 26, Git 2.56, Python 3.12 (use `py`; the `python`/`python3` aliases open the MS Store), Playwright + Chromium installed at the project root (`package.json`), `.gitignore` (node_modules, *.zip), test render of EP02–EP10 thumbnails OK. Git repo pushed to private GitHub `drasiansmart360-cloud/stix-side-quest` (branch main, commits as Johnny / his Gmail; Git Credential Manager signed in). Johnny's remaining checklist: [[08 Remaining setup]]; he'll say "setup done". Left: Obsidian Git plugin from step 4 (private GitHub repo `stix-side-quest` + Obsidian Git, custom base path "Stix Side Quest", 10-min auto backup). **Don't publish anything until steps 1–4 are done.**
- **Voice sample done (11-08):** Johnny recorded on his phone (1:36, 24 kHz mono, already clean: no hum, noise floor −76 dB). Raw is in `voice/johnny-sample-raw.wav`. Cleaned → `voice/johnny-sample.wav`: highpass 75 Hz, light afftdn, EQ (−2 dB at 250 Hz, +2 at 3.5k, +1.5 at 8k), slow dynaudnorm + 2.5:1 compression, loudnorm −18 LUFS / −1.5 dBTP, so the volume stays within ±1 dB (the first 20 s were 6 dB quiet). FFmpeg 9 installed via winget (`Gyan.FFmpeg`; restart the terminal to get it on PATH). Next: Chatterbox setup + test line.
- **Video pipeline (11-08), outside OneDrive so big files don't sync:** `C:\Users\johnt\stix-tools\`
  - `chatterbox-env/`: Python 3.12 venv, torch 2.6 cu124, chatterbox-tts 0.1.7 (RTX 4080 12 GB works).
  - `stix-video/`: Remotion 4.0.541. `tools/gen_vo.py <lines.json>` makes VO per line → `public/<ep>/vo/*.wav` + `durations.json` (Stix = rubberband pitch 1.38; trims only start/end silence). `tools/gen_sfx.py` synthesizes SFX with ffmpeg (no samples). `src/components/Stix.tsx` (same coin face as the thumbnails; moods neutral/shocked/despair/determined/happy; poses), `Caption.tsx` (mixed fonts: Poppins narration, Anton emphasis via *word*, Bangers for Stix, Marker for notes; captions on the right half), `src/ep01/Hook.tsx` (timeline built from measured clip lengths).
  - Hook test rendered: `out/ep01-hook-test.mp4` (30.6 s). Mix is at −18 LUFS; **master the final to −14 LUFS** for YouTube.
  - Not in git yet (the vault repo only covers the vault). TODO: own private repo or copy `src/` + `tools/` back.
- **Hook v2 (11-08 late):**
  - Voice: Johnny said v1 was "a little robotic".
    - New reference `voice_ref/ref.wav` = the most expressive 10.5 s of his sample (32.97–43.47 s). Chatterbox only reads about the first 10 s, and the old sample opened with 3.5 s of silence.
    - Best-of-3 takes per sentence, picked by pitch movement + pace.
    - One-word fragments merged into the next sentence (Chatterbox glitched on "So…").
    - His real breath before new thoughts, human-length pauses, room tone + small reflection.
  - Visuals: Johnny said "a lot of blank spots, change the camera angle".
    - `Camera.tsx`: keyframed punch-ins, pans and shakes on every sentence cue (`segments.json` = real sentence start times).
    - `Room.tsx`: a bedroom set that goes dark → lit, plus particles and a HUD.
    - Props pop in on every sentence.
  - Music: original, composed in code (`tools/gen_music.py`: tense pad + 85 BPM lo-fi), ducked under the voice. Swap for Audio Library tracks if Johnny signs in to YouTube in the browser pane.
  - SFX: whoosh on slide-ins, tick on each caption chunk, hit / riser / switch / sting / drip.
  - Preview: `previews/ep01-hook-v2-preview.mp4` (gitignored). SendUserFile to the phone failed with a network error.
- **EP01 body (11-08 night):** `EP01-Paycheck` (0:40, 49.9 s) is built, preview `previews/ep01-paycheck-v1-preview.mp4`. Shared `Kit.tsx` (one small file per section) + `Gags2.tsx` + emotion grade `MoodGrade`. 1:50 VO (m01–m12) exists as placeholders. **Narrator = Voice B (Kokoro fenrir50_adam50, `gen_vo_kokoro.py`); all EP01 narrator lines regenerated 11-08 by the HQ session. Previews re-rendered: `previews/ep01-hook-voiceB-preview.mp4`, `previews/ep01-paycheck-voiceB-preview.mp4`.** Then: background sets that change with the words (`Sets.tsx`) + **Stix = Johnny's clone with no pitch shift, acted reactions** (lineup B). Latest previews: `ep01-hook-v2-preview.mp4`, `ep01-paycheck-v2-preview.mp4`. Next: 1:50 Follow-the-money scene. Session: [[2026-11-08 EP01 paycheck scene + emotion grade]].
- **Pairs:** Johnny's term "pair" = long-form + its 2 Shorts. Tracker: `Pairs.md`. A 2-hour update cron runs in this session only (dies when the session ends; recreate it in new sessions while building).
- **Security (11-08):** Defender scan of the vault, Downloads voice file and stix-tools: no threats. `integrity_check.py` found 138 files OK. Fixed the garbled filename "07 Laptop setup ΓÇö…" → "—" (it broke the _Home link).
- **Launch timing (Claude's estimate, 11-08):** EP01 fully rendered about Wed 11 Nov → keep Thu 12 Nov 1 pm CT. Day 1 Shorts are possible sooner. Johnny publishes the launch videos himself; Claude uploads them as Private, ready to go.
- **Needed from Johnny:** voice check on the hook test, EP01 script OK (no [ASK JOHNNY] lines left; the only grep hit is the key line), 2–3 YouTube Audio Library music picks. Note: `shorts/day01-shorts.md` says Short 1 at 11:00 am, but the style bible says 12 pm. Fix it when the dates are shifted.
- **Next after setup (old plan):** step 6, Johnny records 1–3 min on his Tonor mic → `voice/johnny-sample.wav` → set up Chatterbox (free voice clone) → build EP01 in Remotion → launch (target was Thu 12 Nov; shift dates if needed).
- **To add on the laptop:** `permissions.allow` entry `mcp__Composio_for_you__COMPOSIO_MULTI_EXECUTE_TOOL` in `.claude/settings.json` (Johnny asked to always allow it; keep the hooks).

## Timeline
- **11-07** Johnny asked for an animated (2D, 3D when it fits) faceless channel: 1 long-form every 2 days (8+ min) + 2 Shorts/day, monetized, about $4K/month. Asked for a "Claude YouTube Management Team", 3 test thumbnails per video, a dashboard, his own voice (youtube.com/mrjohnnybaby), and research on what made animated channels succeed.
- Researched YPP: from **1 Feb 2027** new channels need 1,000 subs + **8,000** watch hrs/365d or **20M** Shorts views/90d. Big risk: the **inauthentic content** policy (mass-produced/templated content). Test & Compare = up to 3 thumbnails/titles, judged on watch time share.
- First concept "Stick to the Budget" (paycheck-to-paycheck stories); the handle was taken, so we switched niche.
- Higgsfield image generation needed a paid plan → all art is **coded** (SVG → PNG via Playwright). Mascot **Stix**: stickman with a gold-coin head and a "!" quest marker.
- **11-08** Johnny picked niche **A: Stix Side Quest**, side hustles & money moves with real math, game-framed (Level 0 / Side Quest / Boss Fight / What If You…). Audience US 13–30 (core 18–30).
- Johnny's answers (48 questions): story not info-dump; "you" POV or named characters (Marcus OK); Stix has short voice lines filling dead space; lots of SFX but balanced; mixed beautiful caption fonts; $0 tools; free copyright-safe music only; weekly script approval; he publishes first; Central time; 2 Shorts/day (1 standalone + 1 cliffhanger preview of the long-form).
- Thumbnails v2 from Johnny's pasted spec (one focal point, ≤3 words, extreme emotion, bottom-right clear). His favorite: **A "$60K / STILL BROKE?"**.
- Wrote **EP01** (Level 0, broke on $60K), **EP02** (DoorDash weekends, about $9.55/hr real), **EP03** (minimum payment, 21.3 yrs / $11,287 interest). Beat sheets EP04–EP10, 38 Shorts, 30 thumbnails, all titles/descriptions/tags (`metadata/november-uploads.json`).
- Johnny's line for EP01 0:40: "you're broker than you realize… you larp your true income."
- Built **stix-improve** (self-improving loop + audit + session retro), session hooks, style bible, `johnny-profile.md`, mistakes log (16 entries), Obsidian setup (`CLAUDE.md`, `_Home`, `Sessions/`).
- Johnny created the Gmail + channel, connected YouTube to Claude (Composio). Claude set the About text and keywords.
- **11-09** Laptop back. Johnny renamed the channel to **StixSideQuest/@StixSideQuest** (option A), uploaded the banner, turned on 2-Step and added the contact email. Asked to always allow Composio multi-execute.
- **11-09** Johnny away until 5 pm: "create the whole video" + "split these tasks into YouTube agents". Claude built all of EP01 + both Day-1 Shorts with 3 parallel agents (Reviewer, Publisher, Shorts producer).

## Key numbers & links
- Dashboard: https://claude.ai/artifact/MeRGUhckUhgRyY57hgFaod (team, board, log, YPP gauges; Johnny can edit)
- IRS 2026 mileage rate 72.5¢/mi · SE tax 15.3% on 92.35% of profit · FICO: payment history 35%, amounts owed 30%
- Posting (CT): long-form 1 pm weekdays / 11 am weekends; Shorts 12 pm + 6:30 pm
- Voice plan: Chatterbox (MIT, free) on the ROG; Stix = Johnny's voice pitched up; turn on the synthetic-content disclosure for cloned voice
- Upload tip: if Test & Compare is inconclusive, YouTube keeps the **first** thumbnail uploaded → upload Johnny's favorite first
