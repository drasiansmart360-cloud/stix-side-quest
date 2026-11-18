# EP07 · FINAL BOSS — "Buy Now, Pay Later Is a Trap. Here's the Math." (script v1.1, 2026-11-17: h05 cut to one sentence + h06 "stick around" per Opus head review)

**Airs:** Wed 25 Nov, 1:00 pm CT (Thanksgiving week; the Tue 24 Short goes at 12 pm, the cutdowns Thu 26 + Fri 27 go AFTER this is live, Related video = EP07) · **Length:** 1,497 spoken narration words (audit count) at ~185 wpm = about 8.5 min with the silent holds. Section times below are estimates from `py` word timing and must be re-timed from the real VO; the description chapters in `metadata/november-uploads.json` are copied from them.
**Titles to test:** see `metadata/november-uploads.json` (source of truth): Buy Now, Pay Later Is a Trap. Here's the Math. · "Only $100"… Five Times: The Pay-in-4 Trap · Watch This Before Black Friday Checkout (Pay-in-4)
**Thumbnails:** `thumbnails/ep07/` (A $125 EVERY 2 WEEKS · B $500 TOTAL · C 5 PLANS). Numbers come from `scripts/math-sheet-ep07.md` (`py scripts/math_sheet_ep07.py`, extras in `py scripts/math_sheet_week_11_23.py`). One definition everywhere: pay-in-4 = a purchase split into 4 equal payments, the first at checkout, then one every 2 weeks (days 0, 14, 28, 42). **$100 purchase = 4 x $25.** "Only $100" is the purchase price, never the instalment.
**Honesty:** a pretend afternoon. Stix is a made-up character; every price is an example; we did not actually stack plans. No brand is named. No late-fee amount and no credit-report claim beyond "varies by company, read your terms" (🔎 until an official company page is cited; see math sheet).

## One Better Rule (vs EP06 build / EP04 render): the acting gap
Stix changes pose or position, or another character acts, at least once every 8 s (5 s frame sweep, no more than 2 frames in a row with the same Stix pose and place). Every scene below is written as Stix ACTIONS first; no icon-only beats. Plus the 11-17 Reels shape: **ritual -> escalation -> turn -> callback + memory question.** Ritual = the "ONLY $100" sign; escalation = the plans counter 1 -> 5; turn = $125 leaves; callback = the sneaker store with the sign flipped.

**Number cap (spoken + on-screen):** only $100, $25, $125, $500, "four payments", "five plans", days 0/14/28/42 (HUD), "six weeks", "forty-eight hours" (a rule, not a statistic), and the 4 example due dates on the wall calendar (Nov 27 · Dec 11 · Dec 25 · Jan 8, `py` on the extras sheet). Nothing else. No monthly figure ($270.83 stays unused), no late-fee figure.

**STIXRIG verbs used:** walk, run, sprint (carry), sit, kneel, hop, slump, phone-tap, point, fist-pump, facepalm, celebrate, pace, carry-bags, hold-sign, flop-on-couch, pen-write. Facing flips with the direction of travel.

**EDIT KIT v3 + Reels study 11-17 (applies to every scene):**
- **Stix is the full-frame actor** (50-80% of frame height), never a corner mascot. One physical action per 3-5 s beat; the action shows the idea, the number comes after as the punchline.
- **HUD top-left (counter):** `PLANS n` (1 -> 5) in JetBrains Mono, a small pill tag under it (`DAY 0 / 14 / 28 / 42` when a due date is on screen), and the only number on screen besides the one prop. It freezes at `PLANS 5`, then moves once at the end of the callback to `PLANS 1`.
- **Feeling line:** one calm upright serif line per key beat, second person, ONE gold italic keyword (`[LINE]`, shown as *word*). Anton only for shock numbers on props.
- **Motion-graphics reveal:** the $125 is five receipts that fan into a stack; the $500 is coins pouring into a pile. Not a card.
- Cast: Stix (gold-coin head) · The Phone (a phone with stick legs and a tiny-teeth grin, the "pay in 4" salesman; never a real app, no logo) · Marcus (orange beanie, one cameo). Stix never speaks (faces + mood SFX only). Side characters have no narrated lines.
- Zone map fixed: HUD top-left · place tag top-right · hero centre · captions ~y 1,000 · nothing readable below y 1,500 (Shorts) / bottom 15% (long-form). The old prop exits 0.2 s before the new one enters. Crop guard 5%. 3-layer parallax + slow push-in, reframe every 2-3 s, one SFX per new element, music drops on punchlines, odometer on every number, whip pan between places, calendar-flip for time jumps, cutaway every 5-8 s, fourth-wall bridge into the end card.
- Captions: 3-5 words from a display text (digits + commas); the **JOHNNY** lines are the TTS text (numbers as words).

