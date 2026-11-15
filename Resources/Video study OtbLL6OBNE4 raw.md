---
tags: [stix-side-quest, research]
status: active
---

Lobe: [[Skills lobe]]

# Video study: OtbLL6OBNE4 (raw facts)

Target: https://www.youtube.com/watch?v=OtbLL6OBNE4
Note on fit: this is a **Claude workflow tutorial** by a tech/AI creator, not a faceless stickman money video. The style lessons below are only partly transferable to Stix. Facts only, no recommendations.

## 1. Basics (Composio YouTube API, 2026-11-12 UTC, plus public watch page)

| Field | Value |
|---|---|
| Title | How to Make Viral Animated Shorts Using Claude (Full Workflow) |
| Channel | Mr omi (@mr_omix), channel ID UCRj1ZF-nLuCK5NFFo2Qkzyg |
| Channel subs | 15,800 (API, not hidden). Above the 10K "small channel" line, so NOT in the small faceless group |
| Channel total views / videos | 1,393,405 / 10 |
| Upload date | 2026-11-01 (06:15 UTC) |
| Duration | 11:53 (API PT11M53S) |
| Views | 966,850 |
| Likes | 23,553 |
| Comments | 1,117 |
| Captions flag | false. The watch page shows "Subtitles/closed captions unavailable" |
| Tags | ai animation, claude code animation, animated shorts, claude 3d animation, three.js animation, ai shorts, opus 5.5 video (among 17) |

Views/subs ratio is about 61x on this one video, so the channel is clearly not a small-channel ceiling case.

## 2. Transcript

