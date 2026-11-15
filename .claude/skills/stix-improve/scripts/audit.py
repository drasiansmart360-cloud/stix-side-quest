#!/usr/bin/env python3
"""Stix Side Quest audit: catches the mistakes we've actually made before.

Usage: python3 audit.py [PROJECT_DIR]   (default: the project two levels above .claude/)
Writes brain/audit-report.md and prints a summary. Exit code 1 if any FAIL.
Each check maps to a row in brain/mistakes-log.md. When a mistake repeats, add a check here.
"""
import json, re, sys
sys.stdout.reconfigure(encoding="utf-8")  # Windows console is cp1252
from pathlib import Path

ROOT = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(__file__).resolve().parents[4]
MIN_WORDS, GOOD_WORDS = 1150, 1250          # ~140 wpm + visual beats ≈ 8–9+ min  (mistake #4)
TITLE_MAX = 60                               # phone truncation
SLANG = ["bro", "lowkey", "highkey", "no cap", "fr", "bet", "say less", "valid", "main character",
         "larp", "bands", "gg", "deadass", "it's giving", "ate", "rizz", "bussin", "slay", "vibe"]
SLANG_RANGE = (4, 8)                         # style bible: a little slang, comforting and real
STALE = {r"\bET\b": "Eastern time (we use Central)", "ElevenLabs": "paid voice tool ($0 budget)",
         r"Higgsfield `create_voice`": "paid voice tool", "Stick to the Budget": "old channel name",
         "@StickToTheBudget": "old handle"}
STALE_SKIP = {"01-channel-identity_v1_budget.md", "mistakes-log.md", "style-bible.md", "audit-report.md",
              "04-decisions-round1.md", "ep01-broke-on-60k_v1.md", "day01-shorts_v1.md", "SKILL.md"}

rows = []  # (level, area, item, detail)
def add(level, area, item, detail): rows.append((level, area, item, detail))

# ---------- scripts ----------
scripts = {}
for p in sorted((ROOT / "scripts").glob("ep*.md")):
    if "_v" in p.stem: continue
    ep = p.name[:4].upper()
    text = p.read_text(encoding="utf-8")
    scripts[ep] = text
    spoken = [re.sub(r"\*", "", m) for m in re.findall(r"^\*\*(?:JOHNNY|STIX):\*\*\s*(.+)$", text, re.M)]
    words = sum(len(s.split()) for s in spoken)
    lvl = "FAIL" if words < MIN_WORDS else "WARN" if words < GOOD_WORDS else "OK"
    add(lvl, "script", ep, f"{words} spoken words (~{words/140:.1f} min + visual beats); need ≥{MIN_WORDS}")
    asks = len(re.findall(r"^\*\*\[ASK JOHNNY\]\*\*", text, re.M))
    if asks: add("TODO", "script", ep, f"{asks} open [ASK JOHNNY] line(s)")
    # Stix is silent since 11-10: count his face beats (`[STIX]`) as well as old spoken lines
    stix = len(re.findall(r"^\*\*STIX:", text, re.M)) + text.count("`[STIX]`")
    if stix < 6: add("WARN", "script", ep, f"only {stix} Stix beats (aim 8+ to fill dead space)")
    low = " ".join(spoken).lower()
    n_slang = sum(len(re.findall(r"\b" + re.escape(s) + r"\b", low)) for s in SLANG)
    if not SLANG_RANGE[0] <= n_slang <= SLANG_RANGE[1]:
        add("WARN", "script", ep, f"{n_slang} slang moments (target {SLANG_RANGE[0]}–{SLANG_RANGE[1]})")
    if "not financial advice" not in low and "education, not" not in low:
        add("FAIL", "script", ep, "spoken disclaimer missing")
    hook = " ".join(spoken[:3])
    if not re.search(r"\d|dollar|hundred|thousand|years?", hook, re.I):
        add("WARN", "script", ep, "hook (first 3 lines) has no number or shock")
    opens = text.count("🔎")
    if opens: add("TODO", "script", ep, f"{opens} 🔎 research item(s) to verify before publish")

