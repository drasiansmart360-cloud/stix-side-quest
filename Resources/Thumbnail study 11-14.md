---
tags: [stix-side-quest, research, skill]
status: active
updated: 2026-11-14
---
# Thumbnail study 11-14
Lobe: [[Skills lobe]]
Related: [[style-bible]] (Thumbnails + strength checklist + vidIQ lessons) · [[Pair 1 no-views review + stickman restudy]] · [[Paper Billions study]] · [[Ink Explainer study]] · template `thumbnails/render_ep03_v5.js` + `thumbnails/painted_kit.js`

Johnny (11-14): "study and replicate skills utilized in some of the most successful stickman/animation creators on YouTube for their Thumbnails." This note is the study half: what their thumbnails do, turned into rules we can build in code. Studied for technique only; we copy no character, art, palette-as-a-set or wording (see "Don't copy").

## Head rulings (11-14)
These override anything below that disagrees (the body is fixed to match).
1. **No caution triangle on any role**, any variant, any episode.
2. **EP03 A stays "21 YEARS?!"** ("$186 -> 2048" is rejected). Its pairing ban is in `metadata/november-uploads.json` (`thumb_title_bans`: A is never paired with title 3 "...Took 21 Years to Pay Off?"). EP04 A "$8.65/HR" is never paired with a title that states $8.65.
3. **EP03 B** prints **"$5,496 LEFT"** on the HP bar.
4. **EP03 C** is **"AGE 25 | AGE 46"**.
5. **Every number carries a unit or a label** ($, HR, AGE, PLAN, LEFT...). No bare digit pairs.
6. **Upload order: A first, then C, then B.**
7. **Bare pairs get labels:** EP04 C "SOLD $392 | KEPT $173"; EP07 C "1 PLAN | 5 PLANS"; EP08 C "AGE 16 | AGE 65"; EP08 A "PUT IN $89,000 | GOT $771,000".
8. **EP07 numbers follow the new definition** (`scripts/math-sheet-ep07.md`): five $100 pay-in-4 purchases = 4 x $25 each, **$125 every 2 weeks, $500 in all**; the old "$500 / 2 weeks" and "$1,083" are dropped.
9. **EP01 sheet:** exact $3,878, display $3,880 (what the live video shows), gap -$248 computed from the display values; the flag below is resolved.

## Method and honest limits
- **10 channels**, 8 in the stickman / simple-2D "What If", story and finance-explainer space plus 2 big explainer benchmarks. Picked from the channels named in the Pair 1 restudy and the Paper Billions study, then added: Primate Economics, Little Bit Better, Milo Whatsit, Jeremy Bearimy, Nobody Gets In.
- **Data:** `yt-dlp -j` on each channel's `/videos` page (newest order, and popular order `?view=0&sort=p`), then per-video details for dates and sub counts. No login, no bot-check bypass, read-only. The Composio quota was not needed.
- **Per channel:** the 5 most-viewed videos posted since 2025-11-14 (12 months) + the 3 newest (8 thumbnails; Paper Billions and Milo have fewer because the channels are new or small). 73 thumbnails downloaded to `scratchpad/thumbs/<channel>/` (maxresdefault, all succeeded), viewed as contact grids and again at 320x180.
- **Limits you should know:**
  1. Sub counts are today's, after the breakouts. Views/sub is inflated on tiny channels (FunNotSoFun 604 subs, Milo 2.5K). Compare shapes, not magnitudes.
  2. The 3 newest are 0 to 5 days old (some hours). Their low views are mostly age, so "top vs newer" below says what *looks* different, not what caused it.
  3. CTR and impressions are not public. Views are the only outcome; premise and timing are mixed in. I tag a pattern "strong" only if it shows up in most channels or in the top videos of channels with no other explanation.
  4. Text, colour, expression and layout reads are mine from the images (49 top thumbnails, word counts approximate). A pixel check (average saturation, brightness, edge density) did not separate top from newest on any channel, so craft quality is not what differs between hits and misses.

## Headline numbers (49 top-5 thumbnails, computed with `py`)
| Measure | Result |
|---|---|
| Headline length | median **2 words**; 35 of 49 (71%) are 3 words or fewer; 7 have **no text**; 14 have 4+ |
| Contains a digit | 24 of 49 (49%); in the money/finance channels (Paper Billions, Little Bit Better, Milo, FunNotSoFun, All Answers) **15 of 24 (62%)** |
| Text position | top (or top corner) in the large majority; left/right stacks beside the character; a real number sits on a prop or in the headline |
| Character in frame | 35 to 60% of height in every channel except the explainers with small cast (Ink, Little Bit Better) |
| Median views/sub (top 5) | Paper Billions 62.4 · FunNotSoFun 368.6 (604 subs) · All Answers 40.7 · Ifverse 11.1 · Jeremy Bearimy 12.6 · Ink 10.5 · Nobody Gets In 9.4 · Milo 4.0 · Little Bit Better 1.3 · Primate Economics 0.55 |

---

# Per-channel tables (IDs, views, what the thumbnail does)
Role: T1 to T5 = the 5 most-viewed in the last 12 months; N = one of the 3 newest. "Views/sub" uses today's subs.

### Ink Explainer (@Inkexplainer96) | 170,000 subs | cave-people explainer, hand-drawn stick/bean people

| Role | Video ID | Posted | Views | Views/sub | Title | Thumbnail read (text / colour, position / character / background) |
|---|---|---|---|---|---|---|
| T1 | 49_Ph2q6uIM | 2026-08-21 | 18,825,000 | 110.74 | What Did Ancient Humans Actually Do All Day? | NO JOBS ; yellow, top-right ; char 50%, eyes closed smile, lounging (calm, not panic) ; painted savanna |
| T2 | SD7XyG2wd1k | 2026-07-03 | 2,018,924 | 11.88 | What Did Ancient Humans Do When It Rained All Week? | RAINED ALL WEEK ; white, top ; 3 small chars 20%, tired eyes ; cave, warm fire |
| T3 | OCr6NteWSQ8 | 2026-06-14 | 1,789,251 | 10.53 | Why Are We the Only Human Species Left? What happened t | Why Us? ; yellow, top ; 4 figures 60%, worried glance at the odd one out ; dusk cave |
| T4 | dp3jYZXKOos | 2026-07-16 | 1,651,249 | 9.71 | The Disturbing Ways Ancient Humans Survived Winter | COZY INSIDE? ; yellow, top ; family in a mammoth ribcage, firelight ; snow storm |
| T5 | 9AFO6MHy8y4 | 2026-05-16 | 953,336 | 5.61 | When Did Ancient Humans Start Drinking Alcohol? | DRINKS ALL DAY ; white, top + white arrow at the cup ; drunk grin 35% ; desert fire |
| N | m10wP37tWp4 | 2026-11-12 | 26,926 | 0.16 | Your Entire Life as an Ancient Human | AT AGE 12? ; white, top ; boy beside a speared mammoth 25% ; savanna |
| N | aY9gD8_wQs4 | 2026-10-31 | 144,298 | 0.85 | How Long Would You Survive in Every Era of Earth? | 12 Minutes (white, top-right, only number) ; panicked stickman flees T-rex 55% ; sunset sky |
| N | K-NAo0FoibA | 2026-10-27 | 58,119 | 0.34 | Why Did Ancient Humans Evolve In Africa? | WHY AFRICA? ; yellow, top ; 6 small figures, spear points ; savanna |

### Paper Billions (@PaperBillionsTV) | 19,400 subs | finance news, bean-head caricatures

