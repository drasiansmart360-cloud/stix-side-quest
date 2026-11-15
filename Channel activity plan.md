---
tags: [stix-side-quest, channel]
status: active
---
# Channel activity plan: replies, posts, "looks alive" extras
Lobe: [[Channel lobe]]
Johnny (2026-11-12): "can you reply to comments, make community posts, and extra things to keep the channel feel updated, new, and 'looks like it contains hardwork'". Claude drafts everything here; nothing goes live without Johnny's OK.

## What Claude can and can't do
| Thing | Who does it | How |
|---|---|---|
| Reply to comments | **Claude** (after Johnny OKs the text) | Composio YouTube `YOUTUBE_CREATE_COMMENT_REPLY` |
| Read new comments daily + draft replies | **Claude** | `YOUTUBE_LIST_COMMENT_THREADS2` |
| Playlists (organize the channel) | **Claude** (after OK) | `YOUTUBE_CREATE_PLAYLIST` + `ADD_VIDEO_TO_PLAYLIST` |
| Community posts (text, polls, images) | **Johnny** pastes them | No API exists for posts; Studio → Create → Post. Claude writes them + makes the images |
| Pin a comment, heart a comment, channel trailer, home-page sections | **Johnny** in Studio | The API can't do these |

## 1. Comment replies
**POSTED 2026-11-12 06:28 UTC** (Johnny: "Yes, post both"), reply id `Ugz0CypKYpUWB6wvAwB4AaABAg.Ad4mgqCxp8NAd5vIQsBcHv`.
**Short A (sUrEFF3Pi5o), @Thereal_gmgavo** (2 comments: "Your wrong" + "I do spark and we never have to pay taxes do to mileage gas repairs stuff like that and the rest goes to my bills as I have two dependents"). Reply once, under the longer comment:
> You were right to call us out, thank you 🙏 We took the 15% off the whole $18.50 order instead of after mileage. Fixed math: about $8.42 kept, about $12.62/hr. And yeah, mileage wipes out most of the tax for a lot of drivers. One catch: once your profit after mileage passes $400 for the year, the 15.3% self-employment tax still kicks in. Saturday's video breaks it all down, and your point made it in 👀

Numbers from mistakes-log #25 and the EP02 math sheet. Note: the EP02 comment card paraphrases him as "drivers barely pay taxes because of mileage"; his words were "never have to pay taxes". Close enough to be fair, but say if you want the card reworded.

## 2. Community posts (Johnny pastes in Studio → Create → Post)
1. **Fri 13 Nov, 6 pm, poll:** "Rent is $1,000. You get 30 days and ONE app. Could you make rent with only DoorDash? 🛵" Options: Easy, I'd crush it · Barely · No way · I'd quit on Day 3. (The answer drops Saturday.)
2. **Sat 14 Nov, 11:05 am, video post:** "New quest is live 🎮 The app said $2,310. So why is Stix sweating on Day 30? Watch it and vote YES or NO in the comments." (Attach EP02.)
3. **Sun 15 Nov, 6 pm, poll results + next boss:** "Yesterday's vote: [X]% said YES. Next quest is a BOSS FIGHT: the credit card minimum payment ⚔️ How long do you think it takes to pay off $5,000 paying only the minimum?" Options: under 5 years · 5–10 years · 10–20 years · 20+ years. (The EP03 math answer is 21.3 years.)
4. **Behind-the-scenes post (any weekday):** the thumbnail contact sheet A/B/C: "We made 3 thumbnails for every video. Which one would YOU click? A, B or C?" (Image: `thumbnails/ep02/contact_v3.png`, top row.) This shows the work behind the channel and gets cheap engagement.

## 3. "Looks like hard work" extras
- **Playlists: CREATED 2026-11-12 (public):** Side Quests `PLA2yJyeofcuM` (add EP02 after upload) · Level 0 `PLD9mhJEqdleI` (EP01 added) · Rent Run Shorts `PLYF8UVg8HHg8` (Short A added; add both EP02 Shorts after upload). Original plan: "Side Quests: what if you…" (EP02+) · "Level 0: money basics" (EP01) · "Stix's Rent Run (Shorts)" (both EP02 Shorts + Short A/B). A channel with organized playlists looks established.
- **Home page (Johnny, Studio → Customization → Layout):** a channel trailer (EP02 once it's live), sections Latest → Side Quests → Shorts.
- **Every video:** a pinned comment with the vote, and a heart + reply on every real comment within 24 h (Claude drafts daily).
- **Consistency badge:** the description footer is now "New side quests every Mon + Thu, a Short every day" (Johnny's new schedule, 11-14). Already-published videos (EP01, EP02, and EP03 until its description is re-edited) still say "every 2 days"; swap the footer when each is next edited.
- **Behind-the-scenes Short (later):** a 30 s "how we made Stix's 60 fps rent video" timelapse. People like seeing the process. Free to make from our own render files.
