# Changelog (stix-improve passes)

## Pass 1 — 2026-11-08
- **Built the loop:** style bible, mistakes log, `audit.py`, `metadata_md.py`, skill instructions.
- **Audit found 2 FAILs:** EP02 (920 words) and EP03 (839 words) were under 8 minutes. Added real content: EP02 "The hours nobody pays you for", "Who this quest is for"; EP03 "Two players, same boss", "The one-time critical hit" ($800 refund → 47 months, saves $1,484), "The boss also hits your credit score". EP01 +80 words (subscription purge). All now 1,227–1,253 words.
- **Math fix:** EP03 Jay balance after 5 yrs = $3,427 (55%), not "two-thirds".
- **Slang:** EP02/EP03 brought into the 4–8 range ("goes crazy", "fr", "lowkey", "no cap").
- **Research closed:** IRS Topic 554 (SE tax 15.3% on 92.35%), CFPB minimum-payment warning page.
- **Metadata:** EP02/EP03 chapters updated in JSON; `.md` regenerated from JSON; EP02 script header now points to metadata.
- **Trends:** short-form video editing, AI-assisted gigs, reselling and pet sitting are the most-cited Gen Z side hustles → December topic queue added. Title research agrees with our "specific dollar amount + concrete curiosity" rule.
- Sources: moneylion.com/trending/money/chatgpt-predicts-top-side-hustles-for-gen-z-in-2026 · hostinger.com/tutorials/side-hustle-statistics/ · acorns.com/money-basics/side-gigs/taxes-for-side-gigs · fluxnote.io/guides/how-to-write-viral-youtube-titles-2026 · irs.gov/taxtopics/tc554 · consumerfinance.gov (minimum payment warning)

## Pass 2 — 2026-11-08 (session-retro upgrade)
- Added an automatic after-every-session loop: SessionEnd hook queues the session; SessionStart hook reminds Claude to load the style bible + Johnny's profile and review queued sessions.
- New `session_digest.py` pulls Johnny's own messages + signals (CAPS, slang, approvals, pushback) from a transcript.
- New `brain/johnny-profile.md` (voice, values, decision style, open questions), built from session 1's digest.
- Session 1 reviewed and logged in `reviewed-sessions.txt`.
- 2026-11-10: Re-rendered EP01 + Day-1 Shorts as v2 (previews/*-final-v2.mp4, -14 LUFS): own code-composed bed per scene (tools/gen_beds.py, 110 Hz HP; theme only on hook/stings/outro), Stix = faces + non-vocal mood SFX (stix_* in gen_sfx.py), monthly gap shown as $248 everywhere on screen, Short A 72.5¢ caption + DoorDash logo (Wikimedia Commons, public domain).
- 2026-11-10: Re-voiced EP01 m10/c06 ("two hundred and forty-eight", "two-forty-eight gap") and Short A a03 ("seventy-two and a half cents") in Voice B (gen_vo_kokoro.py new --voice/--speed/--legacy-pauses flags); re-rendered Money, Card and Short A; v2 files re-mastered (-14 LUFS), narration now matches the screen.
- 2026-11-12: EP02 built (`src/ep02/*`, 60 fps via `FPS2` + `frame30.ts`), `gen_vo_kokoro.py --pace reel` + per-line voices, thumbnails v2, Shorts; rules added: reel pace/60 fps, digits on screen (#26), playbook polish checks. Self-review in `brain/digests/2026-11-12-self-review.md`.