| Role | Video ID | Posted | Views | Views/sub | Title | Thumbnail read (text / colour, position / character / background) |
|---|---|---|---|---|---|---|
| T1 + newest | _MG4v3foET8 | 2026-11-10 | 2,771,184 | 142.84 | How a Chinese Spy Got Inside Nvidia | $2 BILLION OF CHIPS ; white+red, top ; caricature 40% grinning, chip passed under the table ; dark restaurant, warm bokeh |
| T2 + newest | Vy1m4ZXNzpo | 2026-11-13 | 1,244,976 | 64.17 | Why Nvidia Would Fail Without Jensen Huang | ONE ZIPPER. -$2 TRILLION ; white+red, top ; face 55%, sweating, gritted teeth, holds glowing zipper ; dark, green glow |
| T3 + newest | zEUKLSrbRZk | 2026-11-08 | 1,174,363 | 60.53 | Why the Stock Market Just Crashed | NVIDIA -$400B ; white+red, top ; face 40% sweat, mouth open, clings to a cracking chip on a cliff ; dark teal, green glow |
| T4 | hPCywNDA60o | 2026-11-06 | 185,776 | 9.58 | The Biggest IPO in History Lost $80 Billion | -$80 BILLION ; red-orange, top ; face 35% forced grin ringing a bell, fire behind ; burning trading floor |

### Primate Economics (UC14Fb2zWTEZklONPXFbLrTQ) | 577,000 subs | economics 'with Bananas', gorilla narrator

| Role | Video ID | Posted | Views | Views/sub | Title | Thumbnail read (text / colour, position / character / background) |
|---|---|---|---|---|---|---|
| T1 | 37C7fXr8XSY | 2026-01-26 | 1,135,658 | 1.97 | Financial Bubbles Explained with Bananas | no text ; gorilla 55% left, flat dead stare, holds coin with banana ; flat white |
| T2 | iWrLYpTv6GU | 2025-12-23 | 458,875 | 0.80 | How To Buy A House Explained with Bananas | no text ; same gorilla, banana-house prop ; flat white |
| T3 | nCS1BIIx7nw | 2026-07-31 | 314,786 | 0.55 | Money Laundering Explained with Bananas | no text ; masked gorilla, washing-machine prop ; flat white |
| T4 | 8UE7bPkt1NE | 2026-03-30 | 267,495 | 0.46 | Financial Terms Explained with Bananas | "Arbitrage" in quote marks, black, right ; same gorilla ; flat white |
| T5 | OKYYpBcpqxw | 2026-07-10 | 169,198 | 0.29 | Recession Explained with Bananas | no text ; gorilla eating banana wide-eyed, red falling arrow ; white |
| N | Fd2jzWdcOHY | 2026-10-27 | 122,171 | 0.21 | 401k Explained with Bananas | no text ; gorilla + 401(k) sun card ; white |
| N | HjlVexL2Lxk | 2026-09-28 | 142,839 | 0.25 | Options Trading Explained with Bananas (No AI) | OPTIONS TRADING (black, right) ; gorilla ; white |
| N | dB10EUmjHyc | 2026-08-21 | 136,881 | 0.24 | The Biggest Ponzi Scheme Explained with Bananas | no text ; gorilla in suit, wall of LIES bananas 60% ; yellow pattern |

### Little Bit Better (UCmbF1cyNa6y7uNYiqYmSVJw) | 1,430,000 subs | money/economics, stick-figure timelines

