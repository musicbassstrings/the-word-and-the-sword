/* Game rules: pure functions shared by the browser engine and the test script.
   No DOM access here. */
(function (root) {
  'use strict';

  const SAVE_VERSION = 1;
  const STATS = ['faith', 'courage', 'leadership', 'mercy', 'trust', 'friendship'];
  const STAT_LABELS = {
    faith: 'Faithfulness',        // deeds, not saving faith: no number can measure that
    courage: 'Courage',
    leadership: 'Servant leadership',
    mercy: 'Mercy',
    trust: "Men's trust",
    friendship: "Edmund's friendship"
  };
  // Shown as bars. Men's trust and Edmund's friendship are kept as numbers but shown in words.
  const BAR_STATS = ['faith', 'courage', 'leadership', 'mercy'];
  const STAT_MEANINGS = {
    faith: 'Doing what God\'s Word says, even when it costs you.',
    courage: 'Doing right when you are afraid.',
    leadership: 'Using your strength for other people\'s good.',
    mercy: 'Being kind when you could be hard.'
  };
  const PEOPLE_CHANGES = {
    friendship: ['Edmund is a closer friend', 'Edmund is more distant'],
    trust: ['The men trust you more', 'The men trust you less']
  };
  function peopleLines(s) {
    const f = s.stats.friendship || 0, t = s.stats.trust || 0;
    const out = ['Edmund: ' + (f >= 4 ? 'a close friend, though you disagree.' : f >= 2 ? 'your cousin and your friend, though you disagree.' : 'distant, though still your cousin.')];
    if (t > 0) out.push('The men: ' + (t >= 3 ? 'they trust you.' : 'they are beginning to trust you.'));
    return out;
  }
  const ITEM_LABELS = {
    familyBible: 'The family Bible (Geneva, dated 1599)',
    edmundToken: "Edmund's signet ring"
  };
  const STAT_MIN = 0;
  const STAT_MAX = 10;
  // A stat can rise by at most this much in one chapter, so that six chapters
  // of choices do not pin every stat at 10 early. It limits the net rise: a loss is never
  // capped, and gives back room, so that doing right after a fall still counts.
  const CHAPTER_GAIN_CAP = 3;

  function newState(name) {
    return {
      v: SAVE_VERSION,
      name: name,
      chapter: 1,
      scene: null,
      stats: { faith: 2, courage: 1, leadership: 0, mercy: 1, trust: 0, friendship: 3 },
      gains: {},        // { chapter: { stat: total rise this chapter } }
      flags: {},
      verses: [],
      items: [],
      dead: [],
      journal: [],
      jkeys: {},
      seen: {},
      done: {},
      right: null,      // { reviewItemId or 'v:' + verseId: 1 } answered correctly at least once (null: not worked out yet)
      lampsTold: null,  // lamps already announced (null: not worked out yet)
      recalled: {},     // { recallId: 'right' | 'wrong' } for in-story recall questions
      lastChanges: []
    };
  }

  /* Repair a save from an older version or with missing fields, instead of
     rejecting it. Returns null only if it is not a save at all.
     sceneExists(chapter, scene) and chapterStart(chapter) come from the engine. */
  function migrate(o, sceneExists, chapterStart) {
    if (!o || typeof o !== 'object' || !o.stats || typeof o.stats !== 'object') return null;
    const fresh = newState(typeof o.name === 'string' && o.name ? o.name : 'Thomas');
    Object.keys(fresh).forEach(k => {
      const want = fresh[k];
      const have = o[k];
      if (Array.isArray(want)) { if (!Array.isArray(have)) o[k] = want; }
      else if (want && typeof want === 'object') { if (!have || typeof have !== 'object' || Array.isArray(have)) o[k] = want; }
      else if (have === undefined) o[k] = want;
    });
    STATS.forEach(k => { if (typeof o.stats[k] !== 'number') o.stats[k] = fresh.stats[k]; });
    // Per-version upgrade steps go here, e.g. if (o.v === 1) { ...; o.v = 2; }
    o.v = SAVE_VERSION;
    if (sceneExists && !sceneExists(o.chapter, o.scene)) {
      if (!sceneExists(o.chapter, chapterStart && chapterStart(o.chapter))) o.chapter = 1;
      o.scene = chapterStart ? chapterStart(o.chapter) : o.scene;
      o.repaired = true;
    }
    return o;
  }

  /* Requirements:
     { min:{stat:n}, max:{stat:n}, verses:[id], items:[id],     -> shown locked, with a reason
       flags:[f], notFlags:[f], alive:[character],               -> hidden when not met
       hidden:true                                               -> hide instead of showing locked } */
  function checkReq(req, s, verses) {
    const out = { ok: true, hidden: false, reasons: [] };
    if (!req) return out;
    const fail = (reason, hide) => {
      out.ok = false;
      if (hide) out.hidden = true;
      else out.reasons.push(reason);
    };
    Object.keys(req.min || {}).forEach(k => {
      if ((s.stats[k] || 0) < req.min[k]) fail((STAT_LABELS[k] || k) + ' ' + req.min[k] + '+');
    });
    Object.keys(req.max || {}).forEach(k => {
      if ((s.stats[k] || 0) > req.max[k]) fail((STAT_LABELS[k] || k) + ' ' + req.max[k] + ' or less');
    });
    (req.verses || []).forEach(v => {
      if (s.verses.indexOf(v) === -1) fail('Verse learned: ' + (verses && verses[v] ? verses[v].ref : v));
    });
    (req.items || []).forEach(i => {
      if (s.items.indexOf(i) === -1) fail('Carrying: ' + (ITEM_LABELS[i] || i));
    });
    (req.flags || []).forEach(f => { if (!s.flags[f]) fail(null, true); });
    (req.notFlags || []).forEach(f => { if (s.flags[f]) fail(null, true); });
    (req.alive || []).forEach(c => { if (s.dead.indexOf(c) !== -1) fail(null, true); });
    if (req.hidden && !out.ok) out.hidden = true;
    return out;
  }

  function addJournal(s, entry) {
    const key = entry.key || (entry.type + '|' + entry.title + '|' + (entry.text || ''));
    if (s.jkeys[key]) {
      // replace:true updates an existing entry (e.g. a challenge passed on a retry).
      if (!entry.replace) return false;
      const old = s.journal.find(e => e.key === key);
      if (old) { old.title = entry.title || old.title; if (entry.text) old.text = entry.text; return true; }
      return false;
    }
    s.jkeys[key] = 1;
    const e = { chapter: s.chapter, type: entry.type || 'event', title: entry.title || '' };
    if (entry.key) e.key = entry.key;
    if (entry.text) e.text = entry.text;
    if (entry.verse) e.verse = entry.verse;
    if (entry.year) e.year = entry.year;
    s.journal.push(e);
    return true;
  }

  /* Effects:
     { stats:{stat:delta}, flags:[f], unflag:[f], learn:[verseId], give:[item], take:[item],
       kill:[character], journal:[{key,type,title,text}] }
     Returns short messages describing what changed. */
  function applyEffects(eff, s, verses) {
    const msgs = [];
    if (!eff) return msgs;
    Object.keys(eff.stats || {}).forEach(k => {
      const before = s.stats[k] || 0;
      let delta = eff.stats[k];
      if (delta > 0) {
        if (!s.gains) s.gains = {};
        const g = s.gains[s.chapter] || (s.gains[s.chapter] = {});
        const room = Math.max(0, CHAPTER_GAIN_CAP - (g[k] || 0));
        delta = Math.min(delta, room);
        g[k] = (g[k] || 0) + Math.max(0, Math.min(delta, STAT_MAX - before));
      }
      const after = Math.max(STAT_MIN, Math.min(STAT_MAX, before + delta));
      s.stats[k] = after;
      const d = after - before;
      const g0 = s.gains && s.gains[s.chapter];
      if (d < 0 && g0 && g0[k]) g0[k] = Math.max(0, g0[k] + d);
      if (d && PEOPLE_CHANGES[k]) msgs.push(PEOPLE_CHANGES[k][d > 0 ? 0 : 1]);
      else if (d) msgs.push((STAT_LABELS[k] || k) + ' ' + (d > 0 ? '+' : '') + d);
    });
    (eff.flags || []).forEach(f => { s.flags[f] = true; });
    (eff.unflag || []).forEach(f => { delete s.flags[f]; });
    (eff.learn || []).forEach(id => {
      if (s.verses.indexOf(id) !== -1) return;
      s.verses.push(id);
      const v = verses && verses[id];
      addJournal(s, { key: 'verse:' + id, type: 'verse', title: v ? v.ref : id, verse: id });
      msgs.push('Verse learned: ' + (v ? v.ref : id));
    });
    (eff.give || []).forEach(i => {
      if (s.items.indexOf(i) === -1) {
        s.items.push(i);
        msgs.push('Received: ' + (ITEM_LABELS[i] || i));
      }
    });
    (eff.take || []).forEach(i => {
      const at = s.items.indexOf(i);
      if (at !== -1) {
        s.items.splice(at, 1);
        msgs.push('Lost: ' + (ITEM_LABELS[i] || i));
      }
    });
    (eff.kill || []).forEach(c => { if (s.dead.indexOf(c) === -1) s.dead.push(c); });
    (eff.journal || []).forEach(j => {
      if (addJournal(s, j)) msgs.push('Journal updated');
    });
    return msgs;
  }

  /* Applied once, the first time the player enters a scene. */
  function enterScene(scene, s, verses) {
    let msgs = applyEffects(scene.effects, s, verses);
    (scene.effectsIf || []).forEach(e => {
      if (checkReq(e.if, s, verses).ok) msgs = msgs.concat(applyEffects(e.effects, s, verses));
    });
    (scene.journal || []).forEach(j => {
      if (addJournal(s, j)) msgs.push('Journal updated');
    });
    // Collapse repeated "Journal updated" messages.
    return msgs.filter((m, i) => m !== 'Journal updated' || msgs.indexOf(m) === i);
  }

  /* Challenges (HEMA practice and knowledge quizzes) are defined in js/challenges.js.
     outcome is 'passed', 'failed' or 'skipped'. Each outcome may carry effects:
     { onPass, onFail, onSkip }. A failed or skipped challenge may be tried again
     for the reward: a later pass replaces the earlier result; nothing else does. */
  function resolveChallenge(id, def, outcome, s, verses) {
    if (!s.done) s.done = {};
    const prev = s.done[id];
    if (prev === 'passed') return [];
    if (prev && outcome !== 'passed') return [];
    s.done[id] = outcome;
    const eff = outcome === 'passed' ? def.onPass : outcome === 'failed' ? def.onFail : def.onSkip;
    return applyEffects(eff, s, verses);
  }

  /* ---------- Action scenes (js/actions.js): bouts and chases ----------
     A scene with action: id is played out before its choices appear. The
     outcome ('won' or 'lost') is kept in s.done[id] and applies def.onWin or
     def.onLose once; the scene's choices then usually depend on those flags.
     Skipping counts as a loss, so the story always goes on. */
  /* outcome: 'won', 'lost', or 'wounded' (a bout with stakes 'wound' or 'deadly'
     lost on wind, and the player chose to take the wound and go on). A wound
     counts as a loss (done = 'lost', onLose applies) and onWound applies too.
     Death is never resolved: the engine only offers to fight again. */
  function resolveAction(id, def, outcome, s, verses) {
    if (!s.done) s.done = {};
    if (s.done[id]) return [];
    s.done[id] = outcome === 'won' ? 'won' : 'lost';
    if (outcome === 'wounded') s.done[id + ':wound'] = true;
    const msgs = applyEffects(outcome === 'won' ? def.onWin : def.onLose, s, verses);
    return outcome === 'wounded' ? msgs.concat(applyEffects(def.onWound, s, verses)) : msgs;
  }

  /* What a lost bout means: 'training' (default) costs only the reward;
     'wound' brings a serious wound when wind runs out; 'deadly' brings death when
     wind runs out (only "fight again" is offered). Losing on time, or skipping,
     is an ordinary loss. */
  function boutStakes(def) { return def.stakes || 'training'; }

  /* One exchange of a bout. The opponent's intent is 'cut', 'thrust' or 'wait';
     the player answers 'cut', 'thrust', 'ward' or 'void' (fall back).
     Returns hits taken by the player (hp) and by the opponent (op), a result key
     for the commentary, and heal (wind recovered by falling back).
     handFirst (the Chapter 1 lesson passed): a double hit costs the player nothing.
       his cut    : thrust in his time 0/2 | ward and strike 0/1 | cut: double 1/1 | void: falls short 0/0
       his thrust : ward and answer 0/1    | thrust: double 1/1  | cut: too slow 2/0 | void: slip back 0/0
       he waits   : short beat 0/1 | thrust: warded, answered 1/0 | ward: both watch | void: catch breath +1
     feint (his tell showed the other stroke): a ward goes to the stroke he showed,
       and the real one lands, 1/0. Other answers meet his real stroke as usual.
     table: a bout may override cells, e.g. a rapier lunge follows a man stepping back:
       { thrust: { void: [1, 0, 'follows'] } }.
     Revised after the HEMA review (Silver's slip back and ward-then-answer; Swetnam
     on the false thrust against a man who over-carries his staff to meet it). */
  const BOUT_TABLE = {
    cut:    { thrust: [0, 2, 'inTime'], ward: [0, 1, 'warded'], cut: [1, 1, 'double'], void: [0, 0, 'short'] },
    thrust: { ward: [0, 1, 'warded'], thrust: [1, 1, 'double'], cut: [2, 0, 'tooSlow'], void: [0, 0, 'slipped'] },
    wait:   { cut: [0, 1, 'beat'], thrust: [1, 0, 'answered'], ward: [0, 0, 'watch'], void: [0, 0, 'breath'] }
  };
  function boutExchange(intent, move, opts) {
    if (opts && opts.feint && move === 'ward' && intent !== 'wait') return { hp: 1, op: 0, key: 'chasedFalse', heal: 0 };
    const over = opts && opts.table && opts.table[intent] && opts.table[intent][move];
    const row = over || (BOUT_TABLE[intent] && BOUT_TABLE[intent][move]);
    if (!row) return { hp: 0, op: 0, key: 'watch', heal: 0 };
    let hp = row[0];
    if (row[2] === 'double' && opts && opts.handFirst) hp = 0;
    return { hp, op: row[1], key: row[2], heal: row[2] === 'breath' ? 1 : 0 };
  }
  /* How likely the opponent is to feint this round. honesty 1 never feints on his own;
     lateHonesty from round lateFrom (0-based) lets a teacher stop being honest once the
     player has the measure of him. Each ward in a row adds 0.2, up to 0.6. */
  function boutFeintChance(def, round, wards) {
    let honesty = def.honesty == null ? 1 : def.honesty;
    if (def.lateHonesty != null && round >= (def.lateFrom || 0)) honesty = def.lateHonesty;
    return Math.max(1 - honesty, Math.min(0.6, 0.2 * wards));
  }
  /* Ground behind the player (def.ground steps). Falling back costs a step; a strike or
     thrust wins one back. With no ground left he cannot fall back. Null means unlimited. */
  function boutGround(def, ground, move) {
    if (!def.ground) return null;
    if (move === 'void') return Math.max(0, ground - 1);
    if (move === 'cut' || move === 'thrust') return Math.min(def.ground, ground + 1);
    return ground;
  }
  /* The player's starting wind: the bout's base plus Courage. */
  // An unhealed wound (flag 'wounded') costs 1 wind until a later scene heals it (unflag).
  function boutPlayerHp(def, s) {
    return Math.max(1, (def.playerHp || 5) + Math.min(4, s.stats.courage || 0) - (s.flags && s.flags.wounded ? 1 : 0));
  }

  /* Peril checks: open and fair, with no dice. A choice may carry
       check: { stat: 'courage', need: 2,
                plus: [{ flags: ['promise'], n: 1, label: 'your promise to Mother' },
                       { verses: ['ps46_1'], n: 1, label: 'Psalm 46:1' }] },
       fail:  { to: 'scene', effects: {...} }     (to defaults to the choice's own)
     The player sees the sum before choosing. A failed check always continues
     the story; it costs something (a wound, an item, a friend's trust), never the game. */
  function checkValue(check, s) {
    const parts = [{ label: STAT_LABELS[check.stat] || check.stat, n: s.stats[check.stat] || 0 }];
    (check.plus || []).forEach(p => {
      const has = (p.flags || []).every(f => s.flags[f]) &&
        (p.verses || []).every(v => s.verses.indexOf(v) !== -1) &&
        (p.items || []).every(i => s.items.indexOf(i) !== -1);
      if (has) parts.push({ label: p.label, n: p.n || 1 });
    });
    const value = parts.reduce((a, p) => a + p.n, 0);
    return { value, need: check.need, ok: value >= check.need, parts };
  }

  /* The outcome of picking a choice: where it leads and which effects apply. */
  function choiceOutcome(c, s) {
    if (!c.check) return { to: c.to, effects: c.effects, passed: null };
    const r = checkValue(c.check, s);
    if (r.ok) return { to: c.to, effects: c.effects, passed: true, result: r };
    const f = c.fail || {};
    return { to: f.to || c.to, effects: f.effects, passed: false, result: r };
  }

  /* Scene text is an array of strings or { if: requirement, text: string }. */
  function visibleText(arr, s, verses) {
    return (arr || [])
      .filter(p => typeof p === 'string' || checkReq(p.if, s, verses).ok)
      .map(p => (typeof p === 'string' ? p : p.text));
  }

  function fill(text, s) {
    return String(text).replace(/\{name\}/g, s && s.name ? s.name : 'friend');
  }

  /* ---------- Quiz questions ----------
     Scripture rows become fill-in-the-blank: the real verse with one word missing,
     and four words to choose from. The sheet's "blank" column names the word and
     wrong1-wrong3 give plausible alternatives; without them a word is chosen
     automatically. History rows use the sheet's wrong1-wrong3 answers when present,
     otherwise answers from other questions. Nothing false is shown as Scripture. */
  const STOPWORDS = ('which there their these those shall would could should about every after before being ' +
    'through until while where whose against among unto upon things thing other because').split(' ');

  function stripRef(a) { return String(a || '').replace(/^[^—]{2,40}—\s*/, ''); }
  function stripQuotes(a) { return String(a || '').replace(/["“”]/g, '').trim(); }
  function wordsOf(text) { return (String(text).match(/[A-Za-z]+/g) || []); }
  function reEscape(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  function findWord(text, word) {
    const m = new RegExp('\\b' + reEscape(word) + '\\b').exec(text) || new RegExp('\\b' + reEscape(word) + '\\b', 'i').exec(text);
    return m ? { index: m.index, word: m[0] } : null;
  }
  function wrongsOf(row) { return [row.wrong1, row.wrong2, row.wrong3].map(w => String(w || '').trim()).filter(Boolean); }

  function buildQuizQuestion(row, tab, pool, shuffle) {
    shuffle = shuffle || (a => a.slice());
    if (tab === 'Scripture Memory') {
      const text = stripRef(row.answer);
      const inVerse = w => new RegExp('\\b' + reEscape(w) + '\\b', 'i').test(text);
      let hit = row.blank ? findWord(text, String(row.blank).trim()) : null;
      let wrongs = hit ? wrongsOf(row).filter(w => !inVerse(w)) : [];
      if (!hit) {
        // Automatic choice: the longest uncommon word in the verse.
        const cands = wordsOf(text).filter(w => w.length >= 5 && STOPWORDS.indexOf(w.toLowerCase()) === -1)
          .sort((a, b) => b.length - a.length);
        if (cands.length) hit = findWord(text, cands[0]);
      }
      if (hit) {
        if (wrongs.length < 3) {
          // Top up with words of similar length from other verses.
          const seen = {};
          wrongs.forEach(w => { seen[w.toLowerCase()] = true; });
          const others = shuffle(pool.filter(r => r !== row).reduce((acc, r) => acc.concat(wordsOf(stripRef(r.answer))), []));
          [2, 4, 99].forEach(tol => {
            others.forEach(w => {
              const k = w.toLowerCase();
              if (wrongs.length < 3 && w.length >= 4 && Math.abs(w.length - hit.word.length) <= tol && !inVerse(w) &&
                STOPWORDS.indexOf(k) === -1 && !seen[k]) { seen[k] = true; wrongs.push(w); }
            });
          });
        }
        const fit = w => (/^[A-Z]/.test(hit.word) ? w.charAt(0).toUpperCase() + w.slice(1) : w);
        const options = [];
        [hit.word].concat(wrongs.slice(0, 3).map(fit)).forEach(o => { if (options.indexOf(o) === -1) options.push(o); });
        return {
          tab, kind: 'blank',
          prompt: row.question + (row.reference ? ' (' + row.reference + ')' : '') + ': fill in the missing word.',
          passage: text.slice(0, hit.index) + '_____' + text.slice(hit.index + hit.word.length),
          answer: hit.word, full: row.answer, options: shuffle(options)
        };
      }
    }
    const isHist = tab !== 'Scripture Memory';
    const show = a => (isHist ? stripQuotes(a) : stripRef(a));
    const answer = show(row.answer);
    let wrongs = wrongsOf(row).map(show);
    if (wrongs.length < 3) {
      // Borrow answers of the same kind: dates with dates, short answers with short ones.
      const isDate = a => /^\D{0,12}\d{3,4}\b/.test(a) && a.length < 30;
      const others = shuffle(pool.filter(r => r.answer !== row.answer).map(r => show(r.answer)));
      const similar = others.filter(a => isDate(a) === isDate(answer) && Math.abs(a.length - answer.length) <= Math.max(12, answer.length));
      wrongs = wrongs.concat(similar, others);
    }
    const options = [answer];
    wrongs.forEach(w => { if (options.length < 4 && w && options.indexOf(w) === -1) options.push(w); });
    return { tab, kind: 'choice', prompt: row.question, answer, full: row.answer, options: shuffle(options) };
  }

  const WS = {
    SAVE_VERSION, STATS, BAR_STATS, STAT_LABELS, STAT_MEANINGS, peopleLines, ITEM_LABELS, STAT_MIN, STAT_MAX, CHAPTER_GAIN_CAP,
    newState, migrate, checkReq, checkValue, choiceOutcome, addJournal, applyEffects, enterScene, resolveChallenge, resolveAction, boutStakes, boutExchange, boutFeintChance, boutGround, boutPlayerHp, BOUT_TABLE, visibleText, fill,
    buildQuizQuestion
  };
  root.WS = WS;
  if (typeof module !== 'undefined' && module.exports) module.exports = WS;
})(typeof window !== 'undefined' ? window : globalThis);
