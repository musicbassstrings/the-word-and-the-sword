/* Story checker.
   Run with Node:     node tests/check-story.js
   Or in a browser:   open tests/run.html
   Finds: missing scene links, dead ends, unreachable scenes, dead characters who
   reappear, unknown verses/items, scenes where every choice is locked, and
   (by simulating thousands of random playthroughs with the real game rules)
   any path that gets stuck before the end of a chapter. */
(function (root) {
  'use strict';

  function runChecks(chapterList, VERSES, WS, opts) {
    opts = opts || {};
    const runs = opts.runs || 3000;
    const errors = [];
    const warnings = [];
    const info = [];

    const chapters = chapterList.slice().sort((a, b) => a.id - b.id);
    const scenes = {};        // id -> { scene, ch }
    const nextStart = {};     // chapter id -> next chapter's start scene

    if (!chapters.length) {
      errors.push('No chapters loaded.');
      return { errors, warnings, info };
    }

    chapters.forEach((ch, i) => {
      if (!ch.scenes || !ch.scenes[ch.start]) errors.push('Chapter ' + ch.id + ': start scene "' + ch.start + '" does not exist.');
      if (chapters[i + 1]) nextStart[ch.id] = chapters[i + 1].start;
      Object.keys(ch.scenes || {}).forEach(id => {
        if (scenes[id]) errors.push('Scene id "' + id + '" is used in more than one chapter.');
        scenes[id] = { scene: ch.scenes[id], ch };
      });
      const count = Object.keys(ch.scenes || {}).length;
      info.push('Chapter ' + ch.id + ' (' + ch.title + '): ' + count + ' scenes.');
      if (count < 15 || count > 25) warnings.push('Chapter ' + ch.id + ' has ' + count + ' scenes; the build plan asks for 15-25.');
    });

    // A file with a syntax error simply fails to load, so check that each one arrived.
    [['plain', 'story/plainN.js'], ['review', 'js/review.js'], ['challenges', 'js/challenges.js'], ['actions', 'js/actions.js']].forEach(([k, f]) => {
      if (!opts[k] || !Object.keys(opts[k]).length) errors.push(f + ' did not load (a syntax error?), so its checks could not run.');
    });
    const CH = opts.challenges || {};
    const AC = opts.actions || {};
    // Every line said in a bout exchange has a plain-English explanation.
    if (opts.say) Object.keys(opts.say).forEach(k => { if (!(opts.sayPlain || {})[k]) errors.push('js/actions.js: SAY line "' + k + '" has no SAY_PLAIN entry.'); });
    const actionUse = {};
    const challengeUse = {};
    const itemKnown = id => !!(WS.ITEM_LABELS && WS.ITEM_LABELS[id]);
    const statKnown = k => WS.STATS.indexOf(k) !== -1;

    function checkVerseIds(where, ids) {
      (ids || []).forEach(v => { if (!VERSES[v]) errors.push(where + ': unknown verse "' + v + '".'); });
    }
    function checkReqShape(where, req) {
      if (!req) return;
      Object.keys(req.min || {}).concat(Object.keys(req.max || {})).forEach(k => {
        if (!statKnown(k)) errors.push(where + ': unknown stat "' + k + '" in requirement.');
      });
      checkVerseIds(where, req.verses);
      (req.items || []).forEach(i => { if (!itemKnown(i)) errors.push(where + ': unknown item "' + i + '".'); });
    }
    function checkEffShape(where, eff) {
      if (!eff) return;
      Object.keys(eff.stats || {}).forEach(k => { if (!statKnown(k)) errors.push(where + ': unknown stat "' + k + '".'); });
      checkVerseIds(where, eff.learn);
      (eff.give || []).concat(eff.take || []).forEach(i => { if (!itemKnown(i)) errors.push(where + ': unknown item "' + i + '".'); });
    }
    function textOf(arr) {
      return (arr || []).map(p => (typeof p === 'string' ? p : p.text)).join(' ');
    }

    /* ---------- Static checks ---------- */
    Object.keys(scenes).forEach(id => {
      const { scene, ch } = scenes[id];
      const where = 'Scene "' + id + '"';
      const choices = scene.choices || [];

      if (!textOf(scene.text).trim() && !scene.verse) errors.push(where + ' has no text.');
      if (scene.challenge) {
        const def = CH[scene.challenge];
        if (!def) errors.push(where + ': unknown challenge "' + scene.challenge + '".');
        else {
          if (scene.chapterEnd) errors.push(where + ': a chapter-end scene cannot hold a challenge.');
          (challengeUse[scene.challenge] = challengeUse[scene.challenge] || []).push(id);
          ['onPass', 'onFail', 'onSkip'].forEach(k => checkEffShape(where + ' challenge ' + k, def[k]));
          if (def.type === 'hema') {
            if (!def.steps || !def.steps.length) errors.push('Challenge "' + scene.challenge + '" has no practice steps.');
            if (!def.safety || !def.safety.length) errors.push('Challenge "' + scene.challenge + '" has no safety notes.');
            if (!def.introPlain) errors.push('Challenge "' + scene.challenge + '" has no introPlain.');
            (def.quotes || []).forEach((q, n) => { if (!q.plain) errors.push('Challenge "' + scene.challenge + '" quotation ' + (n + 1) + ' has no plain explanation.'); });
            (def.check || []).forEach((q, n) => {
              if (!q.options || q.answer == null || !q.options[q.answer]) errors.push('Challenge "' + scene.challenge + '" check question ' + (n + 1) + ' has no valid answer.');
            });
          } else if (def.type === 'quiz') {
            if (!def.tabs || !def.tabs.length) errors.push('Quiz "' + scene.challenge + '" names no sheet tabs.');
          } else errors.push('Challenge "' + scene.challenge + '" has unknown type "' + def.type + '".');
        }
      }
      if (scene.action) {
        const def = AC[scene.action];
        if (!def) errors.push(where + ': unknown action "' + scene.action + '".');
        else {
          if (scene.challenge) errors.push(where + ': a scene cannot hold both a challenge and an action.');
          if (scene.chapterEnd) errors.push(where + ': a chapter-end scene cannot hold an action.');
          (actionUse[scene.action] = actionUse[scene.action] || []).push(id);
          ['onWin', 'onLose', 'onWound'].forEach(k => checkEffShape(where + ' action ' + k, def[k]));
          if (!def.winText || !def.loseText) errors.push('Action "' + scene.action + '" needs winText and loseText.');
          const stakes = def.stakes || 'training';
          if (['training', 'wound', 'deadly'].indexOf(stakes) === -1) errors.push('Action "' + scene.action + '" has unknown stakes "' + stakes + '".');
          if (stakes !== 'training' && def.type !== 'bout') errors.push('Action "' + scene.action + '": only bouts can wound or kill.');
          if (stakes === 'wound') {
            if (!def.woundText) errors.push('Bout "' + scene.action + '" can wound but has no woundText.');
            if (!(def.onWound && (def.onWound.flags || []).indexOf('wounded') !== -1)) errors.push('Bout "' + scene.action + '" can wound but its onWound does not set the "wounded" flag.');
          }
          if (stakes === 'deadly' && !def.deathText) errors.push('Bout "' + scene.action + '" can kill but has no deathText.');
          // Plain English (Explain buttons) for the intro, the coaching and each ending.
          if (!def.introPlain) errors.push('Action "' + scene.action + '" has no introPlain.');
          Object.keys(def.coach || {}).forEach(k => { if (!(def.coachPlain || {})[k]) errors.push('Action "' + scene.action + '" coach line "' + k + '" has no coachPlain.'); });
          const ep = def.endPlain || {};
          ['win', 'lose'].concat(def.timeText ? ['time'] : [], stakes === 'wound' ? ['wound'] : [], stakes === 'deadly' ? ['death'] : [])
            .forEach(k => { if (!ep[k]) errors.push('Action "' + scene.action + '" has no endPlain.' + k + '.'); });
          if (def.type === 'bout') {
            ['cut', 'thrust', 'wait'].forEach(k => { if (!def.tells || !(def.tells[k] || []).length) errors.push('Bout "' + scene.action + '" has no tell for "' + k + '".'); });
            ['cut', 'thrust', 'ward', 'void'].forEach(k => { if (!def.moves || !def.moves[k]) errors.push('Bout "' + scene.action + '" has no move "' + k + '".'); });
            if (!(def.opponent && def.opponent.hp > 0)) errors.push('Bout "' + scene.action + '" has no opponent hit points.');
          } else if (def.type === 'chase') {
            (def.steps || []).forEach((st, n) => {
              const good = (st.options || []).filter(o => o.ok).length;
              if (good !== 1) errors.push('Chase "' + scene.action + '" moment ' + (n + 1) + ' needs exactly one right choice (has ' + good + ').');
            });
            if ((def.steps || []).length < def.startGap) errors.push('Chase "' + scene.action + '" is too short to be won.');
          } else errors.push('Action "' + scene.action + '" has unknown type "' + def.type + '".');
          // After the action, some choice must be open whether it was won or lost.
          ['won', 'lost'].concat(stakes === 'training' ? [] : ['wounded']).forEach(out => {
            const s = WS.newState('Check');
            WS.resolveAction(scene.action, def, out, s, VERSES);
            const fl = s.flags;
            const open = choices.filter(c => (!c.requires || ((c.requires.flags || []).every(f => fl[f]) && (c.requires.notFlags || []).every(f => !fl[f]))));
            if (!open.length) errors.push(where + ': no choice is open after the action is ' + out + '.');
          });
        }
      }
      // A timed scene falls back to one choice if the player is too slow: it must always be open.
      if (scene.timed) {
        const t = scene.timed, fb = choices[t.onTimeout];
        if (!(t.seconds > 0)) errors.push(where + ': timed needs seconds above 0.');
        if (!fb) errors.push(where + ': timed.onTimeout ' + t.onTimeout + ' is not a choice.');
        else if (fb.requires || fb.check) errors.push(where + ': the timed fallback choice must have no requirement and no check.');
        if (scene.action || scene.challenge) errors.push(where + ': a timed scene cannot also hold an action or challenge.');
      }
      if (scene.verse && !VERSES[scene.verse]) errors.push(where + ': unknown verse "' + scene.verse + '".');
      if (!Array.isArray(scene.characters)) warnings.push(where + ' has no characters list.');
      (scene.text || []).concat(scene.textAfter || []).forEach(p => { if (typeof p !== 'string') checkReqShape(where + ' text', p.if); });

      checkEffShape(where + ' (on entry)', scene.effects);
      (scene.effectsIf || []).forEach(e => { checkReqShape(where + ' effectsIf', e.if); checkEffShape(where + ' effectsIf', e.effects); });

      if (scene.chapterEnd) {
        if (choices.length) errors.push(where + ' is a chapter end but also has choices.');
      } else if (scene.gameEnd) {
        if (choices.length) errors.push(where + ' is a game ending but also has choices.');
      } else if (!choices.length) {
        errors.push(where + ' is a dead end: it has no choices and is not marked as a chapter end or game ending.');
      }

      choices.forEach((c, i) => {
        const cw = where + ' choice ' + (i + 1);
        if (!c.text) errors.push(cw + ' has no text.');
        if (!c.to) errors.push(cw + ' has no destination.');
        else if (!scenes[c.to]) errors.push(cw + ' links to missing scene "' + c.to + '".');
        checkReqShape(cw, c.requires);
        checkEffShape(cw, c.effects);
        if (c.check) {
          if (!c.check.stat || typeof c.check.need !== 'number') errors.push(cw + ': a check needs a stat and a number "need".');
          else if (WS.STATS.indexOf(c.check.stat) === -1) errors.push(cw + ': check on unknown stat "' + c.check.stat + '".');
          if (c.fail && c.fail.to && !scenes[c.fail.to]) errors.push(cw + ': its failed check links to missing scene "' + c.fail.to + '".');
          if (c.fail) checkEffShape(cw + ' (failed check)', c.fail.effects);
        }
      });
      if (choices.length && choices.every(c => c.requires) && !scene.action) {
        errors.push(where + ': every choice has a requirement, so a player could be stuck here.');
      }
      if (ch && scene.chapterEnd && !nextStart[ch.id]) info.push(where + ' ends the last chapter written so far.');
    });

    /* ---------- Challenge spacing: one HEMA practice and one quiz per chapter ---------- */
    Object.keys(challengeUse).forEach(cid => {
      if (challengeUse[cid].length > 1) warnings.push('Challenge "' + cid + '" is used in several scenes: ' + challengeUse[cid].join(', ') + '.');
    });
    chapters.forEach(ch => {
      ['hema', 'quiz'].forEach(type => {
        const used = Object.keys(challengeUse).filter(cid => CH[cid] && CH[cid].type === type &&
          challengeUse[cid].some(sid => scenes[sid].ch.id === ch.id));
        if (!used.length) errors.push('Chapter ' + ch.id + ' has no ' + (type === 'hema' ? 'HEMA practice' : 'knowledge quiz') + '.');
      });
    });

    /* ---------- Reachability (ignoring requirements) ---------- */
    function successors(id) {
      const s = scenes[id];
      if (!s) return [];
      const out = [].concat(...(s.scene.choices || []).map(c => [c.to].concat(c.fail && c.fail.to ? [c.fail.to] : []))).filter(t => scenes[t]);
      if (s.scene.chapterEnd && nextStart[s.ch.id] && scenes[nextStart[s.ch.id]]) out.push(nextStart[s.ch.id]);
      return out;
    }
    const first = chapters[0].start;
    const reached = {};
    const queue = scenes[first] ? [first] : [];
    while (queue.length) {
      const id = queue.shift();
      if (reached[id]) continue;
      reached[id] = true;
      successors(id).forEach(n => { if (!reached[n]) queue.push(n); });
    }
    Object.keys(scenes).forEach(id => {
      if (!reached[id]) errors.push('Scene "' + id + '" is unreachable from the start of the game.');
    });

    /* ---------- Dead characters reappearing (static) ---------- */
    function forwardFrom(startIds) {
      const seen = {};
      const q = startIds.slice();
      while (q.length) {
        const id = q.shift();
        if (seen[id] || !scenes[id]) continue;
        seen[id] = true;
        successors(id).forEach(n => q.push(n));
      }
      return Object.keys(seen);
    }
    function reportReappear(killer, who, startIds) {
      forwardFrom(startIds).forEach(id => {
        if ((scenes[id].scene.characters || []).indexOf(who) !== -1) {
          errors.push('Character "' + who + '" dies at ' + killer + ' but can appear again in scene "' + id + '".');
        }
      });
    }
    Object.keys(scenes).forEach(id => {
      const sc = scenes[id].scene;
      const sceneKills = ((sc.effects && sc.effects.kill) || []).concat(...(sc.effectsIf || []).map(e => (e.effects && e.effects.kill) || []));
      sceneKills.forEach(who => reportReappear('scene "' + id + '"', who, successors(id)));
      (sc.choices || []).forEach((c, i) => {
        ((c.effects && c.effects.kill) || []).forEach(who => {
          if (scenes[c.to]) reportReappear('scene "' + id + '" choice ' + (i + 1), who, [c.to]);
        });
      });
    });

    /* ---------- Simulated playthroughs with the real rules ---------- */
    const visited = {};
    const endings = {};
    const deadReported = {};
    const challengeSeen = {};
    let stuck = 0;
    const checkStats = { pass: 0, fail: 0 };
    let seed = 12345;
    const rand = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; };

    for (let run = 0; run < runs && scenes[first]; run++) {
      const s = WS.newState('Tester');
      let id = first;
      const path = [];
      for (let step = 0; step < 1000; step++) {
        const entry = scenes[id];
        s.chapter = entry.ch.id;
        s.scene = id;
        path.push(id);
        visited[id] = true;
        (entry.scene.characters || []).forEach(who => {
          const key = who + '@' + id;
          if (s.dead.indexOf(who) !== -1 && !deadReported[key]) {
            deadReported[key] = true;
            errors.push('Playthrough: dead character "' + who + '" appears in scene "' + id + '". Path: ' + path.join(' > '));
          }
        });
        if (!s.seen[id]) { s.seen[id] = true; WS.enterScene(entry.scene, s, VERSES); }
        if (entry.scene.challenge && CH[entry.scene.challenge]) {
          const outcomes = ['passed', 'failed', 'skipped'];
          WS.resolveChallenge(entry.scene.challenge, CH[entry.scene.challenge], outcomes[Math.floor(rand() * 3)], s, VERSES);
          challengeSeen[entry.scene.challenge] = true;
        }
        if (entry.scene.action && AC[entry.scene.action]) {
          // Death is never resolved (the player must fight again), so it never ends a playthrough.
          const acDef = AC[entry.scene.action];
          const outs = (acDef.stakes || 'training') === 'training' ? ['won', 'lost'] : ['won', 'lost', 'wounded'];
          WS.resolveAction(entry.scene.action, acDef, outs[Math.floor(rand() * outs.length)], s, VERSES);
        }

        if (entry.scene.chapterEnd || entry.scene.gameEnd) {
          const next = entry.scene.chapterEnd && nextStart[entry.ch.id];
          if (next && scenes[next]) { id = next; continue; }
          endings[id] = (endings[id] || 0) + 1;
          break;
        }
        const open = (entry.scene.choices || []).filter(c => WS.checkReq(c.requires, s, VERSES).ok && scenes[c.to]);
        if (!open.length) {
          stuck++;
          if (stuck <= 5) errors.push('Playthrough got stuck at scene "' + id + '" with no available choice. Path: ' + path.join(' > '));
          break;
        }
        const pick = open[Math.floor(rand() * open.length)];
        // Peril checks are decided by the real rules: pass or fail by the player's stats.
        const outcome = WS.choiceOutcome ? WS.choiceOutcome(pick, s) : { to: pick.to, effects: pick.effects, passed: null };
        if (outcome.passed !== null) checkStats[outcome.passed ? 'pass' : 'fail']++;
        WS.applyEffects(outcome.effects, s, VERSES);
        id = outcome.to;
        if (step === 999) errors.push('Playthrough did not finish after 1000 steps (a loop?). Path ends: ' + path.slice(-10).join(' > '));
      }
    }
    if (stuck > 5) errors.push('...and ' + (stuck - 5) + ' more stuck playthroughs.');
    if (checkStats.pass + checkStats.fail) info.push('Peril checks in playthroughs: ' + checkStats.pass + ' passed, ' + checkStats.fail + ' failed.');
    Object.keys(scenes).forEach(id => {
      if (reached[id] && !visited[id]) warnings.push('Scene "' + id + '" was never reached in ' + runs + ' random playthroughs; its requirements may be impossible to meet.');
    });
    Object.keys(challengeUse).forEach(cid => {
      if (!challengeSeen[cid]) errors.push('Challenge "' + cid + '" was never reached in ' + runs + ' playthroughs.');
    });
    /* Bouts: a player who reads every tell should usually win; one who swings at random should usually lose. */
    Object.keys(actionUse).forEach(aid => {
      const def = AC[aid];
      if (def.type !== 'bout' || !WS.boutExchange) return;
      const best = { cut: 'thrust', thrust: 'ward', wait: 'cut' };
      const moves = ['cut', 'thrust', 'ward', 'void'];
      // style: 'reader' answers every tell, 'random' swings at random, 'warder' only wards.
      // Mirrors js/engine.js: each ward in a row makes a feint likelier (0.2 each, up to 0.6).
      function fight(style) {
        let wins = 0;
        for (let n = 0; n < 400; n++) {
          let hp = WS.boutPlayerHp(def, { stats: { courage: 1 } }), op = def.opponent.hp, round = 0, wards = 0, ground = def.ground || null;
          const max = hp;
          while (hp > 0 && op > 0 && round < (def.maxRounds || 14)) {
            let r = rand() * Object.keys(def.mix).reduce((a, k) => a + def.mix[k], 0), intent = 'wait';
            for (const k of Object.keys(def.mix)) { r -= def.mix[k]; if (r < 0) { intent = k; break; } }
            const chance = WS.boutFeintChance(def, round, wards);
            const feint = intent !== 'wait' && rand() < chance;
            const shown = feint ? (intent === 'cut' ? 'thrust' : 'cut') : intent;
            const open = def.ground && ground === 0 ? moves.filter(m => m !== 'void') : moves;
            const move = style === 'reader' ? best[shown] : style === 'warder' ? 'ward' : open[Math.floor(rand() * open.length)];
            ground = WS.boutGround(def, ground, move);
            const res = WS.boutExchange(intent, move, { feint, table: def.table });
            wards = move === 'ward' ? wards + 1 : 0;
            hp = Math.min(max, hp - res.hp + res.heal); op -= res.op; round++;
          }
          if (op <= 0 || (hp > 0 && hp > op)) wins++;
        }
        return Math.round(wins / 4);
      }
      const good = fight('reader'), poor = fight('random'), warder = fight('warder');
      info.push('Bout "' + aid + '": a player who reads every tell wins ' + good + '%; random swings win ' + poor + '%; warding every round wins ' + warder + '% (Courage 1).');
      if (good < 70) warnings.push('Bout "' + aid + '" may be too hard: a careful player wins only ' + good + '%.');
      if (poor > 50) warnings.push('Bout "' + aid + '" may be too easy: random swings win ' + poor + '%.');
      if (warder > 50) warnings.push('Bout "' + aid + '" can be won by warding every round (' + warder + '%).');
    });
    info.push('Action scenes: ' + Object.keys(actionUse).map(aid => aid + ' in ' + actionUse[aid].join(', ')).join('; '));
    info.push('Challenges: ' + Object.keys(challengeUse).map(cid => cid + ' in ' + challengeUse[cid].join(', ')).join('; '));
    info.push(runs + ' random playthroughs finished at: ' + Object.keys(endings).map(k => k + ' (' + endings[k] + ')').join(', '));

    /* ---------- Locked choices that no playthrough could ever open ---------- */
    // (Covered by the "never reached" warning above for scene destinations.)

    /* ---------- Plain-English explanations (story/plainN.js) ---------- */
    if (opts.plain) {
      let missing = 0;
      let counted = 0;
      chapters.forEach(ch => Object.keys(ch.scenes).forEach(id => {
        const sc = ch.scenes[id];
        const pl = opts.plain[id];
        ['text', 'textAfter'].forEach(f => {
          const n = (sc[f] || []).length;
          if (!n) return;
          const p = pl && pl[f];
          if (!p) { missing++; errors.push('Plain English: scene "' + id + '" has no ' + f + ' explanations.'); return; }
          if (p.length !== n) errors.push('Plain English: scene "' + id + '" ' + f + ' has ' + n + ' paragraphs but ' + p.length + ' explanations. Keep story/plainN.js in step with the story.');
          counted += p.filter(Boolean).length;
        });
      }));
      // Chapter introductions: PLAIN['intro_' + chapter id], one entry per paragraph.
      chapters.forEach(ch => {
        if (!ch.intro) return;
        if (!ch.intro.title || !ch.intro.when || !(ch.intro.text || []).length) errors.push('Chapter ' + ch.id + ': the introduction needs when, title and text.');
        const fg = ch.intro.figure;
        if (fg && (opts.figures && !opts.figures[fg.id] || !(fg.after >= 0 && fg.after < (ch.intro.text || []).length))) errors.push('Chapter ' + ch.id + ': the introduction\'s figure "' + fg.id + '" is unknown or placed after a paragraph that does not exist.');
        const p = opts.plain['intro_' + ch.id] && opts.plain['intro_' + ch.id].text;
        const n = (ch.intro.text || []).length;
        if (!p) errors.push('Plain English: chapter ' + ch.id + '\'s introduction has no explanations.');
        else if (p.length !== n) errors.push('Plain English: chapter ' + ch.id + '\'s introduction has ' + n + ' paragraphs but ' + p.length + ' explanations.');
        else counted += p.filter(Boolean).length;
      });
      Object.keys(opts.plain).forEach(id => {
        const m = /^intro_(\d+)$/.exec(id);
        if (m ? !chapters.some(ch => String(ch.id) === m[1] && ch.intro) : !scenes[id]) errors.push('Plain English: "' + id + '" is not a scene or chapter introduction.');
      });
      Object.keys(VERSES).forEach(k => { if (!VERSES[k].plain) warnings.push('Verse ' + k + ' has no plain explanation.'); });
      info.push('Plain English: ' + counted + ' paragraph explanations' + (missing ? '' : ', every scene covered') + '.');
    }

    /* ---------- Quiz question builder ---------- */
    if (WS.buildQuizQuestion) {
      const checkQ = (q, label) => {
        const uniq = q.options.filter((o, i) => q.options.indexOf(o) === i);
        if (q.options.indexOf(q.answer) === -1) errors.push('Quiz ' + label + ': the right answer is not among the options.');
        if (uniq.length !== q.options.length) errors.push('Quiz ' + label + ': duplicate options.');
        if (q.options.length < 2) errors.push('Quiz ' + label + ': fewer than 2 options.');
        if (q.kind === 'blank' && q.passage.indexOf('_____') === -1) errors.push('Quiz ' + label + ': no blank in the passage.');
      };
      const verseRows = Object.keys(VERSES).map(k => ({ question: VERSES[k].ref, answer: VERSES[k].text.replace(/_/g, ''), reference: VERSES[k].ref }));
      verseRows.forEach(r => checkQ(WS.buildQuizQuestion(r, 'Scripture Memory', verseRows), 'verse ' + r.question));
      const sample = [
        { question: 'Q1', answer: 'Ref 1:1 — And the light shineth in darkness', blank: 'darkness', wrong1: 'shadow', wrong2: 'night', wrong3: 'gloom' },
        { question: 'Q2', answer: 'Ref 2:2 — The Word was made flesh', blank: 'flesh', wrong1: 'Word', wrong2: 'man' }
      ];
      sample.forEach(r => checkQ(WS.buildQuizQuestion(r, 'Scripture Memory', sample.concat(verseRows)), 'sample ' + r.question));
      const q2 = WS.buildQuizQuestion(sample[1], 'Scripture Memory', sample.concat(verseRows));
      if (q2.options.indexOf('Word') !== -1) errors.push('Quiz: a wrong word that appears in the verse was offered.');
      const hist = [
        { question: 'H1', answer: '"In 1492, Columbus sailed the ocean blue."', wrong1: '"In 1592, Columbus sailed the ocean blue."', wrong2: 'x', wrong3: 'y' },
        { question: 'H2', answer: '1066 AD' }, { question: 'H3', answer: '1517 AD' }, { question: 'H4', answer: '1382 AD' }
      ];
      hist.forEach(r => checkQ(WS.buildQuizQuestion(r, 'History', hist), 'history ' + r.question));
      info.push('Quiz builder checked on ' + (verseRows.length + sample.length + hist.length) + ' rows.');
    }

    /* ---------- Flag ledger: every flag read must be set somewhere ---------- */
    const setFlags = {}, readFlags = {}, jkeys = {};
    const walk = (o, inEffects) => {
      if (!o || typeof o !== 'object') return;
      if (Array.isArray(o)) { o.forEach(x => walk(x, inEffects)); return; }
      Object.keys(o).forEach(k => {
        const v = o[k];
        if ((k === 'flags') && Array.isArray(v)) v.forEach(f => { (inEffects ? setFlags : readFlags)[f] = 1; });
        else if (k === 'notFlags' && Array.isArray(v)) v.forEach(f => { readFlags[f] = 1; });
        else if (k === 'key' && typeof v === 'string') jkeys[v] = 1;
        else walk(v, k === 'effects' || k === 'onPass' || k === 'onFail' || k === 'onSkip' || k === 'onWin' || k === 'onLose' || k === 'onWound' ? true :
          (k === 'requires' || k === 'if') ? false : inEffects);
      });
    };
    Object.keys(scenes).forEach(id => walk(scenes[id].scene, false));
    Object.keys(opts.challenges || {}).forEach(id => walk(opts.challenges[id], false));
    Object.keys(opts.actions || {}).forEach(id => walk(opts.actions[id], false));
    Object.keys(readFlags).forEach(f => { if (!setFlags[f]) errors.push('Flag "' + f + '" is checked but never set (a typo?).'); });
    const unread = Object.keys(setFlags).filter(f => !readFlags[f]);
    if (unread.length) info.push('Flags set but not yet used (pay-offs still owed): ' + unread.join(', ') + '.');

    /* ---------- Learning content (js/review.js) ---------- */
    const REV = opts.review;
    if (REV) {
      const ids = {};
      REV.items.forEach(it => {
        if (ids[it.id]) errors.push('Review item id "' + it.id + '" is used twice.');
        ids[it.id] = 1;
        if (!jkeys[it.journal]) errors.push('Review item ' + it.id + ' needs journal entry "' + it.journal + '", which no scene gives.');
        const opts4 = [it.answer].concat(it.wrongs || []);
        if (opts4.length < 3) errors.push('Review item ' + it.id + ' has fewer than 2 wrong answers.');
        if (opts4.some((o, i) => opts4.indexOf(o) !== i)) errors.push('Review item ' + it.id + ' repeats an option.');
        if (!it.explain) warnings.push('Review item ' + it.id + ' has no explanation.');
      });
      Object.keys(REV.recall || {}).forEach(sc => {
        const r = REV.recall[sc];
        if (!scenes[sc]) errors.push('Recall question for unknown scene "' + sc + '".');
        if (r.verse && !VERSES[r.verse]) errors.push('Recall in ' + sc + ' uses unknown verse "' + r.verse + '".');
        if (!r.verse && (!r.q || !r.answer || !r.wrongs || r.wrongs.length < 2)) errors.push('Recall in ' + sc + ' needs q, answer and 2+ wrongs.');
        if (r.needs && r.needs.journal && !jkeys[r.needs.journal]) errors.push('Recall in ' + sc + ' needs unknown journal entry "' + r.needs.journal + '".');
        if (scenes[sc] && (scenes[sc].scene.challenge || scenes[sc].scene.chapterEnd)) errors.push('Recall in ' + sc + ': that scene has a challenge or ends a chapter.');
      });
      Object.keys(REV.think || {}).forEach(sc => { if (!scenes[sc]) errors.push('"Think about it" for unknown scene "' + sc + '".'); });
      Object.keys(REV.chapters || {}).forEach(n => {
        const c = REV.chapters[n];
        (c.deeds || []).forEach(d => { if (!setFlags[d.flag]) errors.push('Deed "' + d.text + '" uses flag "' + d.flag + '", which is never set.'); });
        const ords = (c.timeline || []).map(e => e.order);
        if (ords.some((o, i) => ords.indexOf(o) !== i)) errors.push('Chapter ' + n + ' timeline has two events with the same order.');
      });
      info.push('Learning content: ' + REV.items.length + ' review questions, ' + Object.keys(REV.recall || {}).length + ' in-story recall questions, ' +
        Object.keys(REV.think || {}).length + ' "Think about it" prompts.');
    }

    /* ---------- Lesson figures ---------- */
    if (opts.figures) {
      let nFig = 0;
      Object.keys(opts.challenges || {}).forEach(id => {
        (opts.challenges[id].steps || []).forEach(st => (st.figures || []).forEach(f => {
          nFig++;
          if (!opts.figures[f]) errors.push('Lesson ' + id + ', step "' + st.title + '": unknown figure "' + f + '".');
        }));
      });
      Object.keys(opts.figures).forEach(f => {
        const fig = opts.figures[f];
        if (!fig.svg || fig.svg.indexOf('<svg') !== 0 || fig.svg.indexOf('aria-label="') === -1) errors.push('Figure ' + f + ' is not a labelled SVG.');
        if (/NaN|undefined/.test(fig.svg)) errors.push('Figure ' + f + ' has a broken number in it.');
      });
      info.push('Lesson figures: ' + nFig + ' shown in lesson steps.');
    }

    /* ---------- The Lamp, the witnesses and fair scoring (js/lamps.js) ---------- */
    const LP = opts.lamps;
    if (!LP) errors.push('js/lamps.js did not load (a syntax error?), so its checks could not run.');
    else {
      LP.lamps.forEach(l => l.deeds.forEach(d => {
        if (!setFlags[d.flag]) errors.push('Lamp "' + l.name + '" uses flag "' + d.flag + '", which is never set.');
        if (d.seen && !scenes[d.seen]) errors.push('Lamp "' + l.name + '" waits for unknown scene "' + d.seen + '".');
        if (/pray|newHeart/i.test(d.flag)) errors.push('Lamp "' + l.name + '" is lit by "' + d.flag + '": prayer and conversion are never scored.');
      }));
      LP.witnesses.forEach(w => {
        if (!jkeys[w.journal]) errors.push('Witness "' + w.name + '" needs journal entry "' + w.journal + '", which no scene gives.');
        if (!w.cost || !w.gave) errors.push('Witness "' + w.name + '" needs both cost and gave.');
      });
      const blank = WS.newState('Lamp');
      if (LP.litIds(blank).length) errors.push('A new game starts with a lamp already lit.');
      info.push('The Lamp: ' + LP.lamps.map(l => l.name + ' (' + l.deeds.length + ' deeds)').join(', ') + '; ' + LP.witnesses.length + ' witnesses.');
    }
    if (REV) Object.keys(REV.chapters || {}).forEach(n => {
      const c = REV.chapters[n];
      (c.costs || []).forEach(d => { if (!setFlags[d.flag] && !setFlags.wounded) errors.push('Cost "' + d.text + '" uses flag "' + d.flag + '", which is never set.'); });
      if (!c.grew || !c.grew.fact || !c.grew.bible || !c.grew.interpretation) errors.push('Chapter ' + n + ' needs "grew" with fact, bible and interpretation.');
      if (!c.family) errors.push('Chapter ' + n + ' needs a family question.');
    });
    // Conversion, prayer and quiz knowledge never earn points; dodging, slander, plunder and lies never raise any.
    const UNSCORED = ['newHeart', 'prayedHartleys'], WRONG = ['debateDodge', 'setLibel', 'flatteredTutor', 'plunderedLacey'];
    Object.keys(scenes).forEach(id => (scenes[id].scene.choices || []).forEach((c, i) => {
      const e = c.effects || {}, f = e.flags || [], st = e.stats || {};
      if (f.some(x => UNSCORED.indexOf(x) !== -1) && Object.keys(st).length) errors.push('Scene "' + id + '" choice ' + (i + 1) + ' gives points for conversion or prayer.');
      if (f.some(x => WRONG.indexOf(x) !== -1) && Object.keys(st).some(k => st[k] > 0)) errors.push('Scene "' + id + '" choice ' + (i + 1) + ' rewards a wrong.');
    }));
    Object.keys(CH).forEach(cid => { if (CH[cid].type === 'quiz' && CH[cid].onPass && CH[cid].onPass.stats) errors.push('Quiz "' + cid + '" raises a character score: knowledge is counted separately.'); });

    /* ---------- Save repair ---------- */
    if (WS.migrate) {
      const first = chapters[0];
      const exists = (c, id) => !!(id && chapters.some(ch => ch.id === c && ch.scenes[id]));
      const start = c => { const ch = chapters.find(x => x.id === c); return ch ? ch.start : null; };
      const old = { v: 0, name: 'Old', chapter: first.id, scene: 'no_such_scene', stats: { faith: 3 } };
      const m = WS.migrate(old, exists, start);
      if (!m || m.scene !== first.start || !Array.isArray(m.verses) || !m.seen || !m.done || m.v !== WS.SAVE_VERSION || m.stats.courage === undefined) {
        errors.push('Save repair: an old save with missing fields was not repaired properly.');
      }
      if (WS.migrate(null) !== null || WS.migrate('x') !== null) errors.push('Save repair: a non-save was accepted.');
      // A save round trip keeps everything.
      const s = WS.newState('Test'); s.chapter = first.id; s.scene = first.start;
      const back = WS.migrate(JSON.parse(JSON.stringify(s)), exists, start);
      if (JSON.stringify(back) !== JSON.stringify(s)) errors.push('Save repair: a current save changed on loading.');
      // The per-chapter gain cap.
      const g = WS.newState('Cap'); g.chapter = 1;
      for (let k = 0; k < 6; k++) WS.applyEffects({ stats: { courage: 1 } }, g);
      if (g.stats.courage !== 1 + WS.CHAPTER_GAIN_CAP) errors.push('Stat cap: courage rose by more than ' + WS.CHAPTER_GAIN_CAP + ' in one chapter.');
      // A loss gives back room under the cap, so doing right after a fall still counts.
      WS.applyEffects({ stats: { courage: -1 } }, g); WS.applyEffects({ stats: { courage: 1 } }, g);
      if (g.stats.courage !== 1 + WS.CHAPTER_GAIN_CAP) errors.push('Stat cap: a loss could not be made good in the same chapter.');
      // A failed challenge can later be passed; a passed one cannot be undone.
      const d = { type: 'quiz', onPass: { flags: ['p'] }, onFail: { flags: ['f'] } };
      const c = WS.newState('Retry');
      WS.resolveChallenge('x', d, 'failed', c); WS.resolveChallenge('x', d, 'passed', c); WS.resolveChallenge('x', d, 'failed', c);
      if (c.done.x !== 'passed' || !c.flags.p) errors.push('Challenge retry: a later pass did not replace a fail, or a pass was undone.');
    }

    return { errors, warnings, info };
  }

  root.runStoryChecks = runChecks;

  /* ---------- Node entry point ---------- */
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = runChecks;
    if (typeof require !== 'undefined' && require.main === module) {
      const fs = require('fs');
      const path = require('path');
      const vm = require('vm');
      const base = path.join(__dirname, '..');
      const html = fs.readFileSync(path.join(base, 'index.html'), 'utf8');
      const srcs = Array.from(html.matchAll(/<script src="([^"]+)"><\/script>/g)).map(m => m[1].split('?')[0]);   // drop the ?v= version tag
      const ctx = { console };
      ctx.window = ctx;
      ctx.globalThis = ctx;
      vm.createContext(ctx);
      srcs.filter(s => s.indexOf('engine.js') === -1).forEach(src => {
        vm.runInContext(fs.readFileSync(path.join(base, src), 'utf8'), ctx, { filename: src });
      });

      const problems = [];
      // Every story/chapterN.js file must be loaded by index.html.
      fs.readdirSync(path.join(base, 'story')).filter(f => /^(chapter|plain)\d+\.js$/.test(f)).forEach(f => {
        if (srcs.indexOf('story/' + f) === -1) problems.push('story/' + f + ' exists but index.html does not load it.');
      });
      // tests/run.html must load the same story files.
      const runHtml = fs.readFileSync(path.join(base, 'tests', 'run.html'), 'utf8');
      srcs.filter(s => s.indexOf('story/') === 0).forEach(s => {
        if (runHtml.indexOf('../' + s) === -1) problems.push('tests/run.html does not load ' + s + '.');
      });

      const result = runChecks(ctx.STORY_CHAPTERS || [], ctx.VERSES || {}, ctx.WS, { challenges: ctx.CHALLENGES || {}, actions: ctx.ACTIONS || {}, say: ctx.ACTION_SAY, sayPlain: ctx.ACTION_SAY_PLAIN, plain: ctx.PLAIN, review: ctx.REVIEW, lamps: ctx.LAMPS, figures: ctx.FIGURES });
      result.errors = problems.concat(result.errors);
      result.info.forEach(m => console.log('  ' + m));
      result.warnings.forEach(m => console.log('WARNING: ' + m));
      result.errors.forEach(m => console.log('ERROR: ' + m));
      console.log(result.errors.length ? '\nFAILED with ' + result.errors.length + ' error(s).' : '\nPASSED: no errors.');
      process.exitCode = result.errors.length ? 1 : 0;
    }
  }
})(typeof window !== 'undefined' ? window : globalThis);
