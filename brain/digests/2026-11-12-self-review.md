---
tags: [session, memory]
---
# Self-review 2026-11-12: EP02 build session
Lobe: [[Memory lobe]]

## How the agent team performed (first full run of playbook §1)
| Agent | Jobs | Result | Lesson |
|---|---|---|---|
| stix-builder (Sonnet) | thumbnails, full EP02 build, 2 rebuilds, Shorts | Delivered everything; resumed after the crash with no lost work | Big jobs need background renders + logs (it did that after the crash). It invents visual values if not told otherwise ($974, the like count). Brief: "every on-screen number comes from the math sheet" |
| stix-writer (Sonnet) | Shorts, metadata, +200 words | Strong: refused off-sheet numbers, flagged the slot contradiction | Give it exact targets; it follows them literally |
| stix-scout (Haiku) | video study | Got stats + chapters; missed that the description held the method; said "no transcript" | Tell the scout to read the full description + chapters first |
| stix-head (Fable) | 3 reviews | Caught 7 real must-fixes incl. 2 honesty issues (fake source tag, fake like count) and a spoiler | Missed spelled-out caption numbers → add a "digits on screen" check to its frame checklist |
- Cost: the builder used ~490K tokens over the session (the biggest share); the Head ~200K. The main chat stayed light by only reading reports + 6 frames.
- Speed: thumbnails 3 min, Shorts 1.5 min, full build ~30 min + ~30 min after the crash, 60 fps rebuild ~30 min.

## Process rules learned (applied now)
1. Every on-screen number, including in visuals and bars, comes from the math sheet. Builders never invent one (#14/#23/#26 family).
2. Captions = display text with digits; TTS text = words (#26).
3. Whisper-check every VO line; a human listen is still a gate before upload.
4. Read the actual metadata slots before writing a brief that names them.
5. Timestamps from `date` (repeat of #20; now 2 repeats → promote to an audit check when a script writes dates).

## What Johnny showed this session (→ johnny-profile)
- Watches the finished cut closely and gives precise craft notes (fps, diction, wpm, caption number format, comma placement).
- Picks the recommended option fast when asked with a recommendation (both questions answered "(Recommended)").
- Pragmatic about deadlines: "dont fix the video now, but just note": ship, log, and fix next time.
- Wants the channel to *look* active and hard-working (replies, posts, playlists), not just the videos.
- Works late and hands off overnight ("ima be sleeping"): long jobs must survive without him.

## One Better Rule for EP03 (draft; the Head sets the final one after EP02's 48 h data)
Captions show every number as digits and the Head's frame check confirms it.