| Role | Video ID | Posted | Views | Views/sub | Title | Thumbnail read (text / colour, position / character / background) |
|---|---|---|---|---|---|---|
| T1 | zxVoCw3P1Gc | 2026-03-01 | 4,342,007 | 3.04 | Once You Understand Economics, You Can't Be MANIPULATED | Basic ECONOMICS ; cream Anton-style, 50% of frame ; stick timeline strip along bottom, $400 tags ; green dollar pattern |
| T2 | mnuOZcmoGD8 | 2026-05-03 | 3,747,271 | 2.62 | Once You Understand MONEY, You'll Stop Saving It [PART  | The Map Of MONEY ; same cream block ; timeline caveman to banker ; same green |
| T3 | C8KULYii7NY | 2026-06-09 | 1,864,254 | 1.30 | Once You Understand CASHFLOW, You’ll Never Be Broke Aga | CASHFLOW ; 1 word, giant cream ; small plumbing/water scene bottom ; same green |
| T4 | yon5fqz6-v8 | 2026-07-04 | 1,103,248 | 0.77 | Once You Understand DEBT, You'll Stop Saving Money [PAR | Who Creates MONEY? ; same ; same strip ; same green |
| T5 | Pd3HYjpmks4 | 2026-03-19 | 1,034,430 | 0.72 | How To Hit Financial Freedom SO Fast It’s Almost Unfair | ENTIRE MAP Starting From $0 ; cream + label pill ; props strip (piano, car, safe) ; same green |
| N | Qx4MnBsX5c8 | 2026-11-12 | 161,218 | 0.11 | Once You Master Psychology, You Master MONEY | Behavioral ECONOMICS ; same template ; props strip ; same green |
| N | CH4m8GkrOk0 | 2026-10-23 | 219,468 | 0.15 | MONEY Lessons I Wish Someone Told Me at 20 | notebook list + 'Don't Diversify YOUR MONEY' (white + red) ; off-template, no character ; white paper |
| N | hhUn8kmTfO0 | 2026-09-13 | 553,624 | 0.39 | Rich Dad Poor Dad by Robert Kiyosaki  [*Complete summar | RICH DAD ; POOR DAD split ; two stick men, cash fountain vs wheelbarrow ; green |

### Milo Whatsit (UCn5EsFaHQR5NgZZvGQb_EIA) | 2,510 subs | money 'What If', black-head stickman

| Role | Video ID | Posted | Views | Views/sub | Title | Thumbnail read (text / colour, position / character / background) |
|---|---|---|---|---|---|---|
| T1 | jTW5acB7jLM | 2026-10-21 | 291,390 | 116.09 | What If You Earned $1 Every Second ? | INFINITY MONEY? ; yellow-orange Anton, top right ; black-head char 55%, wide eyes, hands on cheeks ; golden vault of bills |
| T2 + newest | b5ZoaaZEkrU | 2026-11-12 | 247,907 | 98.77 | What If You Earned $1 Every Millisecond? | $1/MILLISECOND + red pill 1,000x FASTER ; white ; 3D toy character 40%, mild surprise ; orange burst + flying bills |
| T3 + newest | onChulrjFxs | 2026-10-29 | 9,958 | 3.97 | What IF You Were Born in North Korea? | NO WAY OUT? ; yellow, top ; same char shocked 45% ; North Korea scene, blue glow |
| T4 + newest | kphKYIiRRHI | 2026-11-09 | 7,658 | 3.05 | What IF you had 10 SUPER POWERS ? | SUPER POWER + 2 labels ; yellow, top ; same char arms out 50% ; blue/orange electron rings |
| T5 | xnVTjKPVQRw | 2026-10-21 | 3,435 | 1.37 | WHAT IF You Became Tiny? | BECAME TINY ; yellow-orange, top-left ; char 30% on a phone, coffee spill ; neon city |

### Ifverse (UCAapVhc6YLbQXKBoeIpaf9A) | 62,700 subs | 'What If' stickman story

| Role | Video ID | Posted | Views | Views/sub | Title | Thumbnail read (text / colour, position / character / background) |
|---|---|---|---|---|---|---|
| T1 | MroF1XmHOZw | 2026-10-07 | 4,730,930 | 75.45 | What If Your Reaction Time Was 10x Faster? | TOO SLOW. ; white/yellow stack, left ; black-head red-hoodie char 40% right, half-lidded smug eyes ; navy night, bullet with trail |
| T2 | 4kHPfx6Gy00 | 2026-10-14 | 1,481,997 | 23.64 | What If You Had 500 IQ? | 500 IQ + TEST BROKE. (red, bottom-right) ; char 55%, glint in eye, smirk ; smashed IQ gauge ; navy/blue |
| T3 | 9iB2XSmhxKo | 2026-10-08 | 698,363 | 11.14 | What If One Second Felt Like Ten? | TOO EASY? ; white/yellow, left ; char smirking, shooting ; dark room, ghost target |
| T4 | -GFNcSZYgtY | 2026-10-16 | 557,369 | 8.89 | What If You Used 500 IQ to Disappear? | 500 IQ COME GET ME. + NO MATCH tag ; char smirk, hooded enemies with red eyes ; red/black |
| T5 | ZqJioegj8IM | 2026-10-19 | 422,008 | 6.73 | What If You Woke Up in Kindergarten With All Your Memor | I KNEW. (gold) + 09.11 red tag ; char 45%, flat sad eyes, twin towers behind ; sunset |
| N | ZtmHO36fOBI | 2026-11-12 | 18,131 | 0.29 | What If You Created a New Niche? | WHAT DID I START? + VIEWS 4,670,000 plate ; wide-eye char 40% ; blurred amber |
| N | KK6j3_qPzBw | 2026-11-11 | 10,103 | 0.16 | What If You Were an AI Robot? | AI CAN'T CRY? ; gold, right ; robot 50% with a tear, binary droplet ; blurred dark |
| N | gH4drri3Klw | 2026-11-10 | 19,224 | 0.31 | What If You Woke Up in 2100? | NO NORMAL HUMANS? + 2100 ; shocked char + blue-eyed robot ; blurred |

### Jeremy Bearimy (UCIHVYxXnwAzTvNU0PE_ZLsg) | 56,900 subs | 'What IF' white-head character

| Role | Video ID | Posted | Views | Views/sub | Title | Thumbnail read (text / colour, position / character / background) |
|---|---|---|---|---|---|---|
| T1 | aV7_cA_xVXI | 2026-11-02 | 1,962,851 | 34.50 | What IF You Could See Who Has a Crush on You? | labels friend / CRUSH / friend (neon pills) ; 3 girls 90%, centre one deadpan ; pastel classroom |
| T2 | uJbSqDz17qg | 2026-11-03 | 1,203,997 | 21.16 | What IF You Saved Your School From a Shooting? | no text ; split: hero with crowbar (angry brows) vs gunman ; hallway |
| T3 | cfJOsooJMYU | 2026-11-05 | 714,516 | 12.56 | What IF You Could Learn Anything Instantly? | no text (book prop FIGHTING BASICS) ; smug hero + panicked friend with sweat ; warm dojo |
| T4 | 6AD10o_0Keg | 2026-11-06 | 365,982 | 6.43 | 6 Hours of "What IF" Videos to Fall Asleep to | 6 HOURS OF WHAT IF'S ; yellow+white, top-right ; sleeping char ; purple room (compilation) |
| T5 | shPeyaG3XUk | 2026-11-01 | 336,751 | 5.92 | What IF You Could See Who Will Become Famous? | no headline ; badges 27 vs 19,342,514 (red) ; smug hero in shades among fans ; pastel hallway |
| N | 2DuOyRQXJKE | 2026-11-14 | 2,755 | 0.05 | 1 Hour of CRAZY LOVE "What IF''s" to Fall Asleep to | 1 HOUR ; yellow, bottom ; hero between 2 girls, smug ; pink/purple |
| N | g_fTazD3KVU | 2026-11-14 | 16,385 | 0.29 | What IF You Lived in Minecraft For 24 Hours? | Hour 23 ; yellow, top ; hero on a diamond throne ; Minecraft cyan |
| N | OcJB2lXRYI4 | 2026-11-13 | 36,340 | 0.64 | What IF You Had Cheat Codes in Real Life? | none ; smug hero snapping vs electrified friend ; purple/yellow |

### FunNotSoFun (UCCc17RjtBzonDZ587FBRZfg) | 604 subs | money 'What If', yellow/red split-head

| Role | Video ID | Posted | Views | Views/sub | Title | Thumbnail read (text / colour, position / character / background) |
|---|---|---|---|---|---|---|
| T1 | ch7RZklvrjk | 2026-10-18 | 1,002,337 | 1659.50 | What If Your Money Grew 10x Every Day? | $40 MILK. ; yellow top-left + $40.00 price-tag prop ; 2 chars 70%: gasp (hands on cheeks) + worried with sweat ; supermarket, blurred, neon |
| T2 | FDeT0PgpKZE | 2026-10-17 | 249,634 | 413.30 | What If Nobody Could Feel Pain? | ONLY ME. ; yellow top-left ; teal char crying 50% among cheery crowd ; sunset street |
| T3 | ayr4WzXF46U | 2026-10-23 | 222,603 | 368.55 | Your Lies Weigh Nothing. Your Sister Carries Them. | MY LIES + arrow (red tag) ; char slumped under stacked bricks, other smiling ; sunny street |
| T4 | -KodeRGQXuE | 2026-11-05 | 209,362 | 346.63 | What If Nothing You Threw Could Ever Miss? | ROW 30. ; yellow ; $10,000 scoreboard ; arena, surprised yellow face |
| T5 | 20n5AkT__lQ | 2026-10-16 | 169,054 | 279.89 | What If Nothing Could Hurt You? | NOTHING. ; yellow, bottom-left ; char deadpan in fire 45% ; orange flames |
| N | qGI3F4hZtfk | 2026-11-14 | 485 | 0.80 | What If You Replaced Nvidia's CEO? | $5,400,000,000,000 (green) + NEW FRIEND? (yellow) ; smug pair at bar + turtle ; neon bar |
| N | PaFN5a8PS-g | 2026-11-13 | 3,506 | 5.80 | What If You Could See Everyone's Salary? | $31,200 (red) + $27,000,000 (yellow) + arrows ; 2 chars ; diner |
| N | 3mwHn2SPbvQ | 2026-11-12 | 1,886 | 3.12 | What If Everything Near You Moved in Slow Motion? | SLOW. ; yellow, top-left ; char with mascot, popcorn in slow motion ; stadium |

### All Answers (UCrGDUlj_hjaNz97jdXCOReA) | 11,800 subs | 'What If You Kept Getting X', 3D blocky figure

| Role | Video ID | Posted | Views | Views/sub | Title | Thumbnail read (text / colour, position / character / background) |
|---|---|---|---|---|---|---|
| T1 | iuJF3pib56U | 2026-10-29 | 929,798 | 78.80 | What If You Kept Getting Nicer and Couldn't Stop? | YOU ARE TOO NICE + PEOPLE YOU'VE HURT 60,418,207 ; gold/white/red serif+sans ; 3D blocky figure 35% with halo ; crowd, dark gold |
| T2 | C4MZDGFfn7M | 2026-10-18 | 568,083 | 48.14 | What If You Kept Getting Richer and Couldn’t Stop? | YOUR BALANCE $1 quadrillion AND STILL GETTING RICHER ; serif, top ; tiny figure in a cash mountain ; dark brown |
| T3 | BAYQ2W_v08s | 2026-11-06 | 480,091 | 40.69 | What If You Kept Getting Luckier and Couldn't Stop? | YOUR LUCK x10^30 AND STILL GROWING ; big serif number ; figure with glowing outline 40% ; dark wall |
| T4 | GcTIMFZJhg0 | 2026-10-18 | 404,876 | 34.31 | What If You Kept Getting Younger and Couldn't Stop? | YOU ARE NOW 66M years ago ; 'You are a dinosaur.' ; figure small, T-rex ; volcano |
| T5 | 6U5oZJeqH8Y | 2026-10-24 | 264,378 | 22.40 | What If Your IQ Kept Increasing and Couldn't Stop? | YOUR IQ IQ 250 AND STILL RISING ; purple glow number ; figure outlined purple ; dark |
| N | zvseclj5ykI | 2026-11-10 | 63,869 | 5.41 | What If Everyone Could Hear Your Thoughts? | HEARD BY 8B + 'What an idiot.' ; crowd turns to figure ; school hallway |
| N | wsAbOzewQVc | 2026-11-10 | 27,025 | 2.29 | What If You Kept Seeing Better and Couldn't Stop? | ZOOM x1,024 ; giant green eye ; none |
| N | 9aAQOG6YVOs | 2026-11-09 | 12,069 | 1.02 | What If You Kept Getting Smaller and Couldn't Stop? | YOUR SIZE 10^-6 m ; shoe as a mountain |

### Nobody Gets In (UCZDmrAO-bnBxU4_LiH40CjA) | 68,500 subs | stickman horror/story series

| Role | Video ID | Posted | Views | Views/sub | Title | Thumbnail read (text / colour, position / character / background) |
|---|---|---|---|---|---|---|
| T1 | oXj7bWgRX_I | 2026-10-13 | 4,119,889 | 60.14 | Zombie Outbreak: 30 Days Locked Inside a Supermarket | DAY 1 ; DAY 30 split, white/red ; same hero, grocery clean vs wrecked ; desaturated grey + one red cap accent |
| T2 | 2XYr2AEHDGI | 2026-10-16 | 2,195,210 | 32.05 | Stay in Your Room, Room 214 (School, Part 1) | TWO SLOW. ONE FAST. ; white+yellow, right ; terrified face at door 214 ; grey-green |
| T3 | 3N7ScfT7hn0 | 2026-10-20 | 646,592 | 9.44 | My Dead Boss Still Clocks In Every Night (Supermarket,  | SHE CLOCKED IN ; white+yellow, right ; ghost-boss face ; dark grey |
| T4 | 7V9Is3ng5do | 2026-10-21 | 591,556 | 8.64 | I'm the Principal Now, and the Bell Must Stay On (Schoo | STAFF ONLY sign (red, tilted) ; crowd of zombies + red-cap hero ; green |
| T5 | oy8RuvHQ-00 | 2026-10-26 | 345,025 | 5.04 | Back to Detention, With My Mom (School, Part 3) | DAY 61 ; DAY 90 split + PART 3 stamp ; hero in cap, lighter ; purple dusk |
| N | 1F5fPejcd50 | 2026-11-13 | 18,231 | 0.27 | The Dead Don't Need Air. Down Here, We Do. | IT TURNED BLUE ; blue flame candle ; dark |
| N | n82BR71YAi0 | 2026-11-11 | 28,391 | 0.41 | He Lived on the Other Side of Our Wall for 98 Nights (S | IT'S HOT ; hand on boiling wall ; orange |
| N | 8hAIBHg00Ic | 2026-11-09 | 22,128 | 0.32 | How a 17-Year-Old Survived 11 Days Alone in the Amazon | 11 DAYS ALONE + TRUE STORY DEC 24, 1971 tag ; figure at dead plane ; grey-blue |


---

# Per-channel analysis
Format: text · character · numbers · background/palette · template · props · curiosity gap · emotion · branding · top vs newer.

**Ink Explainer (170K; T1 18.8M, 110.7 views/sub; median 10.5).** 2 to 3 words, Anton-like condensed caps with a heavy black outline, **top of frame**, alternating yellow and white, a "?" on about half. Never repeats the title ("What Did Ancient Humans Actually Do All Day?" gets "NO JOBS"). Characters: bean-head cave people, 20 to 60% of frame, usually **calm or cozy** (eyes closed, grin), not panicked; eyes look at the fire, the mammoth or the odd one out. Numbers: none in the top 5 (the only one, "12 Minutes", is on a newer video). Backgrounds: fully painted, saturated, warm scenes with sky gradient or firelight; no blur. Template: headline top + wide scene below, identical on all 8. Props: arrow at the cup (T5), mammoth ribcage, speared mammoth. Curiosity gap: the text states one surprising *fact-claim* ("NO JOBS") and the title asks the question. Branding: only the template and the line style. Top vs newer: same template and quality; T1 is the premise "what did they do all day" plus a relaxing character, which is the contrast with what the viewer expects.

**Paper Billions (19.4K; 4 videos in range; median 62.4, T1 142.8).** 2 to 4 words in white + **red number**, top, Anton-style, ~15% of frame height, outline + shadow. Format = [subject] + [signed number]: "NVIDIA -$400B", "-$80 BILLION", "ONE ZIPPER. -$2 TRILLION". Not the title ("Why the Stock Market Just Crashed"). Character: one caricature head **35 to 55%** of frame with **sweat drops, open or gritted mouth, wide eyes**, hands on a prop that *is* the story (cracking chip, zipper, bell). Numbers: 4 of 4. Background: dark cinematic scene with a single green or warm glow, soft blur. Palette: near-black + white + red + one neon green. Template: 100% consistent (top number, face lower centre, glow prop). Curiosity gap: the number says how big, the prop says *what* but not *why*. Branding: the red minus-number format and the green glow. Top vs newer: same; T4 (the oldest, 186K) is smaller mainly because the channel had no audience yet, not because of the thumbnail.

**Primate Economics (577K; median 0.55, max 2.0).** 0 to 1 words (T4 is the quoted word "Arbitrage"), flat white background, one gorilla (55% left) with a **flat dead stare**, one prop in the open hand. Numbers: none. Palette: brown + one accent colour on the prop. Template: identical in 8 of 8. Curiosity gap: the prop only (a coin with a banana). Emotion: **none**, except T5 (wide-eyed, red falling arrow) and the newest "LIES" (suit, pattern wall), which are the two with more going on. Lesson: a flat white backdrop, a deadpan face and no text works for a channel with a 577K sub base and a brand, but it gets the lowest views/sub of the ten (0.55). A new channel can't borrow that.

**Little Bit Better (1.43M; median 1.3).** 1 to 3 huge cream block words on a **green money-pattern wall**, centre-top, ~50% of the frame, plus a small black label pill ("Basic", "The Map Of"); a **strip of tiny stick people** running left to right along the bottom (caveman to banker) with $ tags. Numbers: 2 of 5, small. Template: the same green + cream + strip on all five top videos; this is the most consistent template of the ten. Curiosity gap: "The Map Of MONEY" promises a diagram. Emotion: none (tiny figures). Top vs newer: T1 to T5 are all on the template (1.0M to 4.3M); the newest drifts to a notebook list and a book title (off-template), and those sit at 0.11 to 0.39 views/sub (age caveat, but the on-template ones took 3 to 6 months to reach 1M+).

**Milo Whatsit (2.5K; T1 291K = 116 views/sub, T2 248K).** 2 to 3 words in yellow-orange Anton with a heavy outline, top-right; one **black round head, huge white eyes, glossy white hoodie, hands on cheeks** at 45 to 55% of frame; background a saturated AI-painted scene with glow (vault of cash, blue electron rings). Numbers: "INFINITY MONEY?" and "$1/MILLISECOND" on the two hits. The second hit changes the template completely (3D toy character, orange burst, flying bills, white text + a red pill "1,000x FASTER") and is as big as the first, so the **money-superpower premise carried both**, not the template. The other three (North Korea, super powers, tiny) get 3K to 10K with the *same* thumbnail style as T1: the thumbnail did not rescue a non-money premise.

**Ifverse (62.7K; T1 4.73M = 75 views/sub; median 11.1).** 2 words (to 5), stacked left, white then yellow ("TOO / SLOW."), an accent-red second line for the payoff ("TEST BROKE."). Period-ended statements, not questions. Character: black-head red-hoodie stickman at 40 to 55%, **half-lidded smug or flat eyes** in 4 of 5, never panic; the *prop shows the superpower* (a bullet with a motion trail, an IQ gauge with a snapped needle). Numbers: "500 IQ", "09.11". Background: dark navy with a rim glow and a thin blue outline on the character. Template: very consistent. Top vs newer: the newer ones switch to blurred amber backgrounds, gold right-aligned text, longer question lines ("WHAT DID I START?", "NO NORMAL HUMANS?") and **wide-eyed shocked faces** instead of smug ones, with fewer props. They look softer. This is the clearest visible top-vs-newer difference, but they are also 2 to 5 days old.

**Jeremy Bearimy (56.9K; median 12.6, T1 1.96M).** **Three of the top 5 have no headline text at all.** The story is the picture: a hero with a crowbar facing a gunman, a hero reading FIGHTING BASICS beside a panicking friend, **two social badges "27" vs "19,342,514"** (a number gap with no words). Labels, when used, are tiny neon pills (friend / CRUSH / friend). White-head hero with a smug half-smile, saturated pastel or neon backgrounds, high brightness (average 0.82, the brightest of the ten). Template: same character + same rendering; each thumbnail is a one-beat scene. Curiosity gap: the gap between the two sides of a split or two numbers.

**FunNotSoFun (604 subs; T1 1.0M).** 1 to 2 words, yellow Anton top-left with a black outline, ends in a period ("$40 MILK.", "ONLY ME.", "NOTHING."), or a red tag + arrow ("MY LIES ->"). **The text is a concrete consequence, not the premise** ("What If Your Money Grew 10x Every Day?" gets "$40 MILK." with a $40.00 price-tag prop). Characters: yellow/red split-head hero plus black-head crowd, 2 characters filling 70% of the frame, **gasp, tears, deadpan**, sweat drops, "!" lines. Numbers: 2 of 5, always on a prop (price tag, scoreboard). Background: bright neon-lit scene, blurred. Newest ones add huge numbers ("$5,400,000,000,000 NEW FRIEND?") and more text; they are hours old, so no verdict.

**All Answers (11.8K; median 40.7; series).** The only channel with *more* text: a small tracked label ("YOUR BALANCE", "YOUR LUCK"), one **huge serif number** ("$1 quadrillion", "x10^30", "IQ 250"), a one-line italic tagline ("AND STILL GROWING. Walls can't stop you."). 3D blocky figure at 35 to 40% with a glowing outline, dark gold/brown/purple backgrounds. It repeats the title ("Kept Getting Richer" and "STILL GETTING RICHER"). The template is identical across all 8, so each new video in the series gets the click on recognition. Numbers: 5 of 5.

**Nobody Gets In (68.5K; T1 4.12M, 60 views/sub).** 2 to 5 words in white, yellow or red bold caps with outline; the top video is a **split screen "DAY 1 | DAY 30"** (clean grocery store vs the same store wrecked), and the 5th is "DAY 61 | DAY 90" + a "PART 3" stamp. Hand-drawn grey stick figure with one red cap as the only colour accent; faces are wide-eyed, small "o" mouth (fear, not comedy). Backgrounds are desaturated grey/green so the red cap and red text pop. Props: a real-looking STAFF ONLY sign, a door number 214. Curiosity gap: before vs after in one frame with the middle withheld.

---

# Shared patterns across the top performers
1. **Few words, one clear line.** Median 2 words; 71% are 3 or fewer; 7 of 49 have none. The long-text exception (All Answers) works because it is a fixed *label + one giant number + tagline* template for a series. Evidence a headline can be dropped entirely: Jeremy Bearimy (3 of 5 top videos no text) and Primate (4 of 5, but the lowest views/sub).
2. **The thumbnail is the consequence or the reaction, the title is the premise.** "NO JOBS" / "What Did Ancient Humans Actually Do All Day?"; "NVIDIA -$400B" / "Why the Stock Market Just Crashed"; "$40 MILK." / "What If Your Money Grew 10x Every Day?"; "TOO SLOW." / "What If Your Reaction Time Was 10x Faster?". Repeating the title shows up only in series templates (All Answers, Little Bit Better).
3. **Numbers do the work in money videos, and they sit on the object.** Paper Billions headline = a signed number; FunNotSoFun puts $40.00 on a price tag and $10,000 on a scoreboard; Bearimy shows 27 vs 19,342,514 on two badges. Money-topic hits carry a digit 62% of the time (15 of 24).
4. **One hero at 35 to 60% of the frame, one prop that carries the story.** A bell, a zipper, a chip, a snapped IQ gauge, a price tag. The prop is held, touched or looked at by the character.
5. **Emotion is intense *and* often contradicts the situation.** Panic and sweat (Paper Billions, FunNotSoFun, Milo) is only half the picture: Ifverse's smug half-lids with a danger prop in the frame, Ink's calm cave family, Bearimy's smirks, Nobody Gets In's small-o fear. The emotion is always readable at 320x180 because the eyes are the biggest white shapes on the dark.
6. **Before / after and time cues.** DAY 1 | DAY 30, DAY 61 | DAY 90 (the best story-channel hit, 4.1M), "AT AGE 12?", 09.11, "YOU ARE NOW 66M years ago", Hour 23. A pair of times or two numbers = a gap the eye wants to close.
7. **Text at the top or beside the character, two-tone, thick outline.** White + one accent (yellow in 6 of 10 channels, red for the number on Paper Billions). Text ends with a period or "?" so it reads as a spoken line. Text height is roughly 15 to 25% of the frame.
8. **Backgrounds are full-bleed, saturated or dark with one glow, or flat; they are never busy behind the text.** Dark navy/black + a single rim light (Paper Billions, Ifverse, All Answers), blurred bright scenes (FunNotSoFun, Bearimy), or one flat colour (Primate white, Little Bit Better green pattern). Contrast comes from a dark/light split of at least 3:1 between the text and what is behind it.
9. **One template per channel, and the hits are inside it.** Template consistency is 100% for Paper Billions, Little Bit Better, All Answers, Primate; hits that left the template (Milo's second hit) did it for a new premise, not a new look. Brand = a recurring *structure* (number in red at the top; cream block on green; label + number + tagline), not a logo.
10. **Almost no decorative icons.** Out of 49 top thumbnails: 0 caution triangles, a handful of arrows (Ink T5, FunNotSoFun T3, Paper Billions none), 3 "!" or stress-line marks on faces. Props and numbers do the pointing.

## What the top videos do that newer, lower-view ones don't
- **Mostly premise and timing, not thumbnail craft.** Same template, same quality, 10 to 100x gap: Ink 18.8M vs 27K (2 days old), Paper Billions T1 2.77M vs T4 186K, Milo's two money videos vs three non-money ones at 3K to 10K. Pixel metrics (saturation, brightness, edges) showed no top-vs-newer separation on any channel.
- **Where the thumbnail itself looks different** (Ifverse, Little Bit Better): the newer ones have softer contrast, longer or question-style text, the character wide-eyed instead of smug, fewer props, or leave the template. Treat as a "do not drift" warning, not proof.
- **Takeaway for Stix:** a perfect thumbnail won't rescue a weak premise (Pair 1: EP01 got 10 views). We still must make the thumbnail not worse than the three videos beside it.

---

# Rules for Stix thumbnails: the channel-wide template (Johnny 11-14: "applies to all thumbnails now")
Permanent system for every long-form from EP03 on, and the swap candidates for EP01 and EP02. A builder renders any episode from a short **spec** (below) using `painted_kit.js` + a shared `render_thumb.js`, with no per-episode layout work. Evidence for each rule = the shared patterns above. "Sheet" = that episode's math sheet or script numbers.

## 1. Global rules (every thumbnail)
1. **Max 3 elements:** one hero (Stix or the boss/prop-monster), one story prop that carries the number, one cue (ring, arrow, or split seam). **No caution triangle on any role** (Head ruling 11-14; 0 of 49 top thumbnails use one).
2. **Words:** 0 to 2 by default, 3 is the cap. A number together with its unit or label ("$392", "AGE 25", "$5,496 LEFT") counts as one word-unit; **every number carries a unit or label, no bare digits** (Head ruling). Headline ends in `.`, `?` or `!` so it reads like a spoken line. Number-only headlines are encouraged (Paper Billions, Bearimy).
3. **Headline never repeats a title's phrase, except where the metadata ban list keeps that pair apart (EP03 A).** Title = the premise; thumbnail = the consequence, reaction, or a number pair. A number that is in a title may be reused only as **one side of a pair or gap** that the title doesn't show ("$600 | $554.10" where the title only shows $600). Code check: compare headline tokens to the episode's 3 titles in `metadata/november-uploads.json`.
4. **The key number lives in one place:** the headline OR a prop, never both. Every digit comes from the episode's sheet; an export step greps the SVG text against the sheet whitelist and fails on any other number. Round the way the video says it (one number per quantity).
5. **Hero = 40 to 55% of frame height.** Stix's eyes are the biggest light shapes. Emotion is chosen **by role** (below) and contrasts with the threat when possible; gaze at the key number or the camera, never off-frame. Stress marks max 3.
6. **Layout grid (1280x720):** margins 56 left/right, 48 bottom; headline in the top band (cap height at least 16% of frame, about 115 px; reads at 29 px on 320x180); hero on one side, prop on the other; **bottom-right 15% (x>1088, y>612) empty**. Two-tone text: white/cream + ONE accent that takes the number. Ink outline about 15% of the font size + hard shadow (`K.headline` already does this). Font: Anton only.
7. **Background:** flat dark, or heavily blurred + desaturated, one rim light or glow on the hero, no gradient behind the text. Headline-to-background luminance contrast at least 3:1 (automated check on the headline bbox).
8. **One template, three roles.** The channel's brand is the structure (dark painted backdrop, top headline, Stix + one hero prop, one accent per variant), never a re-skin. Roles below set the skeleton, so A/B/C differ in **concept**, not only colour.
9. **Series stamp** (DAY 25, PART 2) only when it is a serialized run (Rent Run), in a corner outside the bottom-right zone.
10. **QA gate before Head review:** (a) 320x180 export reads: headline, number, face; (b) number grep passes; (c) title-repeat check passes; (d) element count <= 3 in the spec; (e) no two variants share a skeleton.

## 2. The three roles (fixed skeletons)
| Role | Idea | Skeleton | Accent | Stix mood | Background |
|---|---|---|---|---|---|
| **A: THE NUMBER** (paradox) | a number or labelled pair that looks wrong | Headline = signed number or labelled pair (`-$X`, `PUT IN $X | GOT $Y`, white + red), top band. Hero prop (the threat/monster) right at 50%, Stix left at 45%. A red ring on the key number. | red `#e3141c` (number `#ff1f1f`) | **panic** (wide eyes, sweat, hands on cheeks), eyes on the number | flat `#1d1b22` + red glow behind the threat |
| **B: THE MECHANISM** (the prop shows the problem) | one big prop carries the number: a bar, gauge, tag, stack | Headline 1 to 2 words top-left (white + cyan). Prop fills 55 to 60% and has the number **printed on it**. Stix 40% lower-left. | cyan `#19e6ff` | **deadpan / defeated** (half-lidded, one sweat drop), looking at the prop | flat `#18242e` + cyan rim light on the prop |
| **C: THE BEFORE / AFTER** (emotion over time) | the same Stix in two states | Hard vertical seam at x=640 (white ink line + hard shadow). Left panel warm and bright, right panel cool and desaturated. A labelled number pair or time pair is the headline (e.g. "AGE 25 | AGE 46"); no bare digits. Optional aged/deflated Stix on the right. | orange `#ff8a1f` | **hopeful left, drained right** (contrast within one frame) | left `#2a1f1a`-warm, right desaturated blue-grey |
If a role cannot be built from an episode's numbers (🔎), the brief says so: render only after the sheet exists.

## 3. Builder spec (short, one per variant)
```
{ "ep": "EP03", "role": "A",
  "headline": ["21", "YEARS", "?!"],          // tokens; digits must be in sheet.numbers (21 years = 256 months)
  "key": {"value": "21", "where": "headline", "ring": true},
  "hero": "boss",                              // boss | stix | carMonster | jacket | phone ...
  "prop": null,                                // object carrying a number (B), or null
  "stix": {"pose": "hands-on-cheeks", "mood": "panic", "gaze": "key"},
  "accent": "#e3141c", "bg": "#1d1b22",
  "sheet": ["21"], "bans_ref": "metadata/november-uploads.json#EP03.thumb_title_bans", "titles_ref": "metadata/november-uploads.json#EP03" }
```
New kit helpers for `painted_kit.js` (none exist yet): `splitPanels(seamX, leftSvg, rightSvg)`, `agedStix(...)`, `propWithNumber(prop, text)`, `numberPair(a, b, accent)` (headline of two numbers with an arrow), and `checkSpec(spec)` (words <= 3, element count <= 3, numbers in the whitelist, no title phrase repeats). Keep `render_ep03_v5.js` as the fallback; new renders are `v6`.

## 4. Don't copy
- **Characters:** no black-head hoodie figure (Milo, Ifverse), no yellow/red split-head hero (FunNotSoFun), no gorilla (Primate), no white-head blue-hoodie hero (Bearimy), no red-cap grey stick figure (Nobody Gets In), no caricature of a real person (Paper Billions draws Jensen Huang; we use only Stix and made-up props). No real politicians or crime scenes.
- **Templates as a set:** cream block on green money pattern (Little Bit Better), flat white + one prop (Primate), serif label + number + tagline on dark (All Answers), white + red signed-number headline on a dark scene (Paper Billions). We borrow the principle (a structure that repeats, a number that does the work), not the look.
- **Wording:** none of their phrases ("TOO SLOW.", "NO JOBS", "$40 MILK.", "NO WAY OUT?").
- **Render look:** glossy AI renders (Milo, FunNotSoFun, Bearimy) are not our painted coded look.
- **Real brands and logos on thumbnails:** none, and never a real card brand; the boss is made up.

## 5. Where the current EP03 thumbnails miss the pattern (contact_v5)
All three share one skeleton (2-word headline across the top third, Stix left, boss and tag right, a caution triangle at the same spot; triangles are now banned): 5 to 7 elements each. **"21 YEARS?!" repeats title 3, so it is never paired with title 3 (ban in the metadata JSON); Head kept it as A.** The triangle and arrow add nothing unique; tag labels are small at 320x180; the three layouts differ only by accent colour; all three use the same panic face. Right already: dark flat backdrop, saturated subject, red numbers on cream props, bottom-right mostly clear, Anton + ink outline, numbers from the sheet.

---

# Redesign briefs (headline words + key number, A/B/C)
Numbers are copied from each episode's math sheet or script and re-computed with `py` where the plan stated a derived value. 🔎 = no sheet yet: do not render that variant. Titles are from `metadata/november-uploads.json`. Order = Johnny's list: EP01, EP02, EP03, EP04, EP07 (BNPL), EP06, EP05, EP08, EP09, EP10.

**Does the study say fewer words or none?** Yes: median 2 words, 71% at 3 or fewer, 7 of 49 with no text. In these briefs **14 of 30 variants are number-only headlines with no letters**, no headline has more than 2 letter-words, and none exceeds 3 tokens. A text-free variant is a test arm, not a rule for every video (Primate's no-text template has the lowest views/sub of the ten).

## EP03 (Mon 16 Nov; Boss Fight)
Titles: "What If You Only Paid the Minimum on Your Credit Card?" / "How Long to Pay Off $6,200 Paying Only the Minimum?" / "What If Your Credit Card Took 21 Years to Pay Off?". Sheet: first minimum **$186**; last payment **2048** (256 months = 21 years 4 months); Year 1 balance left **$5,496**; age **25** now; debt-free at **46**.
- **A (red) "21 YEARS?!"** Headline = the paradox in words, white + red, ring on `21`. **Never paired with title 3** (`thumb_title_bans`). Boss card at 55% on the right, eyes on Stix; Stix 45% left, panic. No triangle. Elements: headline, Stix, boss.
- **B (cyan) "$5,496 LEFT".** Boss large top-right; the **HP bar enlarged across the lower third with `$5,496 LEFT` printed on it** (number + label on the prop; delete the 2048 calendar, arrow, triangle). Stix 40% bottom-left, deadpan, looking at the bar. Elements: bar text, boss + bar, Stix.
- **C (orange) split "AGE 25 | AGE 46".** Seam at x=640. Left: young Stix, hopeful, holding a cream receipt, `AGE 25`. Right: cool grey, Stix aged (grey tint, sag lines) with the boss still on his shoulders, red-ringed `AGE 46`. No triangle. Cite: the DAY 1 | DAY 30 split is the top hit on the story channel (4.1M).
- **Upload order: A first, then C, then B** (Head ruling). "$186 -> 2048" is rejected.

## EP01 (live; "Level 0"; swap candidates)
Titles: "Why You're Broke on $60K a Year" / "You Make $60K. So Why Is Your Account at $3.17?" / "The $60K Paycheck Trap Nobody Explains". Script on-screen numbers: take-home **≈ $3,880/mo**, spending **$4,128**, gap **-$248**, paycheck **$1,790** (biweekly), three leaks. Resolved 11-14: the sheet now reads exact $3,878, display $3,880 (what the live video shows), gap -$248 from display values. Thumbnails use the display value $3,880.
Current v2 thumbnails repeat the titles ($60K, $3.17).
- **A (red) "-$248 A MONTH".** Signed-number headline (3 tokens, not in any title). Stix 45% left, panic, holding an empty paycheck stub; right: a bucket with a red puddle (prop, no number). Ring on `-$248`.
- **B (cyan) "3 LEAKS."** Prop = a bucket with 3 holes spraying coins, `$1,790` printed on the bucket. Stix deadpan beside it. (Script: "find the three leaks".)
- **C (orange) split "$3,880 TAKE-HOME | $4,128 SPENT".** Left: Stix relaxed with a stack of bills; right: the same Stix under a pile of receipts, red sweat. Numbers only. (The gap `-$248` is the video's reveal, withheld.)
- Swap logic: keep live thumbnail C ($3.17) as control if Johnny wants; the new set is the test of the template.

## EP02 (live; "What If You Had to Pay Rent With Only DoorDash?"; swap candidates)
Titles: "What If You Had to Pay Rent With Only DoorDash?" / "What If You Had 30 Days to Make Rent on DoorDash?" / "What If Rent Was Due and DoorDash Was All You Had?". Sheet: app total **$2,310**; mileage cost **$1,142** (1,141.88); SE tax **$165**; kept **$1,003** (1,003.07) = **$9.55/hr**; rent **$1,000**; over by **$3.07**; Day 25 kept **$836**; short **$164** (164.11); Day 13 **$1,001 / $435**.
Current v3 are strong but text-heavy (headline + two-row receipt + triangle + clock).
- **A (red) "$2,310 -> $1,003".** Number pair headline (neither is in a title). Hero: the car-monster (`K.carMonster`) at the right eating the receipts; Stix panic left. Ring on `$1,003`.
- **B (cyan) "$164 SHORT."** Prop: a RENT bar (`$1,000` target is not printed) at 836/1,000 filled with a dashed gap and `$164` on the gap; calendar page "25" as the only secondary item is dropped (the DAY stamp stays in the corner as the series cue). Stix deadpan, looking at the bar.
- **C (orange) split "$836 | $1,003".** Left: Day 25, Stix sweating at the bar; right: Day 30, Stix slumped with relief, rent paid "by three dollars" (the $3.07 is withheld). Numbers only.

## EP04 (Thu 19 Nov; Side Quest, thrift flip)
Titles: "What If You Flipped Thrift Clothes for a Month?" / "Is Flipping Thrift Store Clothes Actually Worth It?" / "$8 Jacket, $40 Sale? The Thrift Flip Math Nobody Shows". Sheet: spent **$160**; revenue **$392**; fees **$58.91**; profit **$173** (173.09); **20 h**; **$8.65/hr**; unsold **6** = **$48**; sold 14 of 20. Never use the $20.37 replay number or $32 in a thumbnail.
- **A (red) "$8.65/HR".** (Never paired with a title that states $8.65.) Headline = the reveal, white + red. Hero: the through-line jacket prop with eyes and a sweat drop at the right; Stix panic left (eyes on the jacket). Title 3's `$8` and `$40` are not used.
- **B (cyan) "$48 STUCK."** Prop: an overflowing closet rail, a hanger tag printed `$48` on the last jacket. Stix deadpan in the doorway. (6 unsold is the withheld cause.)
- **C (orange) split "SOLD $392 | KEPT $173".** Left: Stix grinning with bills raining, a pile of jackets; right: cool grey, same Stix with a smaller pile and a toll-booth bar. Number pair, no words.

## EP07 (Mon 23 Nov; Boss Fight, BNPL; sheet written 11-14: `scripts/math-sheet-ep07.md`)
Titles: "Buy Now, Pay Later Is a Trap. Here's the Math." / "\"Only $100\" Five Times: The Pay-in-4 Trap" / "Watch This Before Black Friday Checkout (Pay-in-4)". Definition: pay-in-4 = 4 equal payments, first at checkout, then every 2 weeks; a **$100** purchase = 4 x **$25**; five stacked = **$125 every 2 weeks, $500 in all** (the old "$500 every 2 weeks" and "$1,083/month" are dropped). 🔎 late fees and credit impact vary by company: none on a thumbnail. Avoid `$100`, "five times", "Pay-in-4", "checkout" in headlines.
- **A (red) "$125 / 2 WEEKS".** Headline = the stack. Hero: five phone-notification cards stacked into a tower looming over Stix (panic, left). Ring on `$125`.
- **B (cyan) "INVISIBLE."** Prop: five small, calm receipts in a stack that is fading to transparent, `$500 TOTAL` printed on the top receipt. Stix deadpan, squinting at it.
- **C (orange) split "1 PLAN | 5 PLANS".** Left: Stix relaxed with one phone receipt; right: Stix buried under five.

## EP06 (Thu 26 Nov; Side Quest, 7 holiday hustles; sheet 🔎 pending)
Titles: "7 Side Hustles That Can Pay You Before Christmas" / "Need Money Before the Holidays? 7 Side Quests" / "7 Holiday Side Hustles (and the Catch With Each)". Known: **7** quests; **29 days** from Thu 26 Nov to Dec 25 (`py` date diff; the hook says "about thirty days": keep one value, say 29 or say "about 30" everywhere); seasonal overtime **1.5x** (🔎 verify, applies over 40 hours). Pay ranges for each quest: 🔎 none verified yet, so no dollar figures.
- **A (red) "29 DAYS."** Headline = the deadline, white + red; Stix panic holding a fanned hand of 7 quest cards. The title shares "7" only (kept off the headline).
- **B (cyan) "1.5x PAY."** 🔎 until verified. Prop: a paycheck with a bold `1.5x` stamp, a seasonal shift badge. Stix deadpan.
- **C (orange) split "NOV | DEC".** Left: Stix broke and cold, an empty wallet; right: Stix in a Santa hat with a full stocking. Calendar-fact only (no money number until a sheet exists). Mark all dollar figures 🔎.

## EP05 (Mon 30 Nov; Level 0, first paycheck)
Titles: "Why Your First Paycheck Is Smaller Than You Think" / "$15 an Hour Is NOT $600 Every Two Weeks" / "Who Is FICA and Why Did They Take My Money?". Sheet (recomputed): 15 x 20 x 2 = **$600**; FICA **7.65% = $45.90**; **$554.10** before income tax. 🔎 federal withholding at this pay level for 2026 (keep it out of the thumbnail).
- **A (red) "-$45.90".** Signed number headline. Hero: a made-up tax-collector prop (a paper-clip man with a stapler claw) pinching the stub; Stix panic. Number not in any title.
- **B (cyan) "NOT DONE."** Prop: a paycheck stub with `$554.10` printed on it and a red scissor mark; Stix deadpan (the headline answers "is that all they take?" with "no": income tax comes after).
- **C (orange) split "$600 | $554.10".** Left: Stix hopeful with a bright stub; right: grey stub, same Stix flat-eyed. `$600` is shared with title 2 only as one side of this pair, which is allowed by rule 3.

## EP08 (Thu 3 Dec; What If, invest $5 a day)
Titles: "What If You Invested $5 a Day Starting at 16?" / "$5 a Day Could Grow to $771,000. Here's How." / "Start at 16 vs 30: The $500,000 Difference". Sheet (recomputed, 7% yearly, ~$152/month): start 16 -> **$770,944 = $771,000** (put in **$89,425 = $89,000**); start 22 -> $498,245 (put in $78,475); start 30 -> **$273,910 = $274,000** (put in $63,875). **Flag:** title 3 says "$500,000 Difference" but 770,944 - 273,910 = **$497,034 (about $497,000)**, so the title breaks "one number per quantity": change to "$497,000" or reword.
- **A (red) "PUT IN $89,000 | GOT $771,000".** Labelled pair, in-and-out (cash in vs result). Hero: a coin snowball at the right; Stix panic-delighted (wide eyes). `$771,000` appears in title 2 only as one side of the pair.
- **B (cyan) "STARTED LATE."** Prop: a smaller coin pile with `$274,000` printed on the base; a huge shadow of a bigger pile behind it. Stix deadpan, looking at the shadow.
- **C (orange) split "AGE 16 | AGE 65".** Left: teen Stix with a $-coin; right: aged Stix (grey hair, cane) on a mountain of coins. Labelled ages. `16` is in titles 1 and 3, so it is used only as one side of the pair with `AGE 65` (from the beat-sheet hook, not in any title).

## EP09 (Mon 7 Dec; Side Quest, UGC; sheet 🔎 pending)
Titles: "Brands Pay Regular People to Make Videos. What Does It Pay?" / "UGC With No Followers? Here's the Real Math" / "Getting Paid to Film Products: Is UGC Worth It?". Known: **3** sample videos for the portfolio; "50 pitches" is the beat sheet's *example*. 🔎 rate per video, replies per 50 pitches, hours per video, effective hourly rate: not computed yet. **Do not render until the sheet exists.**
- **A (red) "50 PITCHES." + 🔎 result number** (replies out of 50, from the sheet). Hero: a pile of unread DMs; Stix panic.
- **B (cyan) "$🔎 AN HOUR."** Effective hourly rate once computed; prop = a clapper board with the rate printed; Stix deadpan.
- **C (orange) split "0 | $🔎".** Left: Stix filming at his desk, 0 followers; right: Stix with a first brand cheque (first-month pay 🔎).

## EP10 (Thu 10 Dec; Boss Fight, car loan)
Titles: "The Car Payment That's Keeping You Broke" / "72-Month Car Loans Are a Trap. Here's the Math." / "$504 a Month for 6 Years: The Car Loan Trap". Sheet (recomputed, 9% APR): $28,000 over 72 months = **$504.72/month ($505)**, interest **$8,339**; over 60 months = **$581.23**, interest $6,874; $12,000 used over 48 months = **$298.62 ($299)**, interest $2,334. **Flag:** title 3 says "$504 a Month" but $504.72 rounds to $505; align the title (or say "$504.72").
- **A (red) "-$8,339".** Signed number; hero = `K.carMonster` chewing a receipt; Stix panic. Not in any title.
- **B (cyan) "CHEAPER?".** Prop: a monthly price tag `$505` on the car; behind it a huge shadowed total (the $8,339 is withheld). Stix deadpan.
- **C (orange) split "$505 | $299".** Left: Stix stressed beside a new car (the 72-month loan); right: relaxed beside a modest used car (the 48-month, $12,000 loan). Numbers only.

## Short covers (do they matter?)
Not studied directly: the sample was the long-form `/videos` tab for all 10 channels, so there is no measured evidence on Short covers. Reasoning from the platform: Shorts autoplay in the feed, so the cover mostly shows on the channel Shorts grid and in search, and YouTube's default is a chosen frame. Cheap, low-risk rule (unproven, so test it): treat the **first 1.0 s hook frame as the cover** and build it as Role A (a number or pair + Stix face, upright, 1080x1920, number in the top third, nothing in the bottom 25% or right rail, per the Shorts safe zone). Series Shorts (Rent Run) add the DAY stamp. Don't spend design time on separate cover art until the Shorts grid CTR data from Studio says covers matter.

## Flags for Johnny / the coordinator
1. EP08 title 3 "$500,000 Difference" is actually $497,034 (about $497,000).
2. EP10 title 3 "$504 a Month" should be $505 (504.72) or "$504.72".
3. EP01 sheet: resolved 11-14 (exact $3,878, display $3,880, gap -$248 from display values).
4. EP07: resolved 11-14, one definition (4 x $25 per $100 purchase; $125 every 2 weeks, $500 in all).
5. EP06 and EP09 have no sheet: their A/B/C stay 🔎 until it exists. EP06 "30 days" vs the computed 29.
6. Rule 3 (never repeat the title) is stricter than the data: All Answers and Little Bit Better repeat theirs and still do fine. I kept it, relaxed to allow one shared number as one side of a pair.
