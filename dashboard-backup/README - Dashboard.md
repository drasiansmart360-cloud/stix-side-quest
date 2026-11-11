# Stix Side Quest HQ: dashboard backup & how to use it in a new chat

**Live dashboard (stays on your claude.ai account, works from ANY chat):**
https://claude.ai/artifact/MeRGUhckUhgRyY57hgFaod

## Option 1: keep using the same dashboard (recommended)
In any new chat (phone, web, or laptop), paste this:

> This is my Stix Side Quest HQ dashboard: https://claude.ai/artifact/MeRGUhckUhgRyY57hgFaod
> Read it first (page + its database: collections agents, tasks, log, metrics/current), then keep it updated as we work. Don't create a new dashboard. Update this one at the same link.

Claude reads the current version and keeps editing it at the same link. Nothing is lost.
Also find it any time at claude.ai → Artifacts (gallery).

## Option 2: rebuild it from scratch (only if the original is ever deleted)
This folder holds everything:
- `dashboard.html`: the page itself (design + code; images built in)
- `agents/`, `tasks/`, `log/`, `metrics/`: every row of its database as JSON (backup taken 2026-11-11)

Paste this in a new chat and attach the zip:

> Recreate my Stix Side Quest HQ dashboard as a new artifact. Publish `dashboard-backup/dashboard.html` with the db and user capabilities, then load every JSON file in agents/, tasks/, log/ and metrics/ into its database (same collection names, doc id = file name). Each JSON's "data" field is the document. Then give me the new link and update CLAUDE.md with it.
