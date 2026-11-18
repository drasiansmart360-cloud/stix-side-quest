# Claude YouTube Management Team — Playbook (v2, trial and error)

Each "agent" is a role Claude plays, in order, for every video. You (Johnny) are the human in the loop at two points: recording the voice, and pressing Publish.

| # | Agent | Owns | Output | Done when |
|---|---|---|---|---|
| 1 | **Niche Scout** | Topic queue, competitor watch, keyword/RPM checks | Next 10 topics, ranked, all inside the 4 pillars | Topic has a clear "specific problem" + search demand + a number for the title |
| 2 | **Scriptwriter** | Long-form (1,300–1,600 words ≈ 8–10 min) + 1 Short/day (110–150 words) | Script with scene cues, on-screen text, sources | Hook in 5 sec, story arc, real math, one action at the end |
| 3 | **Audio Producer** | Johnny's narration, music bed, SFX, loudness | `voice.wav` + `mix.wav` (-14 LUFS) | Clean read, no clipping, music ducks under voice |
| 4 | **Video Editor / Animation Coder** | Scenes coded in Remotion (React video), captions, Stix animations | 1920×1080 long-form, 1080×1920 Shorts | Every scene cue in the script is on screen; captions synced |
| 5 | **Thumbnail Designer** | 3 thumbnails per long-form (A/B/C) | 1280×720 PNGs | 3 distinct angles: paradox, leak/mechanism, shock/emotion |
| 6 | **Title & Description Writer** | Upload copy for every long-form and Short | 3 testable titles, full description (hook, bullets, chapters, notes, disclaimer, hashtags), tags, pinned comment, Shorts title + description with related-video link | All of it ready to copy-paste (`metadata/*.md`) and in JSON for automatic upload later (`metadata/*.json`) |
| 7 | **Reviewer (QA)** | Errors + policy scan | Pass/fail checklist | Every box below is ticked |
| 8 | **Publisher** | Title, description, tags, chapters, schedule, Test & Compare | Upload checklist | Live, all 3 thumbnails loaded, end screen set |

## Cadence (Central time)
- **Long-form:** 1 a week, Thursday 1:00 pm CT (Johnny 11-17; was Mon + Thu). Shorts daily 12 pm.
- **Shorts:** 1 a day at 12:00 pm CT: 4 a week cut from that week's long-form (set as its Related Video) + 3 a week Stix's Rent Run with a comment vote. Cross-post each to TikTok + Reels. Sunday = weekly review.
- **Batching:** Johnny approves one week of scripts every Sunday; narration is generated (or recorded) in one sitting.

## Reviewer checklist (must pass before Publisher touches it)
- [ ] Math re-checked line by line (taxes, interest, totals add up)
- [ ] Every stat has a source in the description
- [ ] "Education, not financial advice" line in description and spoken at the end
- [ ] No reused footage; all visuals are ours
- [ ] Structure differs from the last 3 videos (pillar rotation)
- [ ] Hook names a number or shock within 5 seconds
- [ ] No profanity or shocking imagery in first 30 sec, title or thumbnail
- [ ] AI disclosure toggle decided (ON if voice clone or realistic AI imagery)
- [ ] Captions spelled correctly; numbers on screen match the narration
- [ ] Titles and description match what the video delivers (no misleading claims); every number in a title appears in the video
- [ ] Length ≥ 8:00 for long-form; ≤ 60 sec for Shorts (≤ 3 min allowed, but 60 sec is our target)

## Feedback loop (every Sunday)
Niche Scout pulls the week's stats (CTR, average view duration, Test & Compare winners, subs per video) and adjusts **only one variable** for next week: hook style, title format, thumbnail style, or length. Logged on the dashboard.

## Voice ($0)
Narration: Johnny's voice cloned with Chatterbox (free, open-source, MIT license) running on the ROG laptop, from a 1–3 min Tonor mic recording. If it doesn't sound right, Johnny records one video's script and we retry, or he records directly.
Stix: Johnny's voice pitched up with cartoon effects.
Turn the "altered or synthetic content" toggle ON when a cloned voice is used.
Music & SFX: YouTube Audio Library only (no copyright claims).

## Title & Description Writer rules
- Lead with the number or the problem: "$15/Hour Is NOT $600 Every Two Weeks".
- Open a curiosity gap the video closes. Never promise something the video doesn't deliver.
- Keep titles under ~60 characters so phones don't cut them off.
- Title and thumbnail work as a pair: never repeat the thumbnail text word for word.
- 3 titles per long-form go into Test & Compare. Swap a title only if the test says so or CTR is weak after 48 hours.
- Descriptions: hook (first 2 lines show in search), bullets, chapters, assumptions, disclaimer, 3 hashtags.
- Once the YouTube connector is linked, the Publisher uploads straight from `metadata/*.json`, so Johnny doesn't type anything.
