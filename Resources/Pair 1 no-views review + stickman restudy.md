---
tags: [stix-side-quest, research, skill]
status: active
updated: 2026-11-11
---
# Pair 1 no-views review + stickman restudy (2026-11-11)
Lobe: [[Skills lobe]]
Related: [[Paper Billions study]] · [[Ink Explainer study]] · [[EP02 rework plan]] · [[style-bible]]

## Pair 1 stats (YouTube API, 11-11 18:21 CT)
| Video | Live for | Views | Likes | Comments | Custom thumbnail |
|---|---|---|---|---|---|
| EP01 "Why You're Broke on $60K a Year" (1VjOckMDiRk) | ~5 h 20 m | **1** | 0 | 0 | **No: YouTube is showing an auto frame** |
| Short A "Is DoorDash Actually Worth It? (Real Math)" (sUrEFF3Pi5o) | ~6 h 20 m | 8 | 1 | 2 (same person) | n/a |
| Short B "$60K a Year and $3.17 in the Bank??" (wM6rtN5CQeY) | scheduled 6:30 pm CT | 0 | | | |

## Why it got no views (most important first)
1. **It's only been ~5 hours on a channel with 0 subs.** New channels get a small test batch and wait for clicks. A 1-view EP01 on day 1 is normal. Judge EP01 at 48 h and 7 days, not today.
2. **EP01 has no custom thumbnail.** The API says `hasCustomThumbnail: false`, so the test batch saw a random frame instead of thumbnail A/B/C. This is the biggest thing we can fix now. With no subs, the thumbnail is the only thing that earns the first click.
3. **We're in the most crowded, lowest-demand pocket.** Faceless "real math" gig-money videos from the last 3 months, sorted by views:
   - "How Much Does a DoorDash Driver Really Make?" 469 · "DoorDash Taxes 2026…" 128 · "Your App Paid You $95. Your Car Kept $31.92." 75 · "Uber Eats vs DoorDash 2026" 93 · "Working Two Jobs and Still Broke" 209.
   - Those channels have 0–565 subs, and one has 821 videos. AI finance channels are flooding this topic and nobody is clicking.
   - Stick-figure **"What If"** videos in the same window: Ifverse "What If Your Reaction Time Was 10x Faster?" **4.7M** · Stick Saga (4 videos, 2K subs) "What If Nobody Could Lie… Except You?" **537K** · Stick Knows "What If You Have Infinite Aura?" 185K · IFOLOGY "What IF You Could Turn Invisible?" 160K.
   - **Lesson: the stickman audience clicks a fantasy question about YOU. It doesn't click a budget lesson.** Same art style, about 1,000× the views.
4. **The EP01 title is narrow.** "Why You're Broke on $60K a Year" only hooks people near $60K who already feel broke. It answers a question few people type into search, and it creates no curiosity for anyone else.
5. **Short A had a math mistake, and our only real viewer caught it.** @Thereal_gmgavo commented "Your wrong" and then "I do spark and we never have to pay taxes do to mileage…".
   - **He's half right.** We took 15% tax off the full $18.50. The mileage deduction comes off first: $18.50 − $8.70 = $9.80 profit, and SE tax on that is $9.80 × 0.9235 × 0.153 = **$1.38**, not $2.80.
   - Correct numbers: keep about **$8.42**, about **$12.62/hour**. The Short said ~$7 and ~$10.50/hour.
   - Where he's wrong: you still owe SE tax once your yearly profit is $400 or more. Income tax can be $0 at low income.
   - EP02's script already does the tax math the right way (tax after mileage). Only Short A is wrong. → [[mistakes-log]] #25.
6. **Small stuff:** no caption track (the 4.7M Ifverse video has one) and `publicStatsViewable: false`.

## How the stickman channels that are winning do it (Oct–Nov 2026)
| Pattern | Evidence | For us |
|---|---|---|
| **Title = "What If" + a superpower or rule-break + "you"** | Each of the top 4 has this shape | EP02 title becomes a "What If You…" |
| **The fantasy is the hook, the real facts are inside it** | FunNotSoFun "Money Grew 10x Every Day" 999K hid bank holds, gift tax and hyperinflation in it ([[Paper Billions study]]) | The math stays, but it lives inside a story with stakes |
| **Day-by-day countdown or escalation** | "This is you on Day 15", Part 1/2/3 series (Ifverse used Parts 1–3) | Use a "Day 1 → Day 30" HUD and stakes (rent due) |
| **A series format: one hit, then swap one word** | All Answers: Richer 544K / Luckier 350K / Poorer 248K | Plan a "What If You…" series, not one-off budget topics |
| **Longer runtimes are fine when it's a story** | 7–19 min (Ifverse 7:13, Stick Saga 16:57, IFOLOGY 19:13) | 9–11 min is fine for EP02 |
| **Tiny channels break out on video 1–4** | Stick Saga: 4 videos, 685K total views | Packaging and premise matter more than channel age |
| **A copycat wave is coming** | "Make stickman videos with Claude/AI" tutorials: 581K (Mark Ai Guy) and many more | Stay unmistakably ours: Stix, coded art, real computed math, real sources |

## Fix list for Pair 1 (Johnny, in Studio)
1. EP01 → set the custom thumbnail now (`thumbnails/ep01/thumb-C-3-dollars_v2.png` is the most "one face + one number", or start Test & Compare with A/B/C if your channel allows it).
2. Short A → pin a correction comment (draft in [[EP02 rework plan]]) and reply to @Thereal_gmgavo. Owning the mistake builds trust, and the reply bumps engagement.
3. Leave EP01's title alone for 48 h. If it has under 100 views and the CTR is under 3% by Fri evening, test "What If You Made $60K and Were Still Broke?"

Sources: YouTube Data API (Composio), searches 11-11. Cold-start background: [subscribr](https://subscribr.ai/youtube-strategy/new-youtube-videos-no-views-fix), [r/NewTubers snapshot](https://reddit.sentinel-team.org/subreddits/NewTubers/snapshots/2026-04-30T23%3A36%3A06.080453Z). Treat the blog claims as hypotheses; the view counts above are measured.
