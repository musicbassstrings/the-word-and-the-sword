# The Word and the Sword (working title)

An interactive historical fiction of the British Civil Wars (1640-1651), for a single player.

## How to start
1. Unzip this folder.
2. Open the folder in Claude Code (desktop app or terminal). For Claude Code on the web, first put the files in a GitHub repository.
3. Type: **Read CLAUDE.md and the docs folder, then build Milestone 1.**
4. Play it, say what you want changed, then ask for the next milestone.

## Play
Double-click `index.html`. It runs in any browser, from disk, with no internet needed. Progress saves automatically after every choice.

## Test the story
- In a browser: open `tests/run.html`.
- With Node installed: `node tests/check-story.js`

Both run the same checks: missing links, dead ends, unreachable scenes, dead characters who reappear, and 3,000 random playthroughs using the real game rules.

## Built so far
Milestone 1: engine, character stats, journal, save/load, tests, Chapter 1 (25 scenes).
Plus: one HEMA practice and one knowledge quiz per chapter. Quiz questions come live from the Google Sheet "History RPG Game Questions" (Scripture Memory and History tabs) in the flashcards account; edit that sheet to change the questions. Offline, the game uses the last copy it fetched.

Learning features (December 2026, after the educator, game developer, web developer and graphic designer reviews):
- `js/review.js` holds the learning content: review questions keyed to journal entries, in-story recall questions asked by characters, "Think about it" prompts, and each chapter's recap, timeline and deeds.
- The quiz asks 5 questions (4 to pass): a verse learned in the story, two from the journal, one from each sheet tab. Missed journal questions come back first next time (stored under `wordsword.review.v1`).
- Choices that use a verse ask the player to say it first (right: it counts as remembered; wrong: shown kindly, no penalty).
- A failed or skipped challenge can be retried for its reward from Menu, Practice and quizzes.
- Each stat can rise by at most 3 points (net) per chapter, so later chapters' gates stay meaningful.
- Scoring (December 2026): the Lamp (Home, Church, Town, Nation), What you have learned (His Story, His Word, Witnesses) and Your character. See "Scoring" in `CLAUDE.md`.
- Save and load: many saved spots, save files, Undo, and save codes. A save from an older version still loads.
- Old or incomplete saves are repaired on loading instead of being dropped.
- `parent.html` (Menu, "For parents") shows progress, verses, history to go over, and talking points.
- Read aloud uses the browser's own voice. The page follows the device's dark mode.

## Contents
- `CLAUDE.md`: rules Claude Code follows
- `docs/STORY.md`: chapters, choices, endings
- `docs/SCRIPTURE_THEME.md`: love of God's Word throughout
- `docs/HISTORY.md`: facts, names, places, weapons, tactics
- `docs/BUILD_PLAN.md`: milestones