Key: **JOHNNY** narration (Voice D) · `[STIX]` silent face/action beat + non-vocal mood SFX · `[V]` visual and Stix action · `[T]` caption/prop text (display) · `[LINE]` serif feeling line · `[HUD]` counter · `[SFX]` sound · `[CHAP]` chapter start

---

## 0:00 HOOK: FIVE BAGS BEFORE LUNCH
`[CHAP]` Intro
`[HUD]` `PLANS 0` pops in top-left.
`[V]` Mall concourse, Black Friday banners. Stix SPRINTS toward camera carrying shopping bags, phone in his free hand, thumb tapping. Each tap: a bag hops onto his arm and the HUD ticks `PLANS 1`... `PLANS 5`, five fast ticks. `[STIX]` manic grin, then wide eyes. `[SFX]` thumb tap, cash-register ping x5, rising riser
**JOHNNY:** Four easy payments of twenty-five dollars. That's the whole pitch.
`[LINE]` Four easy *payments.*
**JOHNNY:** Stix just tapped it five times before lunch.
`[V]` He skids, flops onto a fountain rim, bags in a heap. A calendar page rips off the wall behind him; a big sticker slaps the wall: "$125 EVERY 2 WEEKS". `[STIX]` slow sweat drop, checks phone. `[SFX]` page rip, sticker slap, music cuts
**JOHNNY:** By Friday, one hundred twenty-five dollars leaves his account every two weeks, and he can't tell you where it goes.
`[V]` Stix points at the viewer, then at the sticker. `[STIX]` pleading face `[SFX]` blip
**JOHNNY:** Short answer: pay-in-4 isn't evil. Stacked, though, it's a trap. Lowkey the best trap ever built, because it never feels like one.
**JOHNNY:** If you've got a Black Friday cart open right now, watch what five tiny payments do to one normal paycheck.
**JOHNNY:** Stick around for the one rule that stops this before you tap pay. The long answer starts with one pair of sneakers.