# ---------- metadata ----------
meta_path = ROOT / "metadata" / "november-uploads.json"
meta = json.loads(meta_path.read_text(encoding="utf-8")) if meta_path.exists() else []
for m in meta:
    titles = m.get("titles") or [m.get("title")]
    key = m.get("episode") or f"Short {m['date']} {m['time']}"
    for t in titles:
        if len(t) > TITLE_MAX: add("WARN", "title", key, f"{len(t)} chars: {t}")
        if re.search(r"\bI (did|tried|made|earned|quit)\b", t): add("FAIL", "title", key, f"claims we did it: {t}")
    if m.get("type") == "long":
        if len(titles) != 3: add("FAIL", "title", key, f"{len(titles)} titles (need 3 for Test & Compare)")
        src = scripts.get(key)
        if src:
            for t in titles:      # every number in a title must appear in the script (honesty)
                for num in re.findall(r"\$?\d[\d,.]*K?", t):
                    core = num.replace("$", "").replace(",", "").rstrip(".").lower()
                    if core.endswith("k"): core = core[:-1]
                    if core and core not in src.replace(",", "").lower():
                        add("FAIL", "title", key, f"'{num}' in title not found in script: {t}")
            m2 = re.search(r"\*\*Titles to test:\*\*(.+)", src)
            if m2 and not all(t.split("?")[0][:20].lower() in m2.group(1).lower() for t in titles[:1]):
                add("WARN", "title", key, "script's title list differs from metadata (metadata wins; update script header)")
        desc = m.get("description", "")
        if "not financial" not in desc: add("FAIL", "description", key, "disclaimer missing")
        if "(added when the script is final)" in desc and key in scripts:
            add("TODO", "description", key, "script exists: add real chapter timestamps")

# ---------- thumbnails ----------
try:
    from PIL import Image
except ImportError:
    Image = None
for d in sorted((ROOT / "thumbnails").glob("ep*")):
    pngs = [p for p in d.glob("*.png") if "_v1" not in p.name and ("thumb-A" in p.name or "thumb-B" in p.name or "thumb-C" in p.name)]
    letters = {re.search(r"thumb-([ABC])", p.name).group(1) for p in pngs}
    if letters != {"A", "B", "C"}: add("FAIL", "thumbnail", d.name.upper(), f"have {sorted(letters)}, need A/B/C")
    if Image:
        for p in pngs:
            if Image.open(p).size != (1280, 720): add("FAIL", "thumbnail", d.name.upper(), f"{p.name} is not 1280×720")

# ---------- stale docs (mistake #11) ----------
for p in list(ROOT.glob("*.md")) + list((ROOT / "scripts").glob("*.md")) + list((ROOT / "shorts").glob("*.md")):
    if p.name in STALE_SKIP: continue
    t = p.read_text(encoding="utf-8")
    for pat, why in STALE.items():
        if re.search(pat, t): add("WARN", "stale doc", p.name, f"mentions '{pat.strip(chr(92)+'b')}': {why}")

# ---------- session retros (learn from every session) ----------
pend, done = ROOT / "brain" / "pending-retros.jsonl", ROOT / "brain" / "reviewed-sessions.txt"
reviewed = set(done.read_text(encoding="utf-8").split()) if done.exists() else set()
if pend.exists():
    for line in pend.read_text(encoding="utf-8").splitlines():
        try: sid = json.loads(line).get("session_id")
        except Exception: continue
        if sid and sid not in reviewed: add("TODO", "retro", sid[:8], "session not reviewed yet: run step 0")

# ---------- report ----------
order = {"FAIL": 0, "WARN": 1, "TODO": 2, "OK": 3}
rows.sort(key=lambda r: (order[r[0]], r[1], r[2]))
counts = {k: sum(1 for r in rows if r[0] == k) for k in order}
out = ["# Audit report", "", f"FAIL {counts['FAIL']} · WARN {counts['WARN']} · TODO {counts['TODO']} · OK {counts['OK']}", "",
       "| Level | Area | Item | Detail |", "|---|---|---|---|"] + [f"| {a} | {b} | {c} | {d} |" for a, b, c, d in rows]
(ROOT / "brain" / "audit-report.md").write_text("\n".join(out) + "\n", encoding="utf-8")
print("\n".join(out))
sys.exit(1 if counts["FAIL"] else 0)
