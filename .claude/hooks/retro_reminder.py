#!/usr/bin/env python3
"""SessionStart hook: tell Claude which past sessions still need a retro, and what to load first."""
import json, os
from pathlib import Path
root = Path(os.environ.get("CLAUDE_PROJECT_DIR") or Path(__file__).resolve().parents[2])
pending_f, done_f = root / "brain" / "pending-retros.jsonl", root / "brain" / "reviewed-sessions.txt"
done = set(done_f.read_text().split()) if done_f.exists() else set()
pending = []
if pending_f.exists():
    for line in pending_f.read_text().splitlines():
        try:
            r = json.loads(line)
        except Exception:
            continue
        if r.get("session_id") and r["session_id"] not in done:
            pending.append(r)
sessions = sorted((root / "Sessions").glob("20*.md")) if (root / "Sessions").exists() else []
latest = f" Latest session note: Sessions/{sessions[-1].name}." if sessions else ""
msg = ["Stix Side Quest project (Obsidian vault section). Follow CLAUDE.md: before other work, read brain/style-bible.md "
       "and brain/johnny-profile.md so your writing matches Johnny's preferences and personality." + latest +
       " At the end of the session, write a note in Sessions/ from Sessions/Session Template.md."]
if pending:
    msg.append(f"{len(pending)} past session(s) have not had a retro yet. Run the stix-improve skill in retro mode "
               "(step 0) on: " + ", ".join(r.get("transcript_path") or r["session_id"] for r in pending[-5:]))
print(json.dumps({"hookSpecificOutput": {"hookEventName": "SessionStart", "additionalContext": " ".join(msg)}}))