## 0:43 SCENE 1 — THE SNEAKERS (how pay-in-4 works)
`[CHAP]` How pay-in-4 works
`[HUD]` `PLANS 0`
`[V]` Whip pan to a shoe store. Stix WALKS in, KNEELS at the display, holds one sneaker up. A price tag swings off it: "$100". `[STIX]` longing, then pats his pockets, flinches. `[SFX]` shoe squeak, tag swing
**JOHNNY:** Meet the sneakers. A hundred dollars. Stix wants them, but he doesn't want to feel a hundred dollars leave.
`[V]` The Phone hops onto the counter, grins, unrolls a little banner: "PAY IN 4". Stix steps back, then leans in, interested. `[STIX]` curious head tilt `[SFX]` pop, shiny ding
**JOHNNY:** Then the checkout screen makes an offer. Pay in four. No big form, no long wait. Two taps and the sneakers are his.
**JOHNNY:** Notice what just happened to the price. A hundred dollars used to be a number you stop and think about. Twenty-five dollars is a number you just click past.
`[V]` Stix leans toward the camera, taps the HUD. A comment-bubble prop pops top-right: "HOW MANY PLANS?" `[STIX]` point at viewer `[SFX]` ding
`[T]` HOW MANY PLANS DO YOU HAVE?
**JOHNNY:** Quick question, and I'll answer it before the end. How many pay-in-4 plans are open on your phone right now? Drop the number in the comments. Be honest.
`[V]` Four glowing stepping stones appear across the floor. Stix HOPS onto the first and a "$25" prop pops over it; calendar flips; he hops to the second (HUD pill `DAY 14`), flip, third (`DAY 28`), flip, fourth (`DAY 42`). `[STIX]` hopping, counting on his fingers `[SFX]` stone thud, calendar flutter x3
**JOHNNY:** Here's how it works. The hundred dollars is split into four equal payments. Twenty-five dollars at checkout. Then twenty-five every two weeks, three more times.
**JOHNNY:** Day zero, day fourteen, day twenty-eight, day forty-two. Six weeks, and the sneakers are paid off. Some plans charge no interest if you pay on time, and that's exactly why it feels free.
`[LINE]` It feels *free.*
`[V]` Stix peels the "FREE" sticker off the sneaker; underneath is the "$100" tag again. He holds the tag up to the camera. `[STIX]` knowing nod `[SFX]` sticker peel, flat womp
**JOHNNY:** It isn't free. It's one hundred dollars, cut into four slices small enough to swallow.

## 1:41 SCENE 2 — ONE PLAN IS FINE
`[CHAP]` One plan is fine
`[V]` Stix WALKS out of the store wearing the sneakers, a bounce in his step, through a sunny park. At each stone (DAY 14, DAY 28) he stops, taps his phone, gives a small FIST-PUMP. At the last stone (DAY 42) he JUMPS and CELEBRATES; confetti. `[STIX]` proud, then pure joy `[SFX]` happy ding x3, confetti pop
**JOHNNY:** And honestly, one plan is fine. Stix pays twenty-five dollars, walks around in new sneakers, pays twenty-five again. Nothing scary.
**JOHNNY:** On time, every time. If Stix had stopped at one, this video would be two minutes long.
`[V]` The park background slides away; the mall rises behind him, banners flapping. Stix looks over his shoulder. `[STIX]` uh-oh `[SFX]` record scratch
**JOHNNY:** It's not the whole story. Because nobody stops at one. The plan worked, it felt great, and your brain files it under "easy." That's the sentence that gets expensive.

## 2:05 SCENE 3 — THE STACK ("ONLY $100", five times)
`[CHAP]` The stacking problem
`[HUD]` `PLANS 1`. Ritual: in every purchase beat Stix holds up a sign in the same spot (left of frame): "ONLY $100". Same fixed SFX each time (rubber-duck squeak). The sign is a little smaller every time.
`[V]` Rewind effect (VHS rewind lines, calendar flips BACKWARD to day 0): Stix walks backward into the store, still holding the sneakers bag. `[SFX]` rewind whirr
**JOHNNY:** But rewind. Back to checkout day. The sneakers are ten minutes old, and his thumb is already itching.
`[V]` Plan two. A headphone stand. Stix puts on huge headphones, bobs his head, holds up the sign, thumb-taps. HUD `PLANS 2`. `[STIX]` happy bob `[SFX]` squeak, tap, ping
**JOHNNY:** Plan two. Headphones. It's only a hundred dollars. And the checkout says four payments of twenty-five.
`[V]` Plan three. A jacket rack. Stix spins in a jacket, strikes a pose, sign (smaller), tap. HUD `PLANS 3`. `[STIX]` main-character pose `[SFX]` squeak, tap, ping
**JOHNNY:** Plan three, a jacket. It's only a hundred dollars.
`[V]` Plan four. Stix FLOPS onto a couch with a game controller, sign (smaller), tap with his thumb without looking. HUD `PLANS 4`. `[STIX]` glazed eyes `[SFX]` squeak, tap, ping
**JOHNNY:** Plan four, a game he'll play for exactly one weekend. It's only a hundred dollars.
`[V]` Plan five. Stix kneels over a gift box and a ribbon, softens. The sign is tiny; he holds it up with two fingers. HUD `PLANS 5`; the Phone watches from his shoulder, grinning wider each time. `[STIX]` warm, then a hint of worry `[SFX]` squeak (tiny), tap, ping
**JOHNNY:** Plan five. A gift for someone he loves. Hard to feel bad about that. It's only a hundred dollars.
`[V]` The five bags line up in a row behind him; Stix turns, counts them with his finger, stops at the fifth. `[STIX]` confused frown `[SFX]` soft tick x5
**JOHNNY:** Notice what never happens. Nobody ever says five hundred dollars out loud. Each purchase on its own is a rounding error. That's the design.

