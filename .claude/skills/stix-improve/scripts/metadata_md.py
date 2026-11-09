#!/usr/bin/env python3
"""Regenerate the copy-paste .md from metadata JSON (the JSON is the source of truth).
Usage: python3 metadata_md.py metadata/november-uploads.json"""
import json, sys
from pathlib import Path
src = Path(sys.argv[1]); d = json.loads(src.read_text(encoding="utf-8"))
md = ["# Upload Metadata (copy & paste ready)", "",
      "Generated from `" + src.name + "`. Edit the JSON, then re-run `metadata_md.py`. Long-form: load all 3 titles into Test & Compare (or use #1). Thumbnails A/B/C go into the thumbnail test.", "", "## Long-form videos", ""]
for x in [x for x in d if x["type"] == "long"]:
    md += [f"### {x['episode']} · {x['date']} · {x['time']}", "**Titles to test:**"]
    md += [f"{i+1}. `{t}` ({len(t)} chars)" for i, t in enumerate(x["titles"])]
    md += ["", "**Description:**", "```", x["description"], "```", f"**Tags:** {', '.join(x['tags'])}", "",
           f"**Pinned comment:** {x['pinned_comment']}", "", f"**Thumbnails:** {', '.join(x['thumbnails'])}", ""]
md += ["## Shorts", ""]
for x in [x for x in d if x["type"] == "short"]:
    kind = f"Preview of {x['related']}" if x.get("related") else "Standalone"
    md += [f"### {x['date']} · {x['time']} · {kind}", f"**Title:** `{x['title']}` ({len(x['title'])} chars)", "```", x["description"], "```", ""]
out = src.with_suffix(".md"); out.write_text("\n".join(md), encoding="utf-8"); print("wrote", out)
