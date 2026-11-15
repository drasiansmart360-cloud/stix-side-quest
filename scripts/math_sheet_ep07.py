"""EP07 (BNPL) math sheet. Run: py scripts/math_sheet_ep07.py
Definition (one, everywhere): pay-in-4 = a purchase split into 4 equal payments,
the first at checkout, then one every 2 weeks (days 0, 14, 28, 42)."""
price = 100
n_pay = 4
pay = price / n_pay                      # each instalment
plans = 5
per_date = plans * pay                   # leaves the account on each due date
total = plans * price                    # all 5 plans, all 4 dates
days = [14 * i for i in range(n_pay)]
monthly_avg = per_date * 26 / 12         # only if you keep restarting; NOT used in copy
print("purchase per plan      $%d" % price)
print("instalment             $%d (4 x $%d = $%d)" % (pay, pay, pay * n_pay))
print("plans stacked          %d" % plans)
print("per due date           $%d (5 x $%d)" % (per_date, pay))
print("due dates (days)       %s  -> %d payments over %d weeks" % (days, n_pay, days[-1] // 7))
print("total over 6 weeks     $%d (5 x $%d = 4 x $%d)" % (total, price, per_date))
print("avg per month (restart)$%.2f -> not used in copy" % monthly_avg)
print("old beat sheet: 5 x $100 per 2 weeks = $%d; x26/12 = $%.2f (dropped: needs $100 instalments, i.e. $400 purchases)" % (500, 500 * 26 / 12))
print("if each instalment were $100: purchase $%d, 5 plans = $%d per date, $%d total" % (400, 500, 2000))
