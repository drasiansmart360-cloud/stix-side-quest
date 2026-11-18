---
tags: [stix-side-quest, shorts]
status: active
updated: 2026-11-14
---
# Shorts lane: Stix's Rent Run

> **11-17 (Johnny): no more comment votes.** "either you do it yourself, or we remove that" → Claude picks every branch. Parts 4 and 5 ship as the `-novote` files. From Part 6 on: no choice cards, no vote SFX, end on a comment question; each part stands alone (playbook rule S2).
Lobe: [[Projects lobe]]
From [[Reels study 11-11]] reel 3 ("SAVE THE GYM", comment votes decide Part 2). Each Part = 35-55 s, vertical, ends on a money choice. Viewers vote in the comments; the next Part shows what the real math says about the winning choice. It feeds EP02 ("What If You Had to Pay Rent With Only DoorDash?").
Format: HUD top-left `DAY xx` + "rent bar" · hook type (anticipation / wrong place / danger) in the first 1.5 s, before any narration · 2-3 word captions, white with a black stroke · choice card at the end with two square buttons.
Slot: 12:00 pm CT, Related video = EP02. Every number comes from the EP02 math sheet (`scripts/ep02-sidequest-doordash.md`, "Math sheet", lines ~191-197), never invented.

## Calendar (rebuilt 2026-11-14)
Parts 1 and 2 were the two EP02 Shorts on Sat 14 Nov. Sun 15 Nov is skipped (no Short that day). Then:
| Part | Date | Title | Day beat | Numbers (EP02 sheet) | Vote |
|---|---|---|---|---|---|
| 3 | Wed 18 Nov | Day 12: The Tax Envelope Stix Forgot | Day 12 envelope | self-employment tax about $165 for the month, about $5.50 a day. **Must say: self-employment tax only, not income tax.** | Save a slice of every payout, or pay it all in April? |
| 4 | Fri 20 Nov | Day 13: The App Says You Won. Did You? | Day 13 | 13 x $77 = about $1,001 on the app vs about $435 kept after car and tax | Keep dashing or quit? |
| 5 | Sun 22 Nov | $1 Less an Hour Costs You Rent | crack #3 | at $21/hr you keep about $913 and miss rent by about $87 | Would you still dash for $21? |
| 6 | Wed 25 Nov | Day 30: Rent Paid at $9.55 an Hour | Day 30 payoff (P7 merged in) | about $1,003 kept vs $1,000 rent = about $3 over; 105 hours; $1,003.07 / 105 = about $9.55 an hour | Worth it? Would you quit at this number? |
| 8 | Fri 27 Nov | Black Friday: Rent Is Due Again | Month 2 | 🔎 needs a new Rent Run math sheet first | Buy the sale item or dash? |
| 9 | Sun 29 Nov | Month 2: Which Car Rule Does Stix Use? | Month 2 | 🔎 needs a new Rent Run math sheet first (bike vs car per order from the 72.5c/mile rate) | Bike for short orders, or the car for everything? |
There is no Part 7: its $9.55 an hour is merged into Part 6. Removed from the plan: "save 25% of each payout" (25% is not on the EP02 sheet; Part 3 says "save a slice" instead).

## EP02 math sheet (computed with `py`, 2026-11-11; one number per quantity)
- 3.5 x 30 = 105 hrs · 105 x $22 = $2,310 · 105 x 15 = 1,575 mi
- 1,575 x 0.725 = $1,141.88 ("about $1,142") · 2,310 - 1,141.88 = $1,168.12 ("$1,168")
- SE tax = 1,168.12 x 0.9235 x 0.153 = $165.05 ("about $165"): self-employment tax only, NOT income tax · 1,168.12 - 165.05 = $1,003.07 ("about $1,003")
- 1,003.07 / 105 = $9.55/hr · 1,003.07 - 1,000 = $3.07 ("about $3 over")
- Kept per day = 1,003.07 / 30 = $33.44
- Day 13 beat: 3.5 x 22 = $77.00/day · 13 x 77 = $1,001 ("about $1,001") · 52.5 mi/day x 0.725 = $38.06/day · SE tax/day = $5.50 ("about five fifty") · 13 x 33.44 = about $435 kept
- Crack #3: at $21/hr, 2,205 - 1,141.88 = 1,063.13 profit - SE 150.22 = $912.91 kept ("about $913") · rent missed by $87.09 ("$87")
- SE tax applies when net SE earnings are $400+ (IRS Topic 554)
- Sources: [IRS 2026 mileage rate](https://www.irs.gov/newsroom/irs-sets-2026-business-standard-mileage-rate-at-725-cents-per-mile-up-25-cents) · [IRS Topic 554](https://www.irs.gov/taxtopics/tc554)

## Part 3 script sketch (Wed 18 Nov)
`[V]` **Anticipation hook (0-1.5 s):** a thick envelope slides under Stix's door, stamped TAX. Stix's wallet is thin.
**JOHNNY:** The app pays you gross. The tax bill shows up later.
`[V]` The envelope opens: a small stack of coins falls out, labelled "SELF-EMPLOYMENT TAX ONLY".
**JOHNNY:** This is self-employment tax only, not income tax. About a hundred sixty-five dollars for the month. About five fifty a day.
`[STIX]` slow head turn to camera · `[SFX]` record scratch
**JOHNNY:** Save a slice of every payout, or pay it all in April?
`[V]` Choice card: SAVE A SLICE 🟩 / PAY IN APRIL 🟥 · `[SFX]` vote ding
**JOHNNY:** Comment your pick. Part 4 shows what the math says.
Math: all from the EP02 sheet above. Stix never speaks.

## Parts 4-6, 8, 9
One sketch each when it is that week's turn, from the table above. Part 6 ends the Day 30 payoff and points at the full EP02. Parts 8 and 9 stay 🔎 until a Rent Run math sheet exists.

## Description
See `metadata/november-uploads.json` (EP02 for the long-form; each Part has its own entry).
