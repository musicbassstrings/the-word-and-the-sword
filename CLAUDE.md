# Project instructions

Build a single-player interactive historical fiction (the owner's name for it; in form, a text RPG). The player is a young Puritan from Huntingdon who becomes a Parliamentarian commander. Read every file in `docs/` before writing code.

## The heart of the game
The theme is **love for God's Word**: the desire to have the Bible in the common tongue, to read it, to obey it, and to reform the church by it. Every chapter must advance this. See `docs/SCRIPTURE_THEME.md`.

## Technical rules
- Plain HTML, CSS and JavaScript. No build step, no server, no paid services. It must run by opening `index.html`.
- Story content lives in `story/chapterN.js` files loaded by script tags (not fetched, so it works from disk), separate from the engine.
- Scenes have: id, text, choices, requirements, effects, journal entries.
- Track: faith (shown as Faithfulness), courage, leadership (shown as Servant leadership), mercy, men's trust, cousin's friendship, verses learned. See "Scoring" below.
- Save and load with localStorage, wrapped in try/catch: an autosave, many saved spots, a save file (share sheet on phones, download on computers), one-step Undo, and save codes as a fallback. Old saves must keep loading.
- Published at https://musicbassstrings.github.io/the-word-and-the-sword/ (GitHub Pages, branch main). Before each push, change the `?v=` tag on every file in `index.html`, so phones fetch the new files instead of a cached copy.
- Readable on phones.
- Plain English for younger readers (owner's decision): every chapter has a `story/plainN.js` with one modern American English explanation per paragraph (an "Explain" button under each). Each explanation also says who people are (marking invented characters), where places are, and what historical references and old words mean, the first time they come up in a scene. Verses carry a `plain` meaning, labelled as not a Bible translation. The tests check the counts match.
- A Node test script must find missing scene links, dead ends, unreachable scenes and dead characters who reappear.

## Content rules
- Real battles keep their historical outcomes. Choices change the player's own fate and the cost.
- Keep the story in Britain. France appears only where relevant (the exiles). Leave Ireland and its depredations out of the plot.
- Bible translations (owner's decision): never set one translation against another or show one as faulty and another as good. The point is that men gave their time and safety so that the people, not only a few elites, could understand God's Word and apply it in heart, society and statecraft. See "Why the English Bible matters" in `docs/SCRIPTURE_THEME.md`.
- Main themes (owner's decision): Puritan fervour for God's Word; rejection of man-made traditions and hierarchy in the church (echoing William Bradford's judgment of the bishops and ceremonies); Puritan statecraft, just war and military innovation. Peace, unity and tolerance between factions are not the point; do not build choices that reward them for their own sake. Do not quote the Puritans' exaggerated put-downs (such as "popish trash"); quote their convictions and sufferings instead. See "The game's main themes" in `docs/SCRIPTURE_THEME.md`.
- Royalists stay sincere and are never villains; Puritans are not perfect. But the story celebrates the Puritan cause.
- In the story and journal, quote the Bible exactly, from the 1599 Geneva Bible or the 1611 King James Version, naming which. Verify each quotation against a reliable copy of that edition. If you cannot, give the reference only. Never invent or alter a verse. Exception (owner's decision): knowledge quizzes show the ESV text exactly as it stands in the family question sheet, with the ESV copyright notice. Never type ESV text into the game files. All Scripture memory drills (in-story recall, verse-gated recitations, the story-verse quiz question) use the ESV when possible: the engine looks the verse up by reference in the sheet's "Scripture Memory" tab (cached) and shows the ESV notice; a verse not in the sheet falls back to its Geneva/KJV text, labelled. Story text itself still quotes Geneva/KJV.
- Never invent or alter a quotation from any other source either (treatises, sermons, documents).
- Invented dialogue for real people must be restrained and listed in the journal as invented.
- Check every date and fact in `docs/HISTORY.md` before using it; mark fiction as fiction.
- Battle violence stays non-graphic.

## Providential history (owner's decision)
The game follows the providential-history paradigm of Stephen McDowell and the Providence Foundation: God governs history, and the spread of the Bible among ordinary people advances the "Chain of Liberty", internal liberty first, then outward liberty in family, church and state. See the "Chain of Liberty" section of `docs/SCRIPTURE_THEME.md`.
- Keep three things distinct: documented fact, biblical teaching, and interpretation of God's purpose in an event. Interpretation goes in the mouths of characters (Mother, Master Hale) or in journal entries marked "(interpretation)", not in the narrator's voice.
- Royalists stay sincere and charitably drawn. Puritan sins (a cruel tongue, cruelty, plunder, pride) are shown honestly.
- Point forward along the chain (New England, and later the American founding) through letters, emigrants and epilogues, without moving the plot out of Britain.
- For a paradigm review, use the providential-historian agent definition at `Documents\Creating Agents\providential-historian`.

## Scoring (owner's decision, December 2026)
The player should come away with: knowledge of history ("HIS story"); knowledge of the Bible ("HIS Word"); a vision for discipling the nations as the Reformers and Puritans did in England and America; appreciation for their work and sacrifice; and awareness of Christianity's foundational impact on Western society. Three parts, never added into one total:
- **The Lamp** (the main measure, `js/lamps.js`): where God's Word has gone because the hero was faithful: Home, Church, Town, Nation. Lit by deeds (flags), never put out. The Heart is lit by Christ and is never points. Each new chapter adds deeds to the same four lamps, including another way to light Home.
- **What you have learned** (the real player): history questions and verses answered correctly at least once, and Witness cards (what it cost them, what they passed on). These only rise, and never change the hero.
- **Your character** (the hero): Faithfulness, Courage, Servant leadership, Mercy. Edmund's friendship and the men's trust are kept as numbers but shown in words.
- Never score conversion, prayer, sincerity, God's approval, suffering or battle victories. Quizzes give no character points. A wrong (dodging the truth, slander, plunder, lying) never raises any score. Friendship grows by shared life, not by giving ground. Doing right should sometimes cost something visible.
- Each chapter in `js/review.js` needs `costs`, `grew` (fact, Bible teaching and interpretation kept apart) and an unscored `family` question. The tests check all of this.

## Challenges
Each chapter has one HEMA practice and one knowledge quiz, in scenes every route passes through (`js/challenges.js`, planned in `docs/CHALLENGES.md`).
- HEMA: unarmed techniques or sticks up to quarterstaff length, taken from the period treatises in `Documents\Creating Agents\hema-instructor\sources` (prefer English masters: Silver, Swetnam). Every lesson has safety notes, solo steps the player actually performs, and check questions.
- HEMA for beginners (owner's decision): the player need not learn about the treatises. Each lesson shows exactly one short quotation, copied exactly (file and line kept in a hidden `cite` field), and otherwise never names authors or books. Write every step so someone who has never done HEMA can follow it. See "Writing for beginners" in `docs/CHALLENGES.md`.
- Learning content (review questions, in-story recall, "Think about it" prompts, chapter recap, timeline, deeds) lives in `js/review.js`, keyed to journal entries so the game only tests what it has taught.
- Quizzes: read live from the "History RPG Game Questions" Google Sheet (tabs "Scripture Memory" and "History") by `js/sheet.js`, with a cached copy and built-in fallback questions for offline play.
- Skipping a challenge is always allowed and costs only its reward.
- Action scenes (owner's decision): bouts (read the opponent's stance, answer with cut, thrust, ward or fall back; both sides have wind/hit points) and chases (timed, clue-reading choices, with a "Take your time" option) live in `js/actions.js`, named by a scene's `action` field. Use them in training and battle scenes. Hits stay non-graphic; skipping counts as a loss and the story goes on; every outcome must leave a choice open (the tests check this).
- Wounds and death (owner's decision): a bout has `stakes`. Training costs only the reward. In a `wound` fight, running out of wind means a serious wound: the player may fight again, or take the wound and go on (flag `wounded`, -1 wind until a later scene heals it with `unflag`). In a `deadly` fight (real battles), running out of wind means death, and the player must fight it again. Losing on time, or skipping, is an ordinary loss. Wounds and deaths are told plainly, never graphically.
- Timed perils: a scene may carry `timed: { seconds, onTimeout, prompt }`. Its choices stay hidden behind an "Act!" button, and if the countdown runs out the game takes choice `onTimeout`, which must have no requirement or check (the tests check this). Hesitating should never be the best answer. "Take your time" turns countdowns off. The chase engine can also run other timed sequences (such as the Proctor's raid) with `meter` labels.
- Bout rules follow the HEMA review (Silver and Swetnam): ward a thrust then answer; slip back from a staff thrust (a bout's `table` may make a rapier lunge follow); a ward against a feint is punished, and each ward in a row makes feints likelier, so warding every round loses (the tests report it).

## Working method
Build one milestone at a time, run the tests, then stop and let the user play.
