# 00 · Start Here: connect Obsidian + Claude

Goal: one folder that's **both** a section of your Obsidian vault **and** the project Claude works in. Claude reads `CLAUDE.md` automatically every session, so you never re-explain the process. Session notes land in `Sessions/` for you to read in Obsidian.

## Option A (recommended): put it in your vault "BruddaJohnJungle"
1. Download `StixSideQuest-backup-2026-11-08.zip` from the chat and unzip it.
2. Move the unzipped `StickToTheBudget` folder into your vault folder and rename it **`Stix Side Quest`**:
   `BruddaJohnJungle/Stix Side Quest/`
3. Open Obsidian. The notes appear under *Stix Side Quest*. Open **[[_Home]]**.
4. Start Claude **inside that folder** so it loads `CLAUDE.md`, the stix-improve skill and the session hooks:
   - **Claude desktop app → Claude Code:** choose the folder `BruddaJohnJungle/Stix Side Quest`.
   - **or a terminal:** `cd` into that folder, then run `claude`.
5. First message to Claude: *"Start of session."* It will read the style bible, your profile and the latest session note on its own.

## Option B: a brand-new vault just for the channel
In Obsidian: **Open folder as vault** → pick the unzipped `Stix Side Quest` folder. Then do step 4 above.

## Needed on the laptop (all free)
- **Python 3** (python.org), used by the audit and session hooks. During install on Windows, tick "Add python.exe to PATH".
- **Node.js LTS** (nodejs.org), used for thumbnails/Remotion. Then in the folder: `npm i playwright` and `npx playwright install chromium`.
- **Git for Windows** (git-scm.com), which Claude Code on Windows uses for its shell, and for GitHub backups.

## How the memory works
| Note | Who writes it | When |
|---|---|---|
| [[style-bible]] | Claude, from your words | whenever you give a preference |
| [[johnny-profile]] | Claude (you can edit) | after every session review |
| `Sessions/<date> <topic>` | Claude | end of every session |
| [[mistakes-log]] | Claude | every review/audit pass |
| Anything you edit in Obsidian | You | Claude treats your edit as the latest truth |

Tip: you can type a note to Claude anywhere, e.g. add a line to [[style-bible]] like `- 2026-11-20 Johnny: more jokes in hooks`. Claude picks it up next session.

## Notes
- Obsidian hides the `.claude/` folder (it starts with a dot). That's where the skill and hooks live. Don't delete it.
- Cloud chats (claude.ai on your phone) can't see your laptop's vault. Use the laptop app for channel work, or back the folder up to a private GitHub repo so cloud sessions can read it too.
- Optional: the **Obsidian Git** community plugin can auto-commit the vault to that private repo for free.
