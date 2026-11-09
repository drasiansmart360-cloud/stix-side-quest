# 07 · Laptop setup: do this now (in order)

Check each box in Obsidian as you go. Total: about 45 minutes.

## Part 1 · Move everything into Obsidian (10 min)
- [ ] Download `StixSideQuest-vault-2026-11-09.zip` from the chat
- [ ] Right-click → **Extract All**. You get a folder named `Stix Side Quest`
- [ ] Move that folder **into** your vault folder `BruddaJohnJungle` (the folder Obsidian opens). Not sure where it is? In Obsidian: Settings → About → "Open vault folder", or right-click any note → "Show in system explorer"
- [ ] In Obsidian, open **Stix Side Quest/_Home**. You should see links to everything
- [ ] Windows may hide the `.claude` folder (it starts with a dot). That's normal: it holds the skill + hooks. Don't delete it

## Part 2 · Free tools (15 min)
- [ ] **Python 3**: python.org → Downloads → install, ✅ tick "Add python.exe to PATH"
- [ ] **Git for Windows**: git-scm.com → install with default options
- [ ] **Node.js LTS**: nodejs.org → install
- [ ] **Claude desktop app** (if not installed): claude.ai/download → sign in with your Claude account

## Part 3 · Open Claude in the vault (5 min)
- [ ] Claude desktop app → **Claude Code** → choose folder `BruddaJohnJungle/Stix Side Quest`
- [ ] Type: **"Start of session."** Claude reads `CLAUDE.md`, your style rules, your profile and the last session note by itself
- [ ] Ask it to run: `npm i playwright` then `npx playwright install chromium` (needed to render thumbnails)

## Part 4 · Permanent backup: GitHub + Obsidian Git (15 min)
- [ ] github.com → sign up (free) → **New repository** → name `stix-side-quest` → **Private** → Create
- [ ] Ask Claude (in the laptop session): *"Connect this vault folder to my private GitHub repo stix-side-quest and push everything."* It will walk you through signing in
- [ ] Obsidian → Settings → Community plugins → Turn on → Browse → **Obsidian Git** → Install → Enable
- [ ] Obsidian Git settings → "Auto commit-and-sync interval" → **10** minutes

## Part 5 · Finish the YouTube channel (10 min)
- [ ] Reply **A** (rename to Stix Side Quest / @StixSideQuest) or **B** (keep StixSideQuestHQ)
- [ ] Banner: Studio → Customization → Branding → Banner → `branding/banner.png`
- [ ] Advanced features: Studio → Settings → Channel → Feature eligibility → verify with ID or video
- [ ] 2-Step Verification on the Gmail (myaccount.google.com → Security)
- [ ] Contact email: Customization → Basic info
- [ ] Upload defaults: see [[06-youtube-launch-checklist]] section 5

## Part 6 · Voice (next session)
- [ ] Record 1–3 minutes of clear reading on the Tonor mic (any script page) → save as `voice/johnny-sample.wav`
- [ ] Ask Claude: *"Set up Chatterbox with my voice sample and make a test line."*

When Parts 1–4 are done, publishing is unlocked. 🎮
