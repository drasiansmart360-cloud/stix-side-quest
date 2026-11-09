#!/usr/bin/env python3
"""Pull Johnny's own messages out of a Claude Code transcript (.jsonl) for the retro.
Usage: python3 session_digest.py <transcript.jsonl> [--out brain/digests/<id>.md]
Prints each user message (skipping tool results, system reminders and pasted skill text), numbered,
plus quick signals: words he emphasizes in CAPS, slang he uses, and approval/rejection phrases."""
import json, re, sys
from pathlib import Path
src = Path(sys.argv[1]); out = Path(sys.argv[sys.argv.index("--out") + 1]) if "--out" in sys.argv else None
msgs = []
for line in src.read_text(errors="ignore").splitlines():
    try:
        ev = json.loads(line)
    except Exception:
        continue
    if ev.get("type") != "user" or ev.get("isMeta") or ev.get("isSidechain"):
        continue
    c = (ev.get("message") or {}).get("content")
    parts = [c] if isinstance(c, str) else [p.get("text", "") for p in (c or []) if isinstance(p, dict) and p.get("type") == "text"]
    for t in parts:
        t = re.sub(r"<system-reminder>.*?</system-reminder>", "", t, flags=re.S).strip()
        if not t or t.startswith(("Base directory for this skill", "# Update Config Skill", "<command-")) or "[Request interrupted" in t and len(t) < 40:
            continue
        msgs.append(t)
msgs = list(dict.fromkeys(msgs))  # transcripts can repeat an event; keep first occurrence
caps = sorted({w for m in msgs for w in re.findall(r"\b[A-Z]{2,}\b", m)} - {"US", "USA", "RPM", "CPM", "YPP", "AI", "UGC", "EP", "CT", "OK"})
slang = sorted({w for m in msgs for w in re.findall(r"\b(larp|broker|lowkey|fr|bro|vibe|no cap|bet|ngl|tbh|bc)\b", m, re.I)})
yes = [m[:120] for m in msgs if re.search(r"\b(i like|keep|good|love|yes|works with me|sounds good|okay)\b", m, re.I)]
no = [m[:120] for m in msgs if re.search(r"\b(robotic|don't|do not|not okay|less|instead|change|not satisfied)\b", m, re.I)]
lines = [f"# Session digest: {src.stem}", f"{len(msgs)} messages from Johnny", "",
         f"**Emphasis (CAPS):** {', '.join(caps) or '-'}", f"**Slang he used:** {', '.join(slang) or '-'}", "",
         "## Approval signals"] + [f"- {y}" for y in yes] + ["", "## Change/rejection signals"] + [f"- {n}" for n in no] + ["", "## All messages"]
lines += [f"### {i+1}\n{m}\n" for i, m in enumerate(msgs)]
text = "\n".join(lines)
if out:
    out.parent.mkdir(parents=True, exist_ok=True); out.write_text(text); print("wrote", out, f"({len(msgs)} messages)")
else:
    print(text)
