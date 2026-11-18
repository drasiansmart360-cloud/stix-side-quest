"""Extra numbers for EP07 scenes + the Sun 29 Nov Short. Run: py scripts/math_sheet_week_11_23.py"""
from datetime import date, timedelta
# EP07 additions (same definition as math_sheet_ep07.py)
bf = date(2026, 11, 27)  # Black Friday 2026 = day after Thanksgiving (4th Thu Nov = 26)
print("Black Friday weekday:", bf.strftime("%A"))
dues = [bf + timedelta(days=14 * i) for i in range(4)]
print("due dates if you check out Black Friday:", [d.strftime("%a %b %d") for d in dues])
print("cart rule hours: 48 (a rule, not a statistic)")
# one plan vs five
print("one plan: 25 per due date; five plans:", 5 * 25, "; 5 x 100 =", 5 * 100)
# Sun 29 Short: first paycheck, FICA (IRS Topic 751: 6.2% SS + 1.45% Medicare = 7.65%)
rate = 0.062 + 0.0145
gross = 15 * 20 * 2
fica = round(gross * rate, 2)
print("gross $%.2f  rate %.4f  FICA $%.2f  after FICA $%.2f" % (gross, rate, fica, gross - fica))
print("SS part $%.2f, Medicare part $%.2f" % (gross * .062, gross * .0145))
# running total paid if five $100 plans start Black Friday (HUD counter, Thu 26 Short)
run = [125 * (i + 1) for i in range(4)]
print("running total paid at each due date:", run, "(last =", run[-1], "= 5 x $100)")
print("Dec 25 is day", (dues[2] - dues[0]).days, "of the plan")
