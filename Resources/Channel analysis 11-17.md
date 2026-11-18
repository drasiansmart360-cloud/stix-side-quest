---
tags: [stix-side-quest, project, memory]
status: active
---
# Channel analysis 11-17: what worked, what didn't, new schedule
Lobe: [[Projects lobe]] · Related: [[Channel analysis 11-14]] · [[video-playbook]] · [[05-november-plan]]

Stats pulled 2026-11-17 17:12 CT (YouTube Data + Analytics API, read-only). Hours are counted from the publish time. Channel: **2 subs, ~995 views, 9 public + 4 scheduled.** Impressions, CTR and traffic sources: the connector rejected those queries, so **get them from Studio**.

## Scoreboard
| Video | Type | Hrs live | Views | Avg % viewed | Verdict |
|---|---|---|---|---|---|
| Paying the Minimum = 21 YEARS?! | Short | 29 | **876** | — (analytics lag) | 🏆 breakout |
| Is DoorDash Actually Worth It? (Real Math) | Short | 149 | 31 | **78.6%** | ✅ held viewers, only video with comments |
| What If You Had to Pay Rent With Only DoorDash? (EP02) | Long | 78 | **60** | 30.9% | ✅ best long-form |
| $60K a Year and $3.17 in the Bank?? | Short | 143 | 27 | 57.7% | ➖ ok |
| Why You're Broke on $60K a Year (EP01) | Long | 148 | 10 | 21.9% | ❌ |
| Day 25: $164 Short on Rent With 5 Days Left (Rent Run) | Short | 71 | 6 | — | ❌ |
| $186 vs $500 a Month: The Debt Race | Short | 5 | 5 | — | too early |
| Would You Take This Deal? $2,310 vs a $1,142 Car | Short | 77 | 2 | 63.3% | ❌ |
| What If You Only Paid the Minimum on Your Credit Card? (EP03) | Long | 28 | **1** | 1.8% (1 viewer) | ❌ |

## Winners vs losers: the differences
1. **One shocking result beats two numbers to compare.** Winner: "Paying the Minimum = **21 YEARS**?!" — one number, one consequence, an emotion. Losers: "$2,310 vs a $1,142 Car" (2 views), "$186 vs $500 a Month" (5). A viewer has to do math just to understand the title. → *rule S1*
2. **Familiar topic + "is it worth it?" works.** Both DoorDash videos (Short 78.6% viewed + comments, EP02 = best long) beat the abstract money topics. People already know DoorDash; "worth it?" is a question they've asked themselves.
3. **Serial Shorts don't travel.** "Day 25: …" needs Parts 1–24 to make sense; new viewers (that's everyone at 2 subs) swipe. The comment votes got **0 comments**, so the vote mechanic isn't working yet. → *rule S2*
4. **Shorts are the growth engine; long-forms barely get shown.** 4 long-forms' worth of work = 71 views; one 49 s Short = 876. At 2 subs YouTube isn't testing long-forms with new viewers. This is why 1 long-form a week is the right call: put the saved hours into Shorts.
5. **The breakout Short didn't feed its long-form.** 876 Short views → EP03 got 1 view. EP03 went live only 1 hour after the Short, so its Related video link likely wasn't set (or nobody clicked). → *rule S3: long-form goes live first, cutdowns follow.*
6. **Long-form retention is weak (22–31%) while Shorts hold 58–79%.** Same channel, same style, so the problem is the long-form opening and pacing, not the topic. 8–10 min with ~2:45 average watched means most people leave in the first minute.

## Errors / mistakes found
| # | Problem | Fix | Who |
|---|---|---|---|
| A | ~~EP02 and EP03 have no custom thumbnail~~ **False alarm:** checked the live images 11-17, both show their custom thumbs ("CAR ATE IT", "21 YEARS?!") | None | ✔ |
| B | Channel description said "New quest every 2 days" | ✔ Fixed 11-17 via API: "New side quest every Thursday. A Short every day." (banner + keywords kept) | Done |
| C | EP04 footer said "every Mon + Thu" and had no AI disclosure line | ✔ Fixed 11-17 via API (footer + AI line from the metadata JSON) | Done |
| C2 | Live EP02 + EP03 footers still say "Mon + Thu" | Change on Johnny's OK | Open |
| D | **Rent Run vote got 0 comments** — Part 4/5 vote versions depend on it | Use the default ("no votes") file for Part 4 and 5 | Johnny at upload |
| E | 21 YEARS Short → EP03 funnel didn't work | Check that the Short's Related video = EP03; pin a comment on the Short linking EP03 | Johnny in Studio |
| F | Spark commenter's "Your wrong" on taxes (DoorDash Short) | Already answered 11-12; just like/heart it | Johnny |
| G | Impressions + CTR unknown for every video | Read from Studio → Analytics → Reach on Sunday's review | Johnny |

## New schedule (Johnny 11-17): 1 long-form a week, 1 Short every day
- **Long-form: Thursday 1:00 pm CT, once a week.** Thanksgiving week only: **Wed 25 Nov** (BNPL before Black Friday, and not on the holiday).
- **Shorts: every day 12:00 pm CT** (7 a week). Mix: **3 cutdowns of that week's long-form, posted Thu–Sun after it's live** (Related video set) + **4 standalone "one shocking number" Shorts** Mon–Wed + 1 flex slot. Rent Run: finish Parts 4–5 (built), then at most 1 a week, and each part must make sense on its own.
- Saved time (≈1 long-form a week) goes into Shorts packaging and a stronger long-form first 30 s.

### Long-form calendar
| Date (1 pm CT) | Episode |
|---|---|
| Thu 19 Nov | EP04 Thrift flip (scheduled ✔) |
| **Wed 25 Nov** | EP07 BNPL trap (before Black Friday) |
| Thu 3 Dec | EP06 7 Holiday Side Quests That Pay Before Christmas |
| Thu 10 Dec | EP05 Your First Paycheck Is Smaller Than You Think |
| Thu 17 Dec | EP08 $5 a Day Starting at 16 |
| Thu 24 Dec | EP09 UGC (or a lighter holiday pick) |
| Thu 31 Dec | EP10 The Car Payment That Ate Your Paycheck |

## Next actions
1. Done 11-17: B + C fixed; A was a false alarm.
2. Johnny: D, E, G in Studio; OK for C2.
3. Writer: 4 standalone Shorts for Mon 23–Thu 26 using rule S1; the 21 YEARS Short is the template.
4. Sunday 22 review: was the 21 YEARS Short a one-off? Compare the next 4 S1 Shorts against it.