- **Not available by free route.** The API reports no caption track, and the watch page has captions disabled.
- The `copilot-youtube-transcript` skill needs a paid Copilot Plus license, so I did not use it (Johnny's $0 rule).
- The browser pane transcript panel does not exist for this video (no "Show transcript" button).
- Chapters are published in the description, so structure below comes from chapter titles plus frames.

## 3. Structure (from published chapters + on-screen text)

| Time | Chapter (from description) | Frame evidence |
|---|---|---|
| 0:00 | Two videos | Page loads with a skeleton frame, so the true first frame is not captured. At 0:03 a split screen of two phone-style clips, burned-in caption "Look at these two videos. This one has 29…" |
| 0:34 | 20 shorts at 30 fps | (not sampled) |
| 1:35 | The workflow | (not sampled) |
| 3:50 | Our own story | (not sampled) |
| 4:55 | Building it | (not sampled) |
| 6:44 | Why it looked cheap | (not sampled) |
| 7:35 | The agent team | (not sampled) |
| 8:35 | What they found | (not sampled) |
| 9:44 | The free skill | (not sampled) |

- Hook: a visual comparison of two videos plus a number-led caption, within the first 3 seconds. The exact spoken first 15 s words are not available (no transcript).
- Ending/CTA: a free GitHub skill link and a paid community link are in the description. The on-screen end card was not sampled.
- Comment ask and subscribe ask: not confirmed from the frames.

## 4. Visual and editing style (screenshots in the browser pane, 400x300 at half scale)

| Time | Shot type | On-screen text | Notes |
|---|---|---|---|
| 0:00 | Page skeleton, no video frame | none | Not a real frame of the video |
| 0:03 | Split screen, two phone-frame clips with dark UI | Caption "Look at these two videos. This one has 29…" (number not legible at this size) | Bottom caption bar, bold sans-serif, white text on dark |
| 0:10 | Phone-frame screenshot of a cartoon scene (Claude wide shot of a town) | Caption "Look at these two videos. This one has 29" | Cartoon, saturated colors, 3D-ish town |
| 0:30 | Phone-frame screen recording of a folder/file view with a blue-sky background | Caption "That channel is brand new, and its last 80 shorts got over 140M" (partially legible, verify before quoting) | Mixed screen capture and animation |
| 1:00 | Animated character (white/yellow cartoon) in a 2D scene with a pink-blue gradient sky | Caption "runs at 30 frames per second, and you're probably" | Caption cut every 2–3 s |
| 2:00 | Cartoon-style character in a town street, pale brown/grey wall | none visible | Phone-frame display |
| 5:56 (midpoint, 356 s) | Animated frame: a stick-like character in a green/brown scene with a dark cloud | Caption "They buried a man alive" | Dark, moody palette |
| 11:32 (last 20 s, 692 s) | Animated 2D scene of a town, brick/cobblestone texture | Caption "…windmill. And every texture, the grass, the cobblestones," | Pan/push on the set, captions bottom-center |

Observations (limited to the frames sampled):
- Shot changes: about every 2–6 s in the frames shown.
- Fonts: bold sans-serif caption bar; exact font not identifiable at this resolution.
- Colors: mostly dark UI backgrounds and saturated cartoon scenes. Accent colors not measured.
- Character style: 2D cartoon characters with simple features, placed in a 3D-looking world (described by the creator as three.js).
- Thumbnail (from YouTube thumbnail URLs, not opened in the pane): two clips side by side with a large caption at the top. Title: "How to Make Viral Animated Shorts Using Claude (Full Workflow)", 65 characters (over the playbook's ≤60 limit).

## 5. Pacing

- **Not computed.** No transcript exists, so no words-per-minute estimate can be made from a word count. Do not treat any wpm figure from this video as measured.

## 6. Top 10 comments (sorted by YouTube's default "top" order, first 10 shown)

| # | Author | Likes | Gist (short paraphrase) |
|---|---|---|---|
| 1 | @ahad_ryu | 1.7K | Praises giving this away free vs a $97/month paid product |
| 2 | @Llucsini-d9n | 441 | "The slop thickens." (sarcasm about AI content) |
| 3 | @Real1Socrates | 270 | Joke about using all of the paid AI |
| 4 | @aalokadhikary3633 | 578 | Plans to feed the video to Claude to save the workflow as a skill |
| 5 | @IanJoseph-t3m | 132 | Respects free giveaways vs paid classes/apps |
| 6 | @RossFilip-l2p | 59 | Unrelated book promo (likely spam) |
| 7 | @voidslayer-music | 148 | "AI is a tool": prompters get outclassed by people who understand the process |
| 8 | @galanoth17 | 10 | Says they did the same frame analysis with another channel's clips |
| 9 | @oldtarnished | 13 | Compares to a $116 paid course; wants to donate |
| 10 | @secondyou3 | (none shown) | Says the frame-by-frame study before building made the style feel intentional |

Pattern: comments mostly react to the free-vs-paid angle and to the "Claude studies a reference" method. Few comments mention the animation look itself.

## 7. Method notes (facts only)

- Creator's method per description: Claude watches 20 reference shorts at 30 fps, writes a style bible, then builds a short in three.js. Seven agents compare frames against the reference, one topic each (ink lines, lens blur, camera glides, shadow colors).
- Free skill on GitHub: https://github.com/mromidev/claude-animated-shorts (not opened; not verified).

## Data gaps and flags

- No transcript, so no hook words, no wpm, no CTA wording.
- Frames at 0:00 and some caption text are not fully legible at the pane's 400x300 capture; counts shown are as legible.
- The Composio account reported the connected channel as "StixSideQuestHQ" (@stixsidequesthq, ID UC0TJx-hQfy2fKQpYN7E5rgQ), while CLAUDE.md lists the channel as StixSideQuest / @StixSideQuest with the same ID. Check the name before any dashboard update.
- Nothing was posted, liked, subscribed or commented.

## Takeaways for Stix Side Quest (main chat, 2026-11-11 night)
Source of the method: the video's own description + chapters (no free transcript; the transcript panel loads empty). 967K views on a 15.8K-sub channel = it's a breakout, but it's a *Claude tutorial*, so its audience is AI-curious creators, not our money audience. Copy the **production method**, not the packaging.
1. **Reference study at 30 fps, then a style bible.** Same as what we did with Paper Billions / Reels, but they used 20 shorts from ONE channel, frame by frame. → Next study: pick one winning stickman channel and pull 20 Shorts' frames, not mixed references.
2. **The hook is one sentence.** Matches our playbook §3; our EP02 hook is 3 sentences before the title card. → test a one-sentence cold open on EP03.
3. **"Why it looked cheap" → 4 fixes they found by comparing frames to the reference: ink lines, lens blur (depth of field), camera glides (smooth eased moves, not cuts only) and shadow colours (coloured, not grey/black shadows).** We already have parallax + push-ins; we lack depth blur on the FLUX background layer and coloured shadows under Stix/cards. Cheap to add in Remotion (CSS blur on the bg layer, tinted drop shadows).
4. **Seven agents, one topic each, comparing our frames against the reference.** → Fits our team: a stix-builder QA pass with N narrow checks (lines, blur, camera, shadow, captions, colour) on extracted frames vs a reference frame, before stix-head.
5. They built 3D worlds in three.js with 2D characters (no AI video generator) — matches our $0 local rule. Not for EP02 (deadline Sat).
6. A free GitHub skill is linked in the description; not installed (untrusted code, and Johnny wants rules in the playbook, not new skills).
Not applied to EP02 (render already running at 60 fps); proposed for EP03 in `brain/video-playbook.md` §2 "Polish checks".