## 2:41 SCENE 4 — THE FRIDAY THE MONEY LEAVES
`[CHAP]` $125 every two weeks
`[V]` Stix is flat on the couch asleep, phone on his chest. Calendar flips fast (match cut, two weeks). A phone alarm buzzes; five notification stubs fly in and print as five receipts that fan out, then slide together into one tall stack. The stack's top label lands: "$125". `[STIX]` jolts upright, sits stiff, slowly turns his head `[SFX]` buzz, printer chatter x5, stack thud
**JOHNNY:** All five plans started the same afternoon, so they share the same due dates. Fast forward two weeks. Every one of them has a payment due. Five times twenty-five dollars. One hundred twenty-five dollars leaves his account. Every two weeks.
`[V]` Stix pulls up a balance bar (his account, a green bar, in-scene prop). The stack takes a big bite out of it. `[STIX]` slump, clutches the bar `[SFX]` chomp, deflate
`[T]` $125 LEAVES
**JOHNNY:** Not once. Day fourteen, day twenty-eight, day forty-two. Four due dates in all, and every one of them takes a hundred twenty-five.
`[V]` Calendar rips page by page (six pages) while coins pour from the top of the frame into a pile beside Stix; the odometer on the pile climbs and lands on "$500". Stix wades, up to his knees in coins, arms out. `[STIX]` jaw drop `[SFX]` coin cascade, odometer ticks, music out on the landing
**JOHNNY:** Add it up. Five hundred dollars over six weeks. The exact same five hundred he would have paid if he bought everything on day one. The only thing the plan changed was when it hurts. His account is cooked, no cap.
`[LINE]` Same money. Different *timing.*
**JOHNNY:** And here's the sneaky part. Your paycheck doesn't know about the plans. It shows up the same size either way. So every due date, a bigger slice of it is already spoken for before you open your banking app.

## 3:25 SCENE 5 — WHY IT FEELS INVISIBLE
`[CHAP]` Why it feels invisible
`[V]` Stix stands in a hallway; five doors, each with a small phone-shaped nameplate. Marcus (orange beanie) walks in with a smoothie and raises an eyebrow. Stix WALKS to door one, peeks in: one little "$25" balloon. Door two: "$25". He PACES back and forth between the doors, losing count, scratching his head. `[STIX]` anxious pacing, mouths numbers `[SFX]` door creaks, balloon squeaks
**JOHNNY:** Here's why it feels invisible. Every plan lives in its own app, with its own little reminder, and none of them knows about the others.
**JOHNNY:** Ask Stix how much he owes and he can only answer one door at a time. Twenty-five here. Twenty-five there. Nobody shows him the big number.
`[V]` Marcus shrugs and walks off. Stix FACEPALMS; a tiny "$25" balloon floats up out of each door and pops one by one. `[STIX]` facepalm `[SFX]` pop x5
**JOHNNY:** Your brain doesn't panic at twenty-five dollars. It panics at a hundred twenty-five, when it finally adds up. It's giving "no big number, no big problem."
`[LINE]` Small numbers don't set off *alarms.*
**JOHNNY:** Think about how you'd feel if a store asked for five hundred dollars at the register. You'd stop. You'd put something back. Splitting it into slices removes the moment where you stop.
`[V]` Stix SITS on the hallway floor, five balloons floating around him, and quietly starts adding them on his fingers. `[STIX]` focused squint `[SFX]` soft thinking-tick, riser

