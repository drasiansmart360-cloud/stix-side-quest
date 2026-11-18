---
tags: [stix-side-quest, math-sheet, script]
status: draft
updated: 2026-11-14
---
# EP07 math sheet: Buy Now, Pay Later (Boss Fight, Mon 23 Nov)
Lobe: [[Skills lobe]]
Computed with `py scripts/math_sheet_ep07.py`. One definition everywhere (beat sheet, titles, description, Shorts, thumbnails).

**Definition:** pay-in-4 splits a purchase into 4 equal payments: the first at checkout, then one every 2 weeks (days 0, 14, 28, 42). So a **$100 purchase = 4 x $25**. "Only $100" in title 2 is the purchase price, never the instalment.

| Quantity | Value | How |
|---|---|---|
| Purchase per plan | $100 | example |
| Each payment | $25 | $100 / 4 |
| Plans stacked | 5 | example (five $100 purchases) |
| Leaves your account every due date | **$125** | 5 x $25 |
| Due dates | 4 over 6 weeks | days 0, 14, 28, 42 |
| Total for all 5 plans | **$500** | 5 x $100 = 4 x $125 |
| Average per month if you keep restarting | $270.83 | $125 x 26 / 12. NOT used in the video, titles or Shorts |

**Dropped:** the old "$500 every 2 weeks" and "about $1,083 a month" (500 x 26 / 12). They only work if each payment is $100, i.e. five $400 purchases, which contradicts "Only $100". $500 now means the 6-week total; $125 is the every-2-weeks number. Never say "$500 every two weeks".

**Late fees, credit reporting (all 🔎, no figure in any copy until sourced from an official company page):** fee amounts vary by company; whether a missed payment is reported to credit bureaus varies by company and is changing. Say only "late fees and credit impact vary by company, read your plan's terms". No dollar late-fee number anywhere.

**One-number rule:** $100 (purchase), $25 (payment), $125 (per due date), $500 (6-week total). Nothing else.


Thumbnail numbers: $125 · 2 WEEKS · $500 TOTAL · 1 PLAN · 5 PLANS

## Added 11-17 (week 11-23 scripts; `py scripts/math_sheet_week_11_23.py`)
If five $100 plans all start on **Black Friday (Fri 27 Nov 2026)**, the 4 due dates are **Nov 27, Dec 11, Dec 25, Jan 8**; $125 leaves on each; running total paid $125 / $250 / $375 / $500. The 3rd payment lands on **Christmas Day**. Also: the **48-hour cart rule** (48 = a rule, not a statistic). Sun 29 Nov NPC Mode Short (not BNPL): $15/hr x 20 hrs x 2 weeks = $600; FICA 7.65% (6.2% Social Security + 1.45% Medicare, employee share, IRS Topic 751 verified 11-17) = **$45.90**; after FICA **$554.10**, before federal and state income tax (🔎 withholding unsourced, no figure). Applies to most employees; exceptions exist, so the Short says "most jobs".
