---
name: stix-improve
description: Self-improving review loop for the Stix Side Quest (@StixSideQuest) YouTube channel. Reviews every past chat session with Johnny to learn his preferences and personality, re-reads his preferences and feedback, audits every upcoming script, Short, title, description and thumbnail, researches what's trending right now, rewrites what's weak, analyzes Claude's own mistakes, turns them into rules and automatic checks, and updates the team dashboard. Use it whenever Johnny says "run the loop", "improve", "review everything", "update the scripts/titles", "what did you get wrong", gives new feedback or preferences, at the start of every working session on the channel (especially when the session-start reminder says past sessions need a retro), at the end of a session, every Sunday before the weekly script approval, and after each weekly performance recap, even if he doesn't name the skill.
---

# stix-improve — the self-improving loop

Each pass makes the channel better, and makes the *next* pass better. It does that by turning every mistake and every piece of Johnny's feedback into a written rule, and repeat mistakes into automatic checks. Everything lives in the project folder: the one with `CLAUDE.md`, normally `BruddaJohnJungle/Stix Side Quest/` inside Johnny's Obsidian vault. Every `.md` is an Obsidian note Johnny may have edited; his edits are the latest truth.

## Memory (read these first, every run)
| File | What it is |
|---|---|
| `brain/style-bible.md` | Everything Johnny wants, in his words. **Source of truth.** |
| `brain/johnny-profile.md` | How Johnny talks, what he values, how he decides. Write narration and Stix lines in this voice. |
| `brain/pending-retros.jsonl` / `brain/reviewed-sessions.txt` | Sessions queued by the end-of-session hook / sessions already reviewed |
| `brain/mistakes-log.md` | Past mistakes → rules → how each is enforced |
| `brain/changelog.md` | What each loop pass changed (append-only) |
| `Sessions/*.md` | One Obsidian note per working session (template: `Sessions/Session Template.md`) |
| `05-november-plan.md` (or the current month's plan) | Calendar, beat sheets |
| `metadata/*.json` | The only source of titles/descriptions |
| Dashboard DB (`ArtifactData` on https://claude.ai/artifact/MeRGUhckUhgRyY57hgFaod) | Team status, board, trial-and-error log. Johnny can edit it, so read his changes. |

Why: a fresh session doesn't remember earlier chats. These files are the memory, so if a preference isn't written down, it's lost.

## The loop (one pass)

### 0. Session retro (learn from every conversation)
The project's hooks (`.claude/settings.json`) queue each finished session in `brain/pending-retros.jsonl`, and the next session starts with a reminder. For each queued session not in `reviewed-sessions.txt` (and for the current session when Johnny says he's wrapping up):
1. `python3 .claude/skills/stix-improve/scripts/session_digest.py <transcript_path> --out brain/digests/<date>-<id>.md`. This pulls out only Johnny's own messages, plus signals: CAPS emphasis, slang, approvals, pushback.
2. Read the digest. Sort what you find:
   - **Preferences/decisions** go into `style-bible.md` (his words, dated).
   - **Personality/voice** goes into `johnny-profile.md`: how he phrases things, his humor, what he praised or pushed back on, how he decides. Move items out of "Open questions" as they get answered. Record evidence (a quote) for each claim; a single remark is a hint, a repeat is a pattern.
   - **Your mistakes** in that session (things he corrected, things you got wrong, things he had to repeat) go into `mistakes-log.md` with a rule.
3. If that session has no note in `Sessions/`, write one from the template (what we did, decisions in his words, files changed, open questions, next steps) with `[[wikilinks]]` to touched notes.
4. Append the session id to `reviewed-sessions.txt` so it's never reviewed twice.
Why: Johnny wants the channel to sound like him, and he shouldn't have to repeat himself. Every session should leave the profile a little sharper.
If a transcript path no longer exists (cloud sessions get wiped), say so in the changelog and learn from the conversation summary instead.

### 0b. Underperformers (Johnny 11-19, permanent)
For any video that hit a trigger in `brain/video-playbook.md` section 6, run the Underperformer protocol: diagnose (order, packaging, description/tags, hook, topic), fix what can be fixed live, and log the lesson in verdict-log, mistakes-log and the playbook before finishing.

### 1. Take in new feedback
Read anything Johnny said since the last pass (this conversation, dashboard log rows he added, comments on the dashboard). For each new preference: add it to `style-bible.md` in his words with the date. If it contradicts an old rule, mark the old one "superseded". His wording always beats yours.

### 2. Run the audit
```bash
python3 .claude/skills/stix-improve/scripts/audit.py .
```
It writes `brain/audit-report.md`. Fix every **FAIL** this pass. Fix WARNs on anything airing in the next 7 days. Keep TODOs on the list for Johnny or for research. The checks cover length (≥1,150 spoken words), Stix line count, slang range, hook, disclaimer, honest titles (every number in a title must appear in the script), 3 titles/3 thumbnails per episode, stale wording across docs, and open 🔎 research items.

### 3. Check what's trending (keep it focused)
Run 3–5 standard web searches in one go, for example:
- trending side hustles / money topics for Gen Z this week
- YouTube title or thumbnail patterns working right now in finance/explainer
- upcoming dates in the next 14 days (paydays, holidays, tax deadlines, sales events)
- any YouTube monetization or policy changes this month

After launch, pull channel analytics first (CTR, average view duration, retention dips, Test & Compare winners, top comments). Real data beats blog advice.
Turn findings into concrete edits (a sharper hook, a timelier angle, a better title) rather than a list of trends. Note sources in the changelog.

### 4. Rewrite (only the next 7–14 days of content)
- Leave published videos and lines Johnny wrote or approved alone (quoted in the style bible). Churning approved work wastes his review time.
- Scripts: write in Johnny's voice from `johnny-profile.md` (his rhythm, his slang register, his warmth). Tighten hooks, add Stix lines where there's dead space, keep slang in the 4–8 range, keep the story in second person or a named character. Mark key lines **[ASK JOHNNY]**.
- Edits: when you edit with find-and-replace, check that the target text exists first. A silent no-op looks like a fix but isn't (mistake #15).
- Math: any number you change, including proportions shown in visuals, gets recomputed with code, and the script's math sheet updated. Official rates (IRS, YPP thresholds, APRs cited as "normal") get looked up for the current year with a source.
- Titles/descriptions: edit `metadata/*.json` first, then regenerate the copy-paste file with `python3 .claude/skills/stix-improve/scripts/metadata_md.py metadata/<month>-uploads.json`. Titles ≤60 chars, curiosity gap, honest, paired with the thumbnail without repeating its words.
- Thumbnails: edit the render script (`thumbnails/render_*.js`), re-render, view the contact sheet at small size, and fix anything unreadable. Keep `_v1` backups when replacing an approved design.

### 5. Look at your own work and log mistakes
Re-run the audit. Then honestly compare this pass's output against the style bible. Ask: Did anything I said earlier turn out wrong? Is any count, date or number typed from memory instead of computed? Does any doc still say an old decision?
For each mistake found (this pass or reported by Johnny), add a row to `mistakes-log.md`: what happened, root cause, rule, and how it's enforced.
**Promotion rule:** if a mistake of the same kind is already in the log, write a new check into `scripts/audit.py` so it can't slip through again, and say so in the log. That's what makes the loop self-improving rather than just repeating itself.

### 6. Update the dashboard and changelog
- `ArtifactData` batch: update agent statuses/`current` text, move board cards, add one log row per meaningful change (date, change, why, result). Pin writes with `if_version` from a fresh read.
- Append to `brain/changelog.md`: date, what changed, why, sources.

### 7. Report to Johnny (short)
Lead with what changed and what needs him. Use this shape:
```
Loop pass <date>
Fixed: <n> issues (top 3 in one line each)
Updated: <scripts/titles/thumbnails touched>
Trending angle used: <one line + source>
New rules learned: <mistake → rule>
Needs you: <[ASK JOHNNY] lines, approvals, decisions>
```
Send changed files with SendUserFile when he'd want to see them (contact sheets, scripts up for approval).

## Guardrails
- Never publish, schedule or delete anything on YouTube without Johnny's go-ahead (until he hands that over in the style bible).
- $0 budget: no paid tools or subscriptions.
- Never claim we did a hustle we didn't; label example numbers as examples.
- Don't copy other creators' scripts, footage, characters or thumbnails. Study patterns, make our own.
- Keep backups (`_v1`, `_v2`) when replacing approved work.

## Running it on a schedule
- On demand: Johnny says "run the loop".
- Weekly: after launch, a Sunday scheduled task runs this skill before the weekly approval (set it up only when Johnny asks, with the YouTube connector linked).
- Within one session: `/loop` can repeat it, but one pass per day is plenty. More passes churn the content without adding new information.

## Competitor study loop (added 2026-11-10, Johnny: "keep studying to have a self-improvement loop for long-form videos and short-form")
Run once before each new long-form and once a week for Shorts. Keep it cheap (about 40–60 vidIQ credits):
1. `vidiq_outliers` (thisMonth, maxSubscribers 300K) for our niche words ("money what if", "side hustle", "stickman finance") + one news check ("why ___ just ___" money stories from the last 72 h).
2. Pick the **1** best breakout. `vidiq_video_transcript` (5) always; `vidiq_video_watch` (25) only if the visuals are new to us.
3. Write 3 rules max into `Resources/<Channel> study.md` (same layout as [[Paper Billions study]]): why it got clicked, why people stayed, what we take.
4. Apply **one** rule to the next video as a test, and log it in `brain/changelog.md` as "TEST: <rule> on EP0X".
5. 48 h after that video goes live, compare CTR / average view duration / retention at 0:30 with our last video. Keep the rule (style bible) or drop it (changelog). Log mistakes in the mistakes log as usual.
Studied so far: [[Ink Explainer study]] (11-08), [[Paper Billions study]] (11-10).