## 4:03 SCENE 6 — THE BLACK FRIDAY CALENDAR
`[CHAP]` Black Friday math
`[V]` A big wall calendar. Stix, in a Santa hat now, WALKS across it carrying a gift bag, stepping on four highlighted squares: "Nov 27" (Black Friday), "Dec 11", "Dec 25", "Jan 8". On "Dec 25" the square pops open and a tiny Santa-hat Phone pops out, waving. `[STIX]` jolly, then deadpan stare at the Phone `[SFX]` sleigh bell, floor creak, womp
**JOHNNY:** Now put it on a real calendar. Check out on Black Friday and your first payment is that day. The next one lands two weeks later. The third one lands on Christmas Day.
**JOHNNY:** And the last one lands in January, after the gifts are unwrapped. You're still paying for a present that's already in a closet.
`[V]` Stix pulls the Christmas-day square toward himself like a trapdoor and peeks under it: a tiny holiday budget jar, nearly empty. `[STIX]` wince `[SFX]` hollow clink
**JOHNNY:** That's the real Black Friday trap. The deal ends Friday, but the payments follow you straight through the holidays and into the new year.
**JOHNNY:** Your holiday budget has to be big enough for the payments you already owe. That's where it gets tight.

## 4:37 SCENE 7 — WHAT IF YOU MISS ONE
`[CHAP]` Missing a payment
`[V]` Stix oversleeps; his alarm buzzes red. He bolts upright, RUNS through the street with socks on one foot, phone buzzing in his hand, slides to a stop at a cash machine and slumps against it. The Phone hops onto the screen and shrugs. A tiny signpost pops up beside Stix: "READ YOUR TERMS". `[STIX]` panic, then deflated sigh `[SFX]` alarm, running footsteps, slide, womp
**JOHNNY:** What if a payment day comes and the money isn't there? This part changes from company to company, so I won't put a number on it.
**JOHNNY:** Some plans charge a late fee. Some can pause your account. Whether a missed payment shows up on your credit report depends on the company, and those rules are changing.
`[V]` Stix grabs the signpost, plants it in the ground, and reads it up close. Two lines glow: "LATE FEE?" and "CREDIT REPORTED?". He circles each with a marker. `[STIX]` serious, determined `[SFX]` marker squeak x2, ping
**JOHNNY:** Same goes for returns. If you send an item back, find out when the payments stop and when the refund lands. Some plans keep the schedule going until the store finishes processing it, so don't assume it's instant.
**JOHNNY:** So here's the honest move. Read your plan's terms before you tap pay, not after. Find the late fee line. Find the line about credit reporting. Two minutes, and it's the best two minutes of the whole checkout.

## 5:22 SCENE 7B — THE TREADMILL (the trap that never ends)
`[CHAP]` The treadmill
`[V]` A treadmill appears in the mall. Stix RUNS on it at a steady jog, sweat flying. Plan one finishes: a tiny confetti pop and a "PAID" stamp on the first sneaker. Before the confetti lands, a new bag drops onto the belt from above. He hops over it without breaking stride. HUD `PLANS` ticks down, then right back up. `[STIX]` determined jog, then a hopeful smile, then a double-take `[SFX]` belt whir, confetti pop, stamp, bag thud
**JOHNNY:** Here's the part nobody warns you about. Plans don't end. They overlap. The first one is almost paid off, and you feel rich again.
**JOHNNY:** So you start a new one. Just one. And the old one finishes and the new one starts and you stay exactly the same number of plans, forever, like a treadmill that never turns off.
`[V]` The belt speeds up one notch each time a bag drops. Stix keeps pace, then starts to stumble; he grabs the handrails and hangs on. A giant calendar behind him flips faster and faster. `[STIX]` wheezing, then a flat look at the camera `[SFX]` faster whir, calendar flutter, wobble
**JOHNNY:** That's how a hundred-dollar purchase quietly becomes a monthly bill you never agreed to. You're not buying sneakers anymore. You're renting your own paycheck.
`[LINE]` You're not buying. You're *renting.*
`[V]` Stix smacks the big red stop button; the belt grinds down and he steps off, bent over, hands on knees. `[STIX]` out of breath, relieved `[SFX]` brake squeal, exhale

