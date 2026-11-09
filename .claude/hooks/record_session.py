#!/usr/bin/env python3
"""SessionEnd hook: queue this session for the stix-improve retro."""
import json, os, sys, datetime
from pathlib import Path
root = Path(os.environ.get("CLAUDE_PROJECT_DIR") or Path(__file__).resolve().parents[2])
try:
    data = json.load(sys.stdin)
except Exception:
    data = {}
rec = {"session_id": data.get("session_id"), "transcript_path": data.get("transcript_path"),
       "reason": data.get("reason"), "ended": datetime.datetime.now().isoformat(timespec="seconds")}
(root / "brain").mkdir(exist_ok=True)
with open(root / "brain" / "pending-retros.jsonl", "a") as f:
    f.write(json.dumps(rec) + "\n")
