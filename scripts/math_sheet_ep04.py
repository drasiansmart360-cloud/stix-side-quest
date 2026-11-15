"""EP04 (thrift flipping) math sheet. Run: py scripts/math_sheet_ep04.py
Fee (example, platform unnamed, verified 2026-11-14): 13.6% of the sale + $0.40 per order over $10."""
from decimal import Decimal as D, ROUND_HALF_UP
def r(x): return x.quantize(D("0.01"), ROUND_HALF_UP)
FEE_PCT, FEE_FIX = D("0.136"), D("0.40")
bought, price_each = 20, D(8)
spent = bought * price_each
sold, avg = 14, D(28)
revenue = sold * avg
fee_pct_part = r(revenue * FEE_PCT)
fee_fix_part = sold * FEE_FIX
fees = fee_pct_part + fee_fix_part
profit = revenue - spent - fees
hours = D(20)
rate = profit / hours
unsold = bought - sold
stuck = unsold * price_each
claim_sale, claim_margin = D(40), D(40) - price_each
print("items bought        ", bought, "at $%s" % price_each)
print("spent               $%s" % spent)
print("sold                ", sold, "at avg $%s" % avg)
print("revenue             $%s" % revenue)
print("fee %% part          $%s (13.6%% of revenue, rounded)" % fee_pct_part)
print("fee per-order part  $%s (%d x $0.40)" % (fee_fix_part, sold))
print("fees total          $%s (%.2f%% of revenue)" % (fees, fees / revenue * 100))
print("profit              $%s" % r(profit))
print("hours               ", hours)
print("rate                $%s/hr (raw %s)" % (r(rate), rate))
print("unsold              ", unsold, "-> stuck $%s (inside the $%s spent)" % (stuck, spent))
print("TikTok claim        sell $%s - buy $%s = $%s" % (claim_sale, price_each, claim_margin))
print("check: spent + profit + fees =", spent + r(profit) + fees, "== revenue", revenue)
# what-if replay (labelled WHAT IF, never in a title/thumb/Short)
w_sold, w_hours = 17, D(12)
w_rev = w_sold * avg
w_fee_pct = r(w_rev * FEE_PCT); w_fee_fix = w_sold * FEE_FIX
w_fees = w_fee_pct + w_fee_fix
w_profit = w_rev - spent - w_fees
print("WHAT IF sold", w_sold, "revenue $%s fees $%s (%s + %s) profit $%s hours %s -> $%s/hr (raw %s)" % (
    w_rev, w_fees, w_fee_pct, w_fee_fix, r(w_profit), w_hours, r(w_profit / w_hours), w_profit / w_hours))
print("what-if unsold      ", bought - w_sold, "stuck $%s" % ((bought - w_sold) * price_each))
print("fee share of revenue: base %.4f (1/7 = %.4f) " % (fees / revenue, 1 / 7))
print("hour share: 20 h over 4 Saturdays = %s h each" % (hours / 4))