## 5:51 SCENE 8 — THE BOSS FIGHT: THE STACK
`[CHAP]` The boss fight
`[V]` Title card slams in: "FINAL BOSS: THE STACK". Arena. The five Phones climb onto each other into a tall tower with five stick legs and a grin, stomping forward. Stix drops into a fighting stance, reaches behind his back for a weapon, and pulls out a plain pen. He looks at it. `[STIX]` brave, then "that's it?" `[SFX]` boss stomp, drum hit, flat womp
**JOHNNY:** Time for the boss fight. Five plans stacked into one tower, and a hundred twenty-five dollars every two weeks hanging over him. Stix doesn't need a sword. He needs a pen.
`[V]` Move one. Stix SITS at a table and WRITES on a long paper; five lines unroll; at the bottom a circled total glows: "$125". He tapes the list to the fridge. HUD pill `LIST`. `[STIX]` focused writing, then proud tape-slap `[SFX]` pen scratch x5, tape rip
**JOHNNY:** Move one. Write every plan down. The store, the amount, the due date. All five on one page, with one big number at the bottom. That's what makes it visible.
`[V]` Move two. Stix pins a calendar to the wall and marks due dates with a red pen; a green money bar fills beside it, always staying above a thin line. `[STIX]` careful, tongue out `[SFX]` pen squeak, pour
**JOHNNY:** Quick pause, because this is the move people skip. Put the due dates in your phone calendar today, with an alert the day before. A reminder is free. Missing a payment might not be.
**JOHNNY:** Move two. Know your due dates before your paycheck lands, and keep that money sitting in your account on those days. If a plan pulls money automatically, make sure the money is there.
`[V]` Move three. Stix holds one finger up; four of the Phones fold down and disappear behind the table; one is left. `[STIX]` firm head shake, calm `[SFX]` four soft thumps, one chime
**JOHNNY:** Move three. One plan at a time. Pay off the sneakers first. A new plan starts only after the last one is done. One hundred dollars at a time, never five.
`[V]` The Stack wobbles, folds into a single small Phone, which Stix picks up and pockets. He raises both arms in the air and CELEBRATES. `[STIX]` triumphant `[SFX]` tower collapse, victory sting
**JOHNNY:** And if one plan is all you can afford to carry, that's the plan. Not the stack. The tower only wins when you let it stack.
**JOHNNY:** Boring? Yes. Valid? Also yes. The boring move beats the boss.

## 6:56 SCENE 9 — THE 48-HOUR CART RULE
`[CHAP]` The 48-hour cart rule
`[V]` Black Friday storefront, banners and a giant countdown clock flashing. Stix stands at a checkout kiosk, five items floating beside him. He starts to tap, stops, and slowly closes the lid on a small lockbox; he places the phone inside and locks it. `[STIX]` deep breath, jaw set `[SFX]` lock click, countdown beeps muffled
**JOHNNY:** Now the defense, and it works before Black Friday even starts. The forty-eight-hour cart rule.
`[V]` Stix WALKS home, drops onto the couch, does absolutely nothing: sits cross-legged, twiddles his thumbs, stares at the ceiling. The calendar rips two pages. `[STIX]` bored, then serene `[SFX]` clock tick, page rip x2
**JOHNNY:** See something you want? Put it in the cart. Then close the app. Wait forty-eight hours. Two full days.
`[V]` He opens the lockbox. The five items float up. He points at each one: two stay glowing; three fizzle out like deflating balloons. `[STIX]` surprised, then relieved nod `[SFX]` poof x3, two warm dings
**JOHNNY:** Then ask one question. Would I still buy this today, at full price, with money I already have? In Stix's cart, two of the five survive. Yours might be one, or all five. If it's all five, that's a real want, not a Friday panic.
`[V]` The giant countdown clock cracks and goes quiet. Stix gives it a small wave. `[STIX]` smug smile `[SFX]` glass crack, quiet
**JOHNNY:** Now, if it's something you truly need, a winter coat, a charger, a gift you promised, then the rule still helps. It just gives you two days to compare, check the price somewhere else, and decide if one plan is enough.
**JOHNNY:** Sometimes the sale ends, and that's okay. Missing one sale costs less than five payments. That countdown timer is a sales tactic, fr.
`[LINE]` The rush is the *product.*

