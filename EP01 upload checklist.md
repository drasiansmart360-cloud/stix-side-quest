---
tags: [project]
status: active
---
# EP01 upload checklist (Pair 1 · Thu 12 Nov)

Lobe: [[Projects lobe]]

Prepared 11-09 by the Title/Description Writer. Source of truth for every title, description, tag and chapter is `metadata/november-uploads.json` (copy-paste view: [[november-uploads]]). Edit the JSON, then re-run `py .claude/skills/stix-improve/scripts/metadata_md.py metadata/november-uploads.json`. Claude never uploads, publishes, schedules or deletes without Johnny's OK.

## 1. File
- [ ] `C:\Users\johnt\stix-tools\stix-video\previews\ep01-full-final.mp4` (render in progress on 11-09; the `previews\` folder didn't exist yet when this was written)
- [ ] Before upload: confirm runtime **8:19**, play the first 30 s and the last 12 s, run the Defender scan + `integrity_check.py` on the file (style bible rule)

## 2. Upload settings (YouTube Studio)
- [ ] Visibility: **Private** (Johnny does the final touch and presses publish for the launch pairs)
- [ ] Title (#1, upload first): `Why You're Broke on $60K a Year`
- [ ] Title test (Test & Compare), in this order:
  1. Why You're Broke on $60K a Year
  2. You Make $60K. So Why Is Your Account at $3.17?
  3. The $60K Paycheck Trap Nobody Explains
- [ ] Description: copy the EP01 block from [[november-uploads]] (chapters from 0:00, disclaimer, AI-voice disclosure)
- [ ] Tags: stix side quest, side hustle, personal finance, money tips, make money, budgeting, animated finance, broke on 60k, paycheck to paycheck, why am i broke, credit card minimum payment, lifestyle creep
- [ ] Category: **Education** · Language: **English**
- [ ] Audience: **No, it's not made for kids**
- [ ] **Altered or synthetic content = Yes** (AI narrator voice + AI-cloned reaction sounds)
- [ ] Chapters: auto from the description (check they show on the progress bar after processing)
- [ ] Pinned comment (after publish): from [[november-uploads]]

## 3. Thumbnails (Test & Compare, favorite first)
If the test is inconclusive, YouTube keeps the **first** one, so A goes first.
1. [ ] **A** (Johnny's favorite, "$60K / STILL BROKE?"): `thumbnails/ep01/thumb-A-still-broke_v2.png`
2. [ ] **B** "Where it went": `thumbnails/ep01/thumb-B-where-it-went_v2.png`
3. [ ] **C** "$3.17": `thumbnails/ep01/thumb-C-3-dollars_v2.png`

Use the `_v2` files. The un-suffixed `thumb-*.png` files are identical copies of v1 (same checksum), not the current art.

## 4. End screen (last 12 s ≈ 8:07 to 8:19)
The video shows two dashed boxes there. Line the elements up on top of them:
- [ ] Left box "NEXT QUEST" → **Video** element. EP02 isn't public yet, so use "Best for viewer" for now; switch it to EP02 (DoorDash) after Sat 14 Nov.
- [ ] Right round box → **Subscribe** element
- [ ] Start both at the first frame the boxes appear and run to the end; check the preview so they cover the dashed boxes.

## 5. Publish time
- [ ] **Thu 12 Nov, 1:00 pm CT** (style bible: long-form 1 pm weekdays; [[Pairs]] Pair 1). Upload as Private beforehand; Johnny publishes.

## 6. The two Shorts (same day)
| When (CT) | Short | Title | Status |
|---|---|---|---|
| 12:00 pm | A, standalone | Is DoorDash Actually Worth It? (Real Math) | not rendered yet |
| 6:30 pm | B, cliffhanger of EP01 | $60K a Year and $3.17 in the Bank?? | not rendered yet |

- [ ] Descriptions from [[november-uploads]] · Altered/synthetic = Yes · not made for kids
- [ ] Short B: set **Related video** = EP01 (after EP01 is public)
- [ ] Scripts: [[day01-shorts]]. Both still have Stix speaking lines that need to become reaction sounds (Stix = SFX only)
- [ ] 9:16 copies for TikTok/IG

## Open for Johnny
- Spoken outro says "I'm Johnny" over the AI (Kokoro) narrator. The description now discloses the AI voice; keep the line or change it?
- Shield math: the spoken line says the card is gone in "about nineteen months"; the shield-first lower third says ≈23 months. The description avoids both numbers. Fine as is?

## Upload status (2026-11-09 17:44 CT)
- Johnny uploaded all 3 in Studio as Private:
  - EP01: https://youtu.be/cotgyyMjht4
  - Short: https://youtube.com/shorts/WS2APu09ztU
  - Short: https://youtube.com/shorts/5JsvOqf0FsI
- Filling titles/descriptions/tags/category through the Composio connection is **blocked until the YouTube API quota resets (midnight Pacific = 2 am CT)**: `quotaExceeded` on 11-09 evening.
- Next: after the reset, run YOUTUBE_GET_VIDEO_DETAILS_BATCH on the 3 IDs (match each Short by its length: A 49.6 s, B 47.8 s), then YOUTUBE_UPDATE_VIDEO with title/description/tags/category 27 from metadata/november-uploads.json, privacy_status stays private.
- Johnny in Studio: Altered/synthetic = Yes, not made for kids, thumbnails A/B/C Test & Compare (EP01).
- Auto-uploader (`stix-video/tools/yt_upload.py` + `stix-tools/composio-env`) is built, but 3 Composio API keys (ck_, ak_, fresh ak_) got 401 from backend.composio.dev. Ask Composio support which key type the Python SDK needs.
- **2026-11-10 18:24 CT (scheduled run, still blocked):** `quotaExceeded` (403) again on the first read (YOUTUBE_GET_VIDEO_DETAILS_BATCH) and on the one retry. Nothing was set; all 3 stay Private with their upload defaults. Short A vs B (A = DoorDash, 49.6 s; B = $60K/$3.17, 47.8 s) **not matched yet**: matching needs the same API call. The quota did not reset as expected, or something else on this Google project is using it up. Next: run again after 2 am CT, or paste the metadata in Studio by hand. Johnny still ticks in Studio: Altered/synthetic content = Yes, Not made for kids, EP01 thumbnails A/B/C (`thumbnails/ep01/*_v2.png`) in Test & Compare. Studio: [EP01](https://studio.youtube.com/video/cotgyyMjht4/edit) · [WS2APu09ztU](https://studio.youtube.com/video/WS2APu09ztU/edit) · [5JsvOqf0FsI](https://studio.youtube.com/video/5JsvOqf0FsI/edit)

## Re-upload needed (2026-11-10 18:40 CT)
- The 3 videos uploaded 11-09 have the OLD audio (background hum + Stix sounds). New finals (hum removed, Stix silent with expressive faces), all -14 LUFS, in `C:/Users/johnt/stix-tools/stix-video/previews/`:
  - `ep01-full-final.mp4` (8:19)
  - `shorts-day01-A-final.mp4` (DoorDash) and `shorts-day01-B-final.mp4` ($60K/$3.17)
- Johnny: upload the 3 new files as Private, paste details from [[november-uploads]], tick Altered/synthetic = Yes + Not made for kids, then delete the 3 old uploads (cotgyyMjht4, WS2APu09ztU, 5JsvOqf0FsI) himself.
- Thumbnails A/B/C Test & Compare: add when publishing (Johnny: the test only works once the video is public).

## Final uploads (2026-11-10 18:49 CT): DONE, Private
- Johnny uploaded the fixed files (no hum, Stix silent) and deleted the old ones. Claude set title/description/tags/privacy through **vidIQ** (15 of 150 free credits):
  - EP01 Why You're Broke on $60K a Year (8:20): https://studio.youtube.com/video/SoPfAktVBWs/edit
  - Short A Is DoorDash Actually Worth It? (50 s): https://studio.youtube.com/video/0UxwnAmMYz8/edit
  - Short B $60K a Year and $3.17 in the Bank?? (48 s): https://studio.youtube.com/video/JvM_vj-9I7M/edit
- Johnny already ticked Altered/synthetic = Yes + Not made for kids.
- Disclosure line updated everywhere: "AI disclosure: the narrator is a synthetic AI voice. Stix makes no sounds."
- Thursday 12 Nov: publish Short A 12:00, EP01 13:00 (then thumbnails A/B/C in Test & Compare), Short B 18:30 (Related video = EP01).
- vidIQ is linked to both of Johnny's channels; always use channelId UC0TJx-hQfy2fKQpYN7E5rgQ (StixSideQuest), never DrAsianSmart.

- 2026-11-10 20:01 CT: v2 Pair 1 uploaded Private by Johnny; details set via vidIQ. EP01 = 1VjOckMDiRk, Short A (DoorDash) = sUrEFF3Pi5o, Short B ($3.17) = wM6rtN5CQeY. Old copies SoPfAktVBWs / 0UxwnAmMYz8 / JvM_vj-9I7M: Johnny deletes. vidIQ credits left: 10.