## 7:45 SCENE 10 — BACK AT THE SNEAKER STORE
`[CHAP]` The one rule + your answer
`[HUD]` `PLANS 5` freezes, then drops to `PLANS 1`, once.
`[V]` Callback to the first place: the sneaker store, same camera angle and the same shoe-squeak sound. Stix WALKS in, picks up one pair, holds up the "ONLY $100" sign. He studies it, then flips it over: the back reads "ONLY IF I'D PAY IT TODAY". He sets it down gently and carries one pair to the counter. `[STIX]` calm, content `[SFX]` shoe squeak, tag swing (same as scene 1), warm chime
**JOHNNY:** So, back where we started. One plan, one pair of sneakers, one hundred dollars. That's fine. That's what pay-in-4 is for.
`[LINE]` Only if you'd pay it *today.*
**JOHNNY:** Five plans at once is the trap. A hundred twenty-five dollars every two weeks, five hundred dollars in all, and no single number to scare you. Now you can see it.
`[V]` Fourth-wall bridge: Stix turns to the camera, points a big play button at the viewer, the Phone (shrunk) waves from his pocket. End card up (end-screen zones clear). `[STIX]` encouraging thumbs-up `[SFX]` ding
**JOHNNY:** Notice who gets to decide. Not the countdown clock. Not the Phone with the tiny teeth. You do, with the money you already have.
**JOHNNY:** So, the question from earlier. How many plans are open on your phone? If it's more than one, add up each payment and see the real number. Drop your count in the comments, and send this to the friend whose cart is already full. Made-up characters and example numbers. This is education, not financial advice.

---
## Check
- **Numbers (all from `scripts/math-sheet-ep07.md` + `scripts/math_sheet_week_11_23.py`):** $100 · $25 · $125 · $500 · 4 payments · 5 plans · days 0/14/28/42 · 6 weeks · 48 hours (a rule, not a statistic) · Black Friday example due dates Nov 27 / Dec 11 / Dec 25 / Jan 8. Not used: $270.83, any late-fee amount, any credit-score figure, any named company.
- **Slang (audit words in narration):** lowkey · no cap · it's giving · valid · fr = 5 (target 4-8). Maxxing flavour: "cooked". Never stacked in one sentence.
- **First 30 s:** a moving picture in frame 1 (Stix sprinting with bags), the number shock at ~0:20 ("$125 every two weeks"), the answer-first "short answer" line, and an open loop ("the one rule", "sneakers"). Our long-forms keep 22-31%; target for the first 30 s is >70% (playbook §5 gate 3).
- **Comment question** moved to ~1:05 by the Head review (11-17, Opus stand-in), no vote; it is answered at the end and is the pinned comment.
- **Open loops (>= 3):** the one rule before Black Friday (pays off in Scene 9) · "$125 every two weeks, where does it go" (Scene 4) · the miss-a-payment risk (Scene 7).
- **Honesty:** "pretend", "made-up characters", "example numbers", "not financial advice" are spoken at the end and appear in the description; late fees/credit reporting are explicitly "varies by company".
- 🔎 Open: (1) late-fee and credit-reporting facts have no sourced number, none used. (2) "Some plans charge no interest if you pay on time" is softened to "some"; still add an official company page link in the pinned comment if Head wants a source. (3) Black Friday 2026 = Fri 27 Nov (computed).
