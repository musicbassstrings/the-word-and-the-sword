/* Browser engine: screens, scene rendering, panels, save and load.
   Story content lives in story/chapterN.js; game rules live in js/rules.js. */
(function () {
  'use strict';

  const WS = window.WS;
  const VERSES = window.VERSES || {};
  const CHALLENGES = window.CHALLENGES || {};
  const ACTIONS = window.ACTIONS || {};
  const ACTION_SAY = window.ACTION_SAY || {};
  const FIGURES = window.FIGURES || {};   // lesson drawings (js/figures.js)
  const SHEET = window.SHEET;
  const REVIEW = window.REVIEW || { items: [], recall: {}, think: {}, chapters: {} };
  const LAMPS = window.LAMPS;             // the Lamp and the Witnesses (js/lamps.js)
  const CHAPTERS = {};
  (window.STORY_CHAPTERS || []).forEach(c => { CHAPTERS[c.id] = c; });

  const AUTO_KEY = 'wordsword.autosave.v1';
  const SAVE_KEY = 'wordsword.save.v1';       // the single manual save of older versions; moved into SPOTS_KEY
  const SPOTS_KEY = 'wordsword.spots.v1';     // saved spots: [{ id, at, game }], newest first
  const UNDO_KEY = 'wordsword.undo.v1';       // { at, game }: the game that was replaced by the last load
  const PREF_KEY = 'wordsword.prefs.v1';
  const REVIEW_KEY = 'wordsword.review.v1';   // spaced review: { itemId: box 0-4 }

  // Original artwork: a lantern shining over an open Bible (Psalm 119:105).
  const EMBLEM = '<svg class="emblem" viewBox="0 0 120 120" role="img" aria-label="A lantern shining over an open Bible">' +
    '<circle class="glow" cx="60" cy="44" r="30"/>' +
    '<g fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">' +
    '<circle cx="60" cy="12" r="5"/><path d="M46 26 L60 17 L74 26 Z"/>' +
    '<rect x="46" y="26" width="28" height="36" rx="2"/><path d="M51 26V62M69 26V62"/>' +
    '<path d="M43 62H77L73 68H47Z"/>' +
    '<path d="M60 84C50 78 34 77 18 80V108C34 105 50 106 60 112C70 106 86 105 102 108V80C86 77 70 78 60 84Z"/>' +
    '<path d="M60 84V112"/>' +
    '<path stroke-width="1.5" d="M26 88C36 86 46 87 53 90M26 96C36 94 46 95 53 98M67 90C74 87 84 86 94 88M67 98C74 95 84 94 94 96"/></g>' +
    '<path class="flame" d="M60 35C55 43 56 51 60 54C64 51 65 43 60 35Z"/></svg>';

  const app = document.getElementById('app');
  const topbar = document.getElementById('topbar');
  const panel = document.getElementById('panel');
  const panelBody = document.getElementById('panel-body');
  const toastBox = document.getElementById('toasts');

  let S = null;            // current game state
  let lastFocus = null;    // element to refocus when a panel closes
  let pageScrollY = 0;     // where the page was when a panel opened
  let pending = [];        // messages from a choice, shown with the next scene's
  let warnedStorage = false;
  let renderedAt = 0;      // time of the last render, to ignore a double tap

  // Ignore a click that lands within 350 ms of a redraw (a double tap on the previous button).
  function tooSoon() { return Date.now() - renderedAt < 350; }

  /* ---------- Storage (always wrapped: private browsing or full storage must not crash the game) ---------- */
  function lsGet(key) {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch (e) { return null; }
  }
  function lsSet(key, value) {
    try { window.localStorage.setItem(key, JSON.stringify(value)); return true; }
    catch (e) { return false; }
  }
  function lsDel(key) {
    try { window.localStorage.removeItem(key); } catch (e) { /* ignore */ }
  }
  function sceneExists(ch, id) { return !!(CHAPTERS[ch] && id && CHAPTERS[ch].scenes[id]); }
  function chapterStart(ch) { return CHAPTERS[ch] ? CHAPTERS[ch].start : null; }
  /* A repaired copy of a save (older versions and missing fields are filled in), or null. */
  function repairSave(o) {
    if (!o || typeof o !== 'object') return null;
    let copy;
    try { copy = JSON.parse(JSON.stringify(o)); } catch (e) { return null; }
    const r = WS.migrate(copy, sceneExists, chapterStart);
    return r && sceneExists(r.chapter, r.scene) ? r : null;
  }
  function validSave(o) { return !!repairSave(o); }
  function autosave() {
    const ok = lsSet(AUTO_KEY, S);
    if (!ok && !warnedStorage) {
      warnedStorage = true;
      toast(['Autosave is not working in this browser. Use a normal (not private) window to keep your progress.']);
    }
    return ok;
  }

  /* ---------- Text helpers ---------- */
  function esc(str) {
    return String(str).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  function fmt(str) {
    return esc(WS.fill(str, S)).replace(/\*([^*]+)\*/g, '<em>$1</em>');
  }
  function verseHtml(id) {
    const v = VERSES[id];
    if (!v) return '';
    const text = esc(v.text).replace(/_([^_]+)_/g, '<i>$1</i>');
    return '<blockquote class="verse"><p>' + text + '</p><cite>' + esc(v.ref) + ' &middot; ' + esc(v.edition) + '</cite></blockquote>';
  }
  /* Paragraphs, each with an optional plain-English explanation (story/plainN.js). */
  function paras(arr, plainArr) {
    const showAll = !!(lsGet(PREF_KEY) || {}).plainAll;
    let html = '';
    (arr || []).forEach((p, i) => {
      if (typeof p !== 'string' && !WS.checkReq(p.if, S, VERSES).ok) return;
      const text = typeof p === 'string' ? p : p.text;
      const plain = plainArr && plainArr[i];
      html += '<p>' + fmt(text) + '</p>';
      if (plain) html += plainHtml(fmt(plain), showAll);
    });
    return html;
  }
  function plainHtml(innerHtml, open, label) {
    return '<div class="plain-wrap">' +
      '<button type="button" class="explain-btn" aria-expanded="' + (open ? 'true' : 'false') + '">' +
        (open ? 'Hide explanation' : (label || 'Explain')) + '</button>' +
      '<div class="plain"' + (open ? '' : ' hidden') + '><span class="plain-label">In plain words:</span> ' + innerHtml + '</div>' +
    '</div>';
  }
  // One listener for every Explain button.
  document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('.explain-btn');
    if (!b) return;
    const box = b.nextElementSibling;
    const open = box.hidden;
    box.hidden = !open;
    b.setAttribute('aria-expanded', open ? 'true' : 'false');
    b.textContent = open ? 'Hide explanation' : (b.dataset.label || 'Explain');
  });

  function plainFor(sceneId, field) {
    const p = window.PLAIN && window.PLAIN[sceneId];
    return p ? p[field] : null;
  }
  // An Explain button for one piece of text on a fight, chase or practice screen ('' if none).
  function explainHtml(plain) {
    return plain ? plainHtml(fmt(plain), !!(lsGet(PREF_KEY) || {}).plainAll) : '';
  }
  // The rules note shown at the start of every bout, in plain words.
  const BOUT_RULES_PLAIN = 'Each round, look at how he is standing to guess what he will do, then pick a move. A big swing is slow, so beat it with a quick jab (a thrust) before it lands: that is what "in his time" means. A jab is fast, so block it (ward it) and then hit back. If he just waits, knock his weapon aside with a strike, or step back out of reach to get your breath back. Be careful: if you block every round, he will start to fake (a "feint" is a pretend attack that turns into a different one). "Wind" is your breath and strength, like hit points in other games. Each hit costs some, and whoever runs out first loses.';
  // A verse's meaning in plain words. Not a Bible translation, and labelled so.
  function versePlainHtml(id) {
    const v = VERSES[id];
    if (!v || !v.plain) return '';
    const showAll = !!(lsGet(PREF_KEY) || {}).plainAll;
    return plainHtml(esc(v.plain) + ' <span class="small-note">(A simple explanation, not a Bible translation.)</span>', showAll, 'What does this verse mean?')
      .replace('class="explain-btn"', 'class="explain-btn" data-label="What does this verse mean?"');
  }

  /* ---------- Toasts ---------- */
  const isUp = m => / \+\d+$|^(Verse learned|Received|Remembered|Lamp lit|The Heart is lit)|a closer friend$|trust you more$/.test(m);
  const isDown = m => / -\d+$|^Lost|more distant$|trust you less$/.test(m);
  function toast(msgs) {
    (msgs || []).forEach((m, i) => {
      setTimeout(() => {
        const t = document.createElement('div');
        t.className = 'toast';
        t.textContent = m;
        if (isUp(m)) t.classList.add('up');
        else if (isDown(m)) t.classList.add('down');
        toastBox.appendChild(t);
        requestAnimationFrame(() => t.classList.add('show'));
        setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 300); }, 4500);
      }, i * 400);
    });
  }

  /* ---------- Preferences ---------- */
  function applyPrefs() {
    const p = lsGet(PREF_KEY) || {};
    // On the root element, so every rem size grows with it.
    document.documentElement.classList.toggle('large-text', !!p.large);
  }
  function togglePlainAll() {
    const p = lsGet(PREF_KEY) || {};
    p.plainAll = !p.plainAll;
    lsSet(PREF_KEY, p);
    // Open or close the explanations already on the page (no re-render, so a challenge in progress is kept).
    app.querySelectorAll('.explain-btn').forEach(b => {
      const box = b.nextElementSibling;
      box.hidden = !p.plainAll;
      b.setAttribute('aria-expanded', p.plainAll ? 'true' : 'false');
      b.textContent = p.plainAll ? 'Hide explanation' : (b.dataset.label || 'Explain');
    });
  }
  function toggleLargeText() {
    const p = lsGet(PREF_KEY) || {};
    p.large = !p.large;
    lsSet(PREF_KEY, p);
    applyPrefs();
  }

  /* ---------- Screens ---------- */
  function showTitle() {
    S = null;
    topbar.hidden = true;
    closePanel();
    const auto = repairSave(lsGet(AUTO_KEY));
    importOldSlot();
    app.innerHTML =
      '<section class="title-screen">' +
        EMBLEM +
        '<h1>The Word and the Sword</h1>' +
        '<p class="sub">An interactive historical fiction of the British Civil Wars, 1640–1651</p>' +
        verseHtml('ps119_105') +
        '<div class="stack" id="title-buttons"></div>' +
        '<p class="small-print">Progress saves automatically in this browser. To keep several spots in the story, or carry your game to another device, use Save and load.</p>' +
      '</section>';
    const box = document.getElementById('title-buttons');
    if (auto) {
      addButton(box, 'Continue (' + auto.name + ', ' + sceneLabel(auto) + ')', () => loadState(auto));
    }
    addButton(box, 'New game', showNameEntry, auto ? 'secondary' : '');
    addButton(box, 'Save and load', openSaves, 'secondary');
    const first = box.querySelector('button');
    if (first) first.focus({ preventScroll: true });
  }

  function sceneLabel(state) {
    const ch = CHAPTERS[state.chapter];
    return ch ? 'Chapter ' + ch.id + ': ' + ch.title : 'saved game';
  }

  function addButton(parent, label, onClick, extraClass) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'btn' + (extraClass ? ' ' + extraClass : '');
    b.textContent = label;
    b.addEventListener('click', onClick);
    parent.appendChild(b);
    return b;
  }

  function showNameEntry() {
    topbar.hidden = true;
    app.innerHTML =
      '<section>' +
        '<h2>Who are you?</h2>' +
        '<p>You are a young man of Huntingdon in the spring of 1640, raised by a widowed mother who taught you to read from the family Bible. In England, ministers are being silenced and families driven overseas for worshipping God as His Word commands, and before long it will come to war.</p>' +
        '<form class="name-form" id="name-form">' +
          '<label for="hero-name">Your first name</label>' +
          '<input id="hero-name" name="hero-name" maxlength="24" autocomplete="off" placeholder="Thomas">' +
          '<button type="submit" class="btn">Begin</button>' +
        '</form>' +
        '<p class="small-print">Common names in 1640s England: John, Thomas, William, Richard, Robert, Samuel, Nathaniel.</p>' +
      '</section>';
    const input = document.getElementById('hero-name');
    input.focus();
    document.getElementById('name-form').addEventListener('submit', e => {
      e.preventDefault();
      const name = input.value.replace(/[^\p{L}' -]/gu, '').trim().slice(0, 24) || 'Thomas';
      // Ask before replacing any autosave at all, even one this version cannot read.
      if (lsGet(AUTO_KEY) && !window.confirm('Start a new game? It replaces the game you would continue. To go back to that game, choose Undo in Save and load.')) return;
      if (!stashUndo() && lsGet(AUTO_KEY) && !window.confirm('This browser could not keep a copy of your current game. Start a new one anyway?')) return;
      S = WS.newState(name);
      startChapter(1);
    });
  }

  function startChapter(id) {
    const ch = CHAPTERS[id];
    S.chapter = id;
    if (ch.intro) showIntro(ch, () => goTo(ch.start));
    else goTo(ch.start);
  }

  /* ---------- Chapter introduction ----------
     Like the preface of a historical novel: the big picture, the place and the date.
     Shown before the chapter's first scene, and again from the Menu. */
  function introHtml(ch, inPanel) {
    const it = ch.intro;
    return '<p class="intro-when">' + esc(it.when) + '</p>' +
      '<h2 class="intro-title"' + (inPanel ? ' id="panel-title"' : ' tabindex="-1"') + '>' + esc(it.title) + '</h2>' +
      '<div class="fleuron" aria-hidden="true">❦</div>' +
      '<div class="intro-text">' + introParas(it, plainFor('intro_' + ch.id, 'text') || []) + '</div>';
  }
  // The paragraphs, with an optional figure (a map) after paragraph number figure.after (counted from 0).
  function introParas(it, plain) {
    const f = it.figure && FIGURES[it.figure.id];
    if (!f) return paras(it.text, plain);
    const cut = it.figure.after + 1;
    return paras(it.text.slice(0, cut), plain.slice(0, cut)) +
      '<figure class="step-fig intro-fig">' + f.svg + '<figcaption>' + esc(f.caption) + '</figcaption></figure>' +
      paras(it.text.slice(cut), plain.slice(cut));
  }
  function showIntro(ch, then) {
    topbar.hidden = true;
    app.innerHTML = '<article class="intro">' + introHtml(ch) + '<div class="stack intro-go" id="intro-go"></div></article>';
    addButton(document.getElementById('intro-go'), 'Begin the story', then);
    window.scrollTo(0, 0);
    app.querySelector('.intro-title').focus({ preventScroll: true });
  }

  function loadState(state) {
    const fixed = repairSave(state);
    if (!fixed) { toast(['That save could not be read.']); return; }
    S = fixed;
    delete S.savedAt;
    const repaired = S.repaired;
    delete S.repaired;
    prepareState();
    autosave();
    renderScene();
    toast(['Welcome back, ' + S.name].concat(repaired ? ['The story has changed since you saved, so you start again at the beginning of this chapter.'] : []));
  }

  /* Fields added in December 2026. A save from before then is filled in from what it already
     holds: lamps from its choices, and history answers from this browser's review record. */
  function prepareState() {
    if (!S.right || typeof S.right !== 'object' || Array.isArray(S.right)) {
      S.right = {};
      const boxes = reviewBoxes();
      REVIEW.items.forEach(it => { if (S.jkeys[it.journal] && boxes[it.id] > 0) S.right[it.id] = 1; });
    }
    if (!Array.isArray(S.lampsTold)) S.lampsTold = LAMPS.litIds(S);
  }
  // Messages for lamps lit since the last look.
  function newLamps() {
    const fresh = LAMPS.litIds(S).filter(id => S.lampsTold.indexOf(id) === -1);
    S.lampsTold = S.lampsTold.concat(fresh);
    return fresh.map(id => id === 'heart' ? 'The Heart is lit: Christ\'s gift' : 'Lamp lit: ' + LAMPS.lamps.find(l => l.id === id).name);
  }

  function findScene(id) {
    for (const key in CHAPTERS) {
      if (CHAPTERS[key].scenes[id]) return { ch: CHAPTERS[key], scene: CHAPTERS[key].scenes[id] };
    }
    return null;
  }

  function goTo(id) {
    const found = findScene(id);
    if (!found) {
      app.innerHTML = '<p>Story error: scene "' + esc(id) + '" is missing. Please report this.</p><div class="stack" id="err-buttons"></div>';
      addButton(document.getElementById('err-buttons'), 'Back to title screen', showTitle);
      return;
    }
    prepareState();
    S.chapter = found.ch.id;
    S.scene = id;
    let msgs = pending;
    pending = [];
    if (!S.seen[id]) {
      S.seen[id] = true;
      msgs = msgs.concat(WS.enterScene(found.scene, S, VERSES));
    }
    msgs = msgs.concat(newLamps());
    // One "Journal updated", and the changes kept on screen under the scene heading.
    msgs = msgs.filter((m, i) => m !== 'Journal updated' || msgs.indexOf(m) === i);
    S.lastChanges = msgs;
    autosave();
    renderScene();
    toast(msgs);
  }

  function renderScene() {
    topbar.hidden = false;
    const ch = CHAPTERS[S.chapter];
    const sc = ch.scenes[S.scene];
    stopReading();
    const changes = S.lastChanges || [];
    const think = REVIEW.think[S.scene];
    let html = '<article class="scene">' +
      '<header class="scene-head">' +
        '<p class="chapter-label">Chapter ' + ch.id + ': ' + esc(ch.title) + '</p>' +
        (sc.when ? '<p class="when">' + esc(sc.when) + '</p>' : '') +
      '</header>' +
      // Every scene has an h1 for screen readers; without its own title it is hidden, so the date is not shown twice.
      '<h1 class="scene-title' + (sc.title ? '' : ' sr-only') + '" tabindex="-1">' + (sc.title ? fmt(sc.title) : esc(sc.when || ('Chapter ' + ch.id))) + '</h1>' +
      (changes.length ? '<p class="changes" role="status"><span class="changes-label">What changed:</span> ' +
        changes.map(m => '<span class="chg' + (isDown(m) ? ' down' : isUp(m) ? ' up' : '') + '">' + esc(m) + '</span>').join(' ') + '</p>' : '') +
      (speechOk() ? '<div class="read-aloud" id="read-aloud" role="group" aria-label="Read aloud"></div>' : '') +
      '<div class="scene-text">' +
      paras(sc.text, plainFor(S.scene, 'text')) +
      (sc.verse ? verseHtml(sc.verse) + versePlainHtml(sc.verse) : '') +
      paras(sc.textAfter, plainFor(S.scene, 'textAfter')) +
      '</div>' +
      (think ? '<aside class="think"><h2>Think about it</h2><p>' + esc(think) + '</p>' +
        '<p class="small-note">No right answer to pick here. Ponder it, or talk it over with someone at home.</p></aside>' : '');

    const chId = sc.challenge;
    const pendingChallenge = chId && CHALLENGES[chId] && !(S.done && S.done[chId]);
    const acId = sc.action;
    const pendingAction = acId && ACTIONS[acId] && !(S.done && S.done[acId]);
    if (pendingAction && !sc.chapterEnd) {
      html += '<section class="challenge action-box" id="action"></section>';
    } else if (sc.chapterEnd) {
      html += '<p class="finis">Here endeth Chapter ' + ch.id + '</p>';
      html += '<section class="review" id="review"></section>';
      html += chapterSummaryHtml(ch);
      html += '<div class="stack" id="end-buttons"></div>';
    } else if (pendingChallenge) {
      html += '<section class="challenge" id="challenge"></section>';
    } else {
      if (chId && S.done && S.done[chId]) html += challengeResultHtml(chId);
      if (acId && ACTIONS[acId] && S.done && S.done[acId]) html += actionResultHtml(acId);
      html += '<section class="recall" id="recall" hidden></section>';
      html += '<ul class="choices" id="choices"></ul>';
    }
    html += '</article>';
    app.innerHTML = html;
    renderedAt = Date.now();
    const ra = document.getElementById('read-aloud');
    if (ra) setupReader(ra);

    if (pendingAction && !sc.chapterEnd) {
      startAction(acId, document.getElementById('action'));
    } else if (sc.chapterEnd) {
      renderChapterReview(ch, document.getElementById('review'));
      const box = document.getElementById('end-buttons');
      const next = CHAPTERS[ch.id + 1];
      if (next) addButton(box, 'Begin Chapter ' + next.id + ': ' + next.title, () => startChapter(next.id));
      else addButton(box, 'Chapter ' + (ch.id + 1) + ' is coming in the next update', () => {}).disabled = true;
      addButton(box, 'Read your journal', () => openJournal('all'), 'secondary');
      addButton(box, 'Save this spot', saveSpot, 'secondary');
      addButton(box, 'Back to title screen', showTitle, 'secondary');
    } else if (pendingChallenge) {
      startChallenge(chId, document.getElementById('challenge'), false);
    } else {
      renderChoices(sc);
      renderRecall();
    }

    window.scrollTo(0, 0);
    const title = app.querySelector('.scene-title');
    if (title) title.focus({ preventScroll: true });
  }

  function renderChoices(sc) {
    const list = document.getElementById('choices');
    (sc.choices || []).forEach(c => {
      const r = WS.checkReq(c.requires, S, VERSES);
      if (r.hidden) return;
      const li = document.createElement('li');
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'choice';
      const recite = r.ok && c.requires && c.requires.verses && c.requires.verses.length && VERSES[c.requires.verses[0]];
      b.innerHTML = fmt(c.text) +
        (recite ? '<span class="recite-tag">Say the verse from memory</span>' : '') +
        (r.ok && c.check ? checkTag(c.check) : '') +
        (r.ok ? '' : '<span class="lock-reason">Needs: ' + esc(r.reasons.join(', ')) + '</span>');
      b.disabled = !r.ok;
      b.addEventListener('click', e => {
        if (tooSoon() || e.detail > 1) return;
        if (recite) reciteThen(c, c.requires.verses[0]);
        else choose(c);
      });
      li.appendChild(b);
      list.appendChild(li);
    });
    if (sc.timed) timeChoices(sc, list);
  }

  /* A split-second moment: scene.timed = { seconds, onTimeout (index of the choice taken if
     time runs out), prompt (optional button text) }. The choices stay hidden until the player
     presses the button, so the countdown never runs while they read. The "Take your time"
     setting turns the countdown off, as in chases. */
  function timeChoices(sc, list) {
    const t = sc.timed;
    const fallback = (sc.choices || [])[t.onTimeout];
    if (!fallback) return;
    const wrap = document.createElement('div');
    wrap.className = 'timed-wrap';
    wrap.innerHTML = '<p class="small-note">A split-second moment: you will have ' + t.seconds + ' seconds to choose. If you hesitate: <em>' + fmt(fallback.text) + '</em></p>' +
      '<label class="relaxed"><input type="checkbox"' + (lsGet(RELAXED_KEY) ? ' checked' : '') + '> Take your time (no countdown)</label>' +
      '<div class="stack"></div>';
    list.parentNode.insertBefore(wrap, list);
    list.hidden = true;
    wrap.querySelector('input').addEventListener('change', e => lsSet(RELAXED_KEY, e.target.checked));
    addButton(wrap.querySelector('.stack'), t.prompt || 'Act!', () => {
      const relaxed = !!lsGet(RELAXED_KEY);
      wrap.innerHTML = relaxed ? '' : '<div class="chase-timer" aria-hidden="true"><span></span></div><p class="small-note chase-secs" aria-live="off">' + t.seconds + '</p>';
      list.hidden = false;
      renderedAt = Date.now();
      // Bring the timer and the choices up together, so no seconds are lost scrolling to them.
      scrollToTop(relaxed ? list : wrap, true);
      const first = list.querySelector('button:not([disabled])');
      if (first) first.focus({ preventScroll: true });
      if (relaxed) return;
      const bar = wrap.querySelector('.chase-timer span'), num = wrap.querySelector('.chase-secs');
      const stop = countdown(t.seconds, list, left => {
        bar.style.width = (left / t.seconds * 100) + '%';
        num.textContent = Math.ceil(left);
      }, () => choose(fallback, ['Too slow: you hesitated']));
      list.addEventListener('click', stop, { capture: true, once: true });
    }).focus({ preventScroll: true });
  }

  /* "Courage test: 1 (Courage) + 1 (your promise to Mother) = 2. Needs 2." Shown before choosing. */
  function checkTag(check) {
    const r = WS.checkValue(check, S);
    const sum = r.parts.map(p => p.n + ' (' + p.label + ')').join(' + ') + (r.parts.length > 1 ? ' = ' + r.value : '');
    const stat = WS.STAT_LABELS[check.stat] || check.stat;
    return '<span class="check-tag ' + (r.ok ? 'will-pass' : 'will-fail') + '">' + esc(stat) + ' test: you have ' + esc(sum) +
      ', and need ' + r.need + '. ' + (r.ok ? 'You will manage it.' : 'You can still try, but it will cost you.') + '</span>';
  }

  function choose(c, extra) {
    const out = WS.choiceOutcome(c, S);
    const note = out.passed === true ? [(WS.STAT_LABELS[c.check.stat] || c.check.stat) + ' test passed']
      : out.passed === false ? [(WS.STAT_LABELS[c.check.stat] || c.check.stat) + ' test not passed: the story goes on'] : [];
    pending = note.concat(WS.applyEffects(out.effects, S, VERSES), extra || []);
    goTo(out.to);
  }

  /* ---------- Verse questions (recall, recitation, quizzes) ---------- */
  function verseRow(id) {
    const v = VERSES[id];
    return { question: v.ref + ' (' + v.edition + ')', answer: v.text.replace(/_/g, ''), reference: v.ref };
  }
  /* Memory drills use the ESV (owner's decision). The ESV text is never typed into the
     game: it comes from the family question sheet's "Scripture Memory" tab, matched by
     reference. A verse not yet in the sheet falls back to its Geneva/KJV text. */
  const ESV_NOTICE = 'Scripture quotations marked ESV are from the ESV® Bible (The Holy Bible, English Standard Version®), © 2001 by Crossway, a publishing ministry of Good News Publishers. Used by permission. All rights reserved.';
  function refKey(r) {
    return String(r || '').toLowerCase().replace(/[–—]/g, '-').replace(/\bpsalms\b/, 'psalm').replace(/\s+/g, '');
  }
  function esvRows() {
    try { return (SHEET && SHEET.cached && SHEET.cached('Scripture Memory')) || []; } catch (e) { return []; }
  }
  function esvRowFor(id) {
    const want = refKey(VERSES[id] && VERSES[id].ref);
    return esvRows().find(r => refKey(r.reference) === want) || null;
  }
  function verseFullText(id, q) {
    return q && q.esv ? String(q.full || '').replace(/^[^—]{2,40}—\s*/, '') + ' (' + VERSES[id].ref + ', ESV)'
      : VERSES[id].text.replace(/_/g, '') + ' (' + VERSES[id].ref + ', ' + VERSES[id].edition + ')';
  }
  function verseQuestion(id) {
    const row = esvRowFor(id);
    if (row) {
      const q = WS.buildQuizQuestion(row, 'Scripture Memory', esvRows(), shuffle);
      if (q && q.kind === 'blank') {
        q.tab = 'A verse you learned';
        q.prompt = VERSES[id].ref + ' (ESV): fill in the missing word.';
        q.esv = true;
        q.notice = ESV_NOTICE;
        q.verseId = id;
        return q;
      }
    }
    const pool = Object.keys(VERSES).map(verseRow);
    const q = WS.buildQuizQuestion(verseRow(id), 'Scripture Memory', pool, shuffle);
    q.tab = 'A verse you learned';
    q.prompt = VERSES[id].ref + ' (' + VERSES[id].edition + '): fill in the missing word.';
    q.verseId = id;
    return q;
  }

  /* A multiple-choice question drawn in box. onAnswer(ok, q) runs after the
     feedback; then "Next" (or the given label) calls onNext. */
  function askQuestion(box, q, opts) {
    opts = opts || {};
    box.innerHTML = (opts.kicker ? '<p class="challenge-kind">' + esc(opts.kicker) + '</p>' : '') +
      (opts.intro ? '<p>' + esc(opts.intro) + '</p>' : '') +
      '<h3 class="q-prompt" tabindex="-1">' + esc(q.prompt) + '</h3>' +
      (q.passage ? '<blockquote class="source-quote quiz-passage"><p>' + esc(q.passage) + '</p></blockquote>' : '') +
      '<ul class="choices mc"></ul><div class="mc-after" role="status" aria-live="polite"></div>' +
      (q.notice ? '<p class="small-note">' + esc(q.notice) + '</p>' : '');
    renderedAt = Date.now();
    const list = box.querySelector('.mc');
    q.options.forEach(opt => {
      const li = document.createElement('li');
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'choice';
      b.textContent = opt;
      b.addEventListener('click', e => {
        if (tooSoon() || e.detail > 1) return;
        const ok = opt === q.answer;
        list.querySelectorAll('button').forEach(x => {
          x.disabled = true;
          if (x.textContent === q.answer) { x.classList.add('right'); x.insertAdjacentHTML('beforeend', '<span class="sr-only"> (correct answer)</span>'); }
          else if (x === b) { x.classList.add('wrong'); x.insertAdjacentHTML('beforeend', '<span class="sr-only"> (your answer)</span>'); }
        });
        const fb = opts.feedback ? opts.feedback(ok, q) : (ok ? 'Right. ' : 'Not quite. ') + (q.full || q.answer);
        const after = box.querySelector('.mc-after');
        after.innerHTML = '<p class="feedback ' + (ok ? 'ok' : 'no') + '">' + esc(fb) + '</p>' +
          (q.explain ? '<p class="explain-after">' + esc(q.explain) + '</p>' : '') +
          (q.lookBack && !ok ? '<p class="small-note">Look back in your journal: ' + esc(q.lookBack) + '</p>' : '') +
          '<div class="stack q-next"></div>';
        if (opts.onAnswer) opts.onAnswer(ok, q);
        const next = addButton(after.querySelector('.q-next'), opts.nextLabel || 'Next', () => {
          if (tooSoon()) return;
          opts.onNext && opts.onNext(ok);
        });
        renderedAt = Date.now();
        next.focus({ preventScroll: true });
      });
      li.appendChild(b);
      list.appendChild(li);
    });
    if (opts.scroll !== false) scrollToTop(box);
    const h = box.querySelector('.q-prompt');
    if (h && opts.focus !== false) h.focus({ preventScroll: true });
  }

  function recallQuestion(r) {
    if (r.verse) return verseQuestion(r.verse);
    return { prompt: r.q, answer: r.answer, options: shuffle([r.answer].concat(r.wrongs)), full: r.answer };
  }
  function needsMet(needs) {
    if (!needs) return true;
    if (needs.journal && !S.jkeys[needs.journal]) return false;
    return WS.checkReq({ verses: needs.verses }, S, VERSES).ok;
  }

  /* A character asks one question before the choices. No penalty for a wrong answer. */
  function renderRecall() {
    const r = REVIEW.recall[S.scene];
    const box = document.getElementById('recall');
    if (!r || !box || !needsMet(r.needs)) return;
    if (!S.recalled) S.recalled = {};
    const id = S.scene;
    if (S.recalled[id]) return;
    const list = document.getElementById('choices');
    // In a timed scene the choices sit behind an "Act!" button: keep it hidden too, and
    // bring it back (not the bare choices) afterwards, so the countdown still applies.
    const wrap = document.querySelector('.timed-wrap');
    const listWasHidden = list.hidden;
    list.hidden = true;
    if (wrap) wrap.hidden = true;
    box.hidden = false;
    askQuestion(box, recallQuestion(r), {
      kicker: r.who + ' asks',
      intro: r.intro,
      scroll: false,
      focus: false,
      feedback: (ok, q) => (ok ? 'Right. ' + r.right : r.wrong + (r.verse ? ' ' + verseFullText(r.verse, q) : '')),
      onAnswer: ok => { S.recalled[id] = ok ? 'right' : 'wrong'; if (ok && r.verse) S.right['v:' + r.verse] = 1; autosave(); },
      nextLabel: 'Go on',
      onNext: () => {
        box.innerHTML = '<p class="small-note recall-done">' + esc(r.who) + ' asked you a question here (' +
          (S.recalled[id] === 'right' ? 'you remembered' : 'now you know') + ').</p>';
        if (wrap) {
          wrap.hidden = false;
          list.hidden = listWasHidden;
          const act = wrap.querySelector('button');
          if (act) { act.focus({ preventScroll: true }); return; }
        }
        list.hidden = false;
        const first = list.querySelector('button:not(:disabled)');
        if (first) first.focus({ preventScroll: true });
      }
    });
  }

  /* A verse-gated choice: say the verse first. Right: it counts as remembered. Wrong: see it, and go on. */
  function reciteThen(c, verseId) {
    const list = document.getElementById('choices');
    const box = document.getElementById('recall');
    list.hidden = true;
    box.hidden = false;
    let bonus = [];
    askQuestion(box, verseQuestion(verseId), {
      kicker: 'Say it from memory',
      intro: 'You chose to use a verse you learned. Can you say it?',
      feedback: (ok, q) => ok ? 'Right. You said it from memory.' : 'Here it is: say it with me. ' + verseFullText(verseId, q),
      onAnswer: ok => {
        if (ok) { S.right['v:' + verseId] = 1; bonus = ['Remembered: ' + VERSES[verseId].ref]; }
      },
      nextLabel: 'Go on',
      onNext: () => choose(c, bonus)
    });
  }

  /* ---------- Read aloud (the browser's own voice; nothing is downloaded) ---------- */
  function speechOk() { return typeof window.speechSynthesis !== 'undefined' && typeof window.SpeechSynthesisUtterance !== 'undefined'; }
  // The voice cannot jump to a time, so the text is read one sentence at a time.
  // Pause remembers the sentence and Resume starts it again; Back and Ahead move
  // by an estimated 10 seconds (the voice reads about 15 letters a second).
  const READ_CPS = 15, READ_SKIP = 10;
  const reader = { list: [], idx: 0, state: 'idle', token: 0, startedAt: 0, utter: null, box: null };
  function readDur(i) { return reader.list[i].length / READ_CPS; }
  function readStart(i) { let s = 0; for (let k = 0; k < i; k++) s += readDur(k); return s; }
  function stopReading() {
    reader.token++;
    reader.state = 'idle'; reader.idx = 0; reader.utter = null;
    try { if (speechOk()) window.speechSynthesis.cancel(); } catch (e) { /* ignore */ }
    drawReader();
  }
  function readSentences() {
    // Read the story paragraphs and the verse, not the plain-English boxes.
    const parts = Array.from(app.querySelectorAll('.scene-text > p, .scene-text > .verse p, .scene-text > .verse cite'))
      .map(el => el.textContent.replace(/·/g, ',').trim()).filter(Boolean);
    const out = [];
    parts.forEach(t => (t.match(/[^.!?]+[.!?]+["'\u201d\u2019)]*\s*|[^.!?]+$/g) || [t])
      .forEach(s => { s = s.trim(); if (s) out.push(s); }));
    return out;
  }
  function speakCurrent() {
    const my = ++reader.token;
    try { window.speechSynthesis.cancel(); } catch (e) { /* ignore */ }
    if (reader.idx >= reader.list.length) { stopReading(); return; }
    const u = new SpeechSynthesisUtterance(reader.list[reader.idx]);
    u.rate = 0.95;
    u.lang = 'en-GB';
    u.onend = () => {
      if (my !== reader.token || reader.state !== 'playing') return;   // stopped, paused or skipped
      reader.idx++;
      speakCurrent();
    };
    reader.utter = u;   // keep a reference, or some browsers drop the end event
    reader.state = 'playing';
    reader.startedAt = Date.now();
    window.speechSynthesis.speak(u);
    drawReader();
  }
  function readerPos() {
    const elapsed = reader.state === 'playing' ? Math.min((Date.now() - reader.startedAt) / 1000, readDur(reader.idx)) : 0;
    return readStart(reader.idx) + elapsed;
  }
  function readerSkip(dir) {
    if (reader.state === 'idle' || !reader.list.length) return;
    const target = Math.max(0, readerPos() + dir * READ_SKIP);
    let i = 0;
    while (i < reader.list.length - 1 && readStart(i + 1) <= target) i++;
    if (dir > 0) {
      if (target >= readStart(reader.list.length)) { stopReading(); return; }   // past the end
      i = Math.max(i, reader.idx + 1);
      if (i >= reader.list.length) { stopReading(); return; }
    }
    reader.idx = i;
    if (reader.state === 'playing') speakCurrent();
    else drawReader();
  }
  function readerPause() {
    if (reader.state === 'playing') {
      reader.token++;
      reader.state = 'paused';
      try { window.speechSynthesis.cancel(); } catch (e) { /* ignore */ }
      drawReader();
    } else if (reader.state === 'paused') speakCurrent();
  }
  function drawReader() {
    const box = reader.box;
    if (!box || !document.body.contains(box)) return;
    if (reader.state === 'idle') {
      box.innerHTML = '<button type="button" class="link-btn" data-r="play">Read aloud</button>';
    } else {
      box.innerHTML =
        '<button type="button" class="link-btn" data-r="back" aria-label="Back 10 seconds">&laquo; 10s</button>' +
        '<button type="button" class="link-btn" data-r="pause">' + (reader.state === 'paused' ? 'Resume' : 'Pause') + '</button>' +
        '<button type="button" class="link-btn" data-r="ahead" aria-label="Ahead 10 seconds">10s &raquo;</button>' +
        '<button type="button" class="link-btn" data-r="stop">Stop</button>';
    }
  }
  function setupReader(box) {
    reader.box = box;
    drawReader();
    box.addEventListener('click', e => {
      const b = e.target.closest('button[data-r]');
      if (!b || !speechOk()) return;
      const r = b.dataset.r;
      if (r === 'play') {
        reader.list = readSentences();
        if (!reader.list.length) return;
        reader.idx = 0;
        speakCurrent();
      } else if (r === 'pause') readerPause();
      else if (r === 'back') readerSkip(-1);
      else if (r === 'ahead') readerSkip(1);
      else if (r === 'stop') stopReading();
      const again = box.querySelector('button[data-r="' + (r === 'play' ? 'pause' : r === 'stop' ? 'play' : r) + '"]');
      if (again) again.focus();   // keep keyboard focus after the buttons are redrawn
    });
  }

  /* ---------- Challenges: HEMA practice and knowledge quizzes ---------- */
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function challengeResultHtml(id) {
    const def = CHALLENGES[id];
    const outcome = S.done[id];
    const label = outcome === 'passed' ? 'Completed' : outcome === 'failed' ? 'Attempted' : 'Skipped';
    return '<p class="challenge-done" tabindex="-1">' + (def.type === 'hema' ? 'Practice' : 'Examination') + ': ' +
      esc(def.title) + ' (' + label + '). ' +
      (outcome !== 'passed' ? 'You can try again for the reward any time: Menu, then Practice and quizzes.' : '') + '</p>';
  }

  /* ---------- Action scenes: bouts and chases (js/actions.js) ---------- */
  function actionResultHtml(id) {
    const def = ACTIONS[id];
    const won = S.done[id] === 'won';
    const wound = !won && S.done[id + ':wound'];
    return '<div class="action-result ' + (won ? 'won' : 'lost') + '"><p class="challenge-kind">' + esc(def.kicker || def.title) + ': ' + (won ? 'victory' : wound ? 'wounded' : 'defeat') + '</p>' +
      '<p class="challenge-done" tabindex="-1">' + fmt(won ? def.winText : wound ? def.woundText : def.loseText) + '</p>' +
      explainHtml((def.endPlain || {})[won ? 'win' : wound ? 'wound' : 'lose']) + '</div>';
  }

  function finishAction(id, outcome) {
    const msgs = WS.resolveAction(id, ACTIONS[id], outcome, S, VERSES);
    autosave();
    S.lastChanges = msgs;
    renderScene();
    const done = document.querySelector('.action-result');
    if (done) { done.scrollIntoView({ block: 'center' }); const p = done.querySelector('.challenge-done'); if (p) p.focus({ preventScroll: true }); }
    toast(msgs);
  }

  function startAction(id, box) {
    const def = ACTIONS[id];
    if (def.type === 'chase') renderChase(id, def, box);
    else renderBout(id, def, box);
  }

  function pips(n, max, cls) {
    let h = '';
    for (let i = 0; i < max; i++) h += '<span class="pip' + (i < n ? ' ' + cls : '') + '"></span>';
    return h;
  }
  function pickWeighted(mix) {
    const keys = Object.keys(mix);
    let r = Math.random() * keys.reduce((a, k) => a + mix[k], 0);
    for (const k of keys) { r -= mix[k]; if (r < 0) return k; }
    return keys[keys.length - 1];
  }
  function pickOne(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

  function renderBout(id, def, box) {
    const maxHp = WS.boutPlayerHp(def, S);
    const o = def.opponent;
    const handFirst = !!S.flags.hema1_passed;
    const stakes = WS.boutStakes(def);
    let hp, op, round, intent, feint, wards, ground;

    // Called with a click event by "Fight again": then bring the restarted fight into view.
    function begin(again) { hp = maxHp; op = o.hp; round = 0; wards = 0; ground = def.ground || null; draw(null); if (again) scrollToTop(box, true); }
    function nextTell() {
      intent = pickWeighted(def.mix);
      // A man who only wards invites feints; a teacher may stop being honest later (WS.boutFeintChance).
      const feintChance = WS.boutFeintChance(def, round, wards);
      feint = intent !== 'wait' && Math.random() < feintChance;
      const shown = feint ? (intent === 'cut' ? 'thrust' : 'cut') : intent;
      return pickOne(def.tells[shown]);
    }
    function draw(last, lastPlain) {
      const tell = nextTell();
      box.innerHTML =
        '<p class="challenge-kind">' + esc(def.kicker || 'Fight') + '</p>' +
        '<h3>' + esc(def.title) + '</h3>' +
        (round === 0 ? '<p>' + fmt(def.intro) + '</p>' + explainHtml(def.introPlain) +
          '<p class="small-note">Read his stance each round. A wide cut is slow: thrust in his time. A thrust is quick: ward it, then strike. If he waits, knock his weapon aside with a strike, or fall back for breath. A man who only wards invites feints.' +
          (handFirst ? ' Your practice of <em>hand before foot</em> will save you when you both strike at once.' : '') +
          ' Your Courage gives you ' + maxHp + ' wind' + (S.flags.wounded ? ' (your unhealed wound costs you 1)' : '') + '.' +
          (def.ground ? ' ' + esc(def.groundNote || ('You have ' + def.ground + ' steps of ground behind you. Each time you fall back you give a step; each strike or thrust wins one back. With no ground left, you cannot fall back.')) : '') + '</p>' +
          explainHtml(BOUT_RULES_PLAIN + (handFirst ? ' Because you practised "hand before foot" (moving your hands before your feet), when you both attack at once, his blow will miss you.' : '') +
            (def.ground ? ' "Ground" is the space behind you. Stepping back uses it up, and attacking wins it back. If it runs out, you cannot step back any more.' : '')) +
          (stakes === 'wound' ? '<p class="stakes">This is a real fight. If your wind runs out, you will be badly wounded. You may then fight again, or take the wound and go on.</p>' :
           stakes === 'deadly' ? '<p class="stakes">This fight is to the death. If your wind runs out, you will be killed, and you must fight it again.</p>' : '') : '') +
        '<div class="bout-bars">' +
          '<div class="bout-bar"><span class="bar-name">You</span><span class="pips" role="img" aria-label="You: ' + hp + ' of ' + maxHp + ' wind">' + pips(hp, maxHp, 'mine') + '</span></div>' +
          '<div class="bout-bar"><span class="bar-name">' + esc(o.short) + '</span><span class="pips" role="img" aria-label="' + esc(o.short) + ': ' + op + ' of ' + o.hp + ' wind">' + pips(op, o.hp, 'his') + '</span></div>' +
          (def.ground ? '<div class="bout-bar"><span class="bar-name">Ground</span><span class="pips" role="img" aria-label="Ground behind you: ' + ground + ' of ' + def.ground + ' steps">' + pips(ground, def.ground, 'mine') + '</span></div>' : '') +
        '</div>' +
        (last ? '<div class="bout-log" role="status" aria-live="polite">' + last + '</div>' + explainHtml(lastPlain) : '') +
        (def.lateLine && round === def.lateFrom ? '<p class="bout-late"><em>' + esc(def.lateLine) + '</em></p>' + explainHtml(def.lateLinePlain) : '') +
        '<p class="bout-tell" tabindex="-1"><strong>Round ' + (round + 1) + '.</strong> ' + esc(tell) + '</p>' +
        '<ul class="choices bout-moves"></ul>' +
        '<div class="stack bout-skip"></div>';
      renderedAt = Date.now();
      const list = box.querySelector('.bout-moves');
      ['cut', 'thrust', 'ward', 'void'].forEach(m => {
        const li = document.createElement('li');
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'choice move-' + m;
        const cornered = m === 'void' && def.ground && ground === 0;
        b.innerHTML = esc(def.moves[m].label) + '<span class="move-hint">' + esc(cornered ? (def.corneredHint || 'No ground left behind you') : def.moves[m].hint) + '</span>';
        if (cornered) b.disabled = true;
        b.addEventListener('click', e => { if (tooSoon() || e.detail > 1) return; play(m); });
        li.appendChild(b);
        list.appendChild(li);
      });
      // Offered before the first exchange only, so it does not invite quitting mid-fight.
      if (round === 0) addButton(box.querySelector('.bout-skip'), 'Skip the fight (counts as a loss)', () => finishAction(id, 'lost'), 'secondary');
      const t = box.querySelector('.bout-tell');
      // After the first exchange the long introduction is gone and the box is much shorter:
      // without this the next round could sit above the screen on a phone.
      if (round > 0) scrollToTop(box, true);
      if (round > 0 && t) t.focus({ preventScroll: true });
    }
    function play(move) {
      const res = WS.boutExchange(intent, move, { handFirst, feint, table: def.table });
      wards = move === 'ward' ? wards + 1 : 0;
      ground = WS.boutGround(def, ground, move);
      const key = res.key === 'double' && handFirst ? 'doubleSaved' : res.key;
      hp = Math.max(0, Math.min(maxHp, hp - res.hp + res.heal));
      op = Math.max(0, op - res.op);
      round++;
      let line = (feint ? '<strong>A feint!</strong> ' : '') + esc((ACTION_SAY[key] || '').replace(/\{o\}/g, o.short));
      const hits = [];
      if (res.op) hits.push(o.short + ' loses ' + res.op);
      if (res.hp && !(res.key === 'double' && handFirst)) hits.push('you lose ' + res.hp);
      if (res.heal && hp <= maxHp) hits.push('you gain 1 wind');
      if (hits.length) line += ' <span class="bout-hits">(' + esc(hits.join('; ')) + ')</span>';
      if (def.coach && def.coach[key]) line += '<br><em>' + esc(def.coach[key]) + '</em>';
      const linePlain = [(feint ? 'It was a feint: he pretended one attack and made another.' : ''),
        (window.ACTION_SAY_PLAIN || {})[key], def.coach && def.coach[key] && (def.coachPlain || {})[key]].filter(Boolean).join(' ');
      if (op <= 0) return end(true, line, false, linePlain);
      if (hp <= 0) return end(false, line, true, linePlain);
      if (round >= (def.maxRounds || 14)) return end(hp > op, line + '<br>Time is called.', false, linePlain);
      draw(line, linePlain);
    }
    function end(won, line, fell, linePlain) {
      const log = '<div class="bout-log" role="status">' + line + '</div>' + explainHtml(linePlain);
      const ep = def.endPlain || {};
      if (!won && fell && stakes === 'deadly') {
        box.innerHTML = log + '<div class="death"><p class="challenge-kind">You have fallen</p><p>' + fmt(def.deathText) + '</p>' +
          '<p class="small-note">Your story cannot end here. Go back and fight it again: read his stance, and choose with care.</p></div><div class="stack bout-end"></div>';
        settle(addButton(box.querySelector('.bout-end'), 'Try the fight again', begin));
        return;
      }
      if (!won && fell && stakes === 'wound') {
        box.innerHTML = log + '<div class="death wound"><p class="challenge-kind">Badly wounded</p><p>' + fmt(def.woundText) + '</p>' + explainHtml(ep.wound) + '</div><div class="stack bout-end"></div>';
        const btns = box.querySelector('.bout-end');
        settle(addButton(btns, 'Try the fight again', begin));
        addButton(btns, 'Take the wound and go on', () => finishAction(id, 'wounded'), 'secondary');
        return;
      }
      if (won || !def.retry) {
        // A fight with no retry tells how it was lost here (by being beaten, or on time).
        const lostText = won ? '' : (fell ? def.loseText : (def.timeText || def.loseText));
        const lostPlain = won ? '' : (fell || !def.timeText ? ep.lose : ep.time);
        box.innerHTML = log + (lostText ? '<p class="feedback no">' + fmt(lostText) + '</p>' + explainHtml(lostPlain) : '') + '<div class="stack bout-end"></div>';
        addButton(box.querySelector('.bout-end'), won ? 'Victory! Go on' : 'Go on', () => finishAction(id, won ? 'won' : 'lost'));
        settle(box.querySelector('.bout-end button'));
        return;
      }
      box.innerHTML = log + '<p class="feedback no">' + fmt(fell ? def.loseText : (def.timeText || def.loseText)) + '</p>' +
        explainHtml(fell || !def.timeText ? ep.lose : ep.time) + '<div class="stack bout-end"></div>';
      const btns = box.querySelector('.bout-end');
      settle(addButton(btns, 'Fight again', begin));
      addButton(btns, 'Go on without winning', () => finishAction(id, 'lost'), 'secondary');
    }
    // The ending replaces the fight with a short box: show it from its top, then focus its button.
    function settle(btn) { scrollToTop(box, true); btn.focus({ preventScroll: true }); }
    begin();
  }

  const RELAXED_KEY = 'wordsword.relaxedTiming';

  /* A countdown that pauses while the page is hidden (switching apps is not hesitating).
     onTick(secondsLeft) runs ten times a second; onEnd runs once when time is up.
     Returns a stop function. Ends itself if el leaves the page. */
  function countdown(secs, el, onTick, onEnd) {
    let used = 0, last = Date.now(), done = false;
    const id = setInterval(() => {
      const now = Date.now();
      if (!document.hidden) used += (now - last) / 1000;
      last = now;
      if (!document.body.contains(el)) return stop();
      const left = secs - used;
      onTick(Math.max(0, left));
      if (left <= 0) { stop(); onEnd(); }
    }, 100);
    function stop() { if (!done) { done = true; clearInterval(id); } }
    return stop;
  }

  /* Chases, and other timed runs of moments (def.meter changes the wording, e.g. a raid). */
  function renderChase(id, def, box) {
    let gap = def.startGap || 2;
    let step = 0;
    let stopTimer = null;
    const secs = (def.seconds || 7) + (def.courageBonus && (S.stats.courage || 0) >= def.courageBonus.need ? def.courageBonus.seconds : 0);
    const M = Object.assign({ label: 'His lead', one: 'length', many: 'lengths', end: 'he escapes at', start: 'Run!',
      skip: 'Skip the chase (he gets away)', goal: 'Catch him before he is ' + def.loseAt + ' lengths ahead.', next: 'Keep running', win: 'You have him!' }, def.meter || {});

    function stop() { if (stopTimer) { stopTimer(); stopTimer = null; } }
    function meter() {
      return '<div class="chase-meter" role="img" aria-label="' + esc(M.label) + ': ' + gap + ' ' + esc(gap === 1 ? M.one : M.many) + '. ' + esc(M.end) + ' ' + def.loseAt + '.">' +
        '<span class="bar-name">' + esc(M.label) + '</span>' + pips(gap, def.loseAt - 1, 'his') +
        '<span class="small-note">' + gap + ' ' + esc(gap === 1 ? M.one : M.many) + ' (' + esc(M.end) + ' ' + def.loseAt + ')</span></div>';
    }
    function intro() {
      box.innerHTML = '<p class="challenge-kind">' + esc(def.kicker || 'Chase') + '</p><h3>' + esc(def.title) + '</h3>' +
        '<p>' + fmt(def.intro) + '</p>' + explainHtml(def.introPlain) +
        '<p class="small-note">Each moment you have ' + secs + ' seconds to choose' + (secs > def.seconds ? ' (your Courage gives you 2 extra)' : '') + '. Read the clue in each moment. ' + esc(M.goal) + '</p>' +
        '<label class="relaxed"><input type="checkbox" id="relaxed"' + (lsGet(RELAXED_KEY) ? ' checked' : '') + '> Take your time (no countdown)</label>' +
        '<div class="stack chase-go"></div>';
      box.querySelector('#relaxed').addEventListener('change', e => lsSet(RELAXED_KEY, e.target.checked));
      addButton(box.querySelector('.chase-go'), M.start, show).focus({ preventScroll: true });
      addButton(box.querySelector('.chase-go'), M.skip, () => finishAction(id, 'lost'), 'secondary');
    }
    function show() {
      const st = def.steps[step];
      const relaxed = !!lsGet(RELAXED_KEY);
      box.innerHTML = meter() +
        '<p class="chase-text" tabindex="-1">' + fmt(st.text) + '</p>' + explainHtml(st.plain) +
        (relaxed ? '' : '<div class="chase-timer" aria-hidden="true"><span></span></div><p class="small-note chase-secs" aria-live="off">' + secs + '</p>') +
        '<ul class="choices chase-opts"></ul>';
      renderedAt = Date.now();
      const list = box.querySelector('.chase-opts');
      shuffle(st.options).forEach(opt => {
        const li = document.createElement('li');
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'choice';
        b.textContent = opt.text;
        b.addEventListener('click', e => { if (e.detail > 1) return; decide(opt); });
        li.appendChild(b);
        list.appendChild(li);
      });
      // The clue, the timer and the choices together on screen before the clock starts.
      scrollToTop(box, true);
      box.querySelector('.chase-text').focus({ preventScroll: true });
      if (!relaxed) {
        const bar = box.querySelector('.chase-timer span');
        const num = box.querySelector('.chase-secs');
        stopTimer = countdown(secs, box, left => {
          if (bar) bar.style.width = (left / secs * 100) + '%';
          if (num) num.textContent = Math.ceil(left);
        }, () => { stopTimer = null; decide(null); });
      }
    }
    function decide(opt) {
      stop();
      const good = !!(opt && opt.ok);
      gap += good ? -1 : 1;
      step++;
      const msg = opt ? opt.after : def.timeoutText;
      const done = gap <= 0 ? 'won' : (gap >= def.loseAt || step >= def.steps.length) ? 'lost' : null;
      box.innerHTML = meter() +
        '<p class="feedback ' + (good ? 'ok' : 'no') + '" role="status" tabindex="-1">' + (good ? 'Good! ' : '') + esc(msg) + '</p>' +
        '<div class="stack chase-next"></div>';
      const b = addButton(box.querySelector('.chase-next'), done ? (done === 'won' ? M.win : 'Go on') : M.next, () => {
        if (done) finishAction(id, done); else show();
      });
      renderedAt = Date.now();
      scrollToTop(box, true);
      b.focus({ preventScroll: true });
    }
    intro();
  }

  /* practiceOnly: replay from the menu, with no effect on the game. */
  function startChallenge(id, box, practiceOnly) {
    const def = CHALLENGES[id];
    if (def.type === 'hema') renderHema(id, def, box, practiceOnly);
    else renderQuiz(id, def, box, practiceOnly);
  }

  /* inPanel: a retry for the reward started from the Practice panel. */
  function finishChallenge(id, outcome, practiceOnly, inPanel) {
    if (practiceOnly) return;
    const msgs = WS.resolveChallenge(id, CHALLENGES[id], outcome, S, VERSES);
    autosave();
    if (inPanel) {
      const box = document.getElementById('practice-box');
      if (box) {
        box.innerHTML = '<p class="feedback ' + (outcome === 'passed' ? 'ok' : 'no') + '" tabindex="-1">' +
          (outcome === 'passed' ? (CHALLENGES[id].type === 'quiz' ? 'Passed. Well answered.' : 'Passed. The reward is yours.') : 'Not this time. You can try again whenever you like.') + '</p>';
        box.firstChild.focus();
      }
      toast(msgs);
      return;
    }
    S.lastChanges = msgs;
    renderScene();
    const done = document.querySelector('.challenge-done');
    if (done) { done.scrollIntoView({ block: 'center' }); done.focus({ preventScroll: true }); }
    toast(msgs);
  }

  function renderHema(id, def, box, practiceOnly, inPanel) {
    box.innerHTML =
      '<p class="challenge-kind">Practice: historical fencing</p>' +
      '<h3>' + esc(def.title) + '</h3>' +
      '<p>' + fmt(def.intro) + '</p>' + explainHtml(def.introPlain) +
      (def.quotes || []).map(q => '<blockquote class="source-quote"><p>“' + esc(q.text) + '”</p><cite>' + esc(q.who) + '</cite></blockquote>' + explainHtml(q.plain)).join('') +
      (def.note ? '<p class="small-note">' + esc(def.note) + '</p>' : '') +
      (def.carried ? '<p class="small-note"><strong>Building on:</strong> ' + esc(def.carried) + '</p>' : '') +
      '<h4>You will need</h4><p>' + esc(def.equipment) + '</p>' +
      '<div class="safety"><h4>Safety first</h4><ul>' + def.safety.map(s => '<li>' + esc(s) + '</li>').join('') + '</ul></div>' +
      '<h4>Practise it</h4><p class="small-note">Tick each step as you finish it.</p>' +
      '<ol class="steps">' + def.steps.map((st, i) =>
        '<li><label><input type="checkbox" data-step="' + i + '"> <strong>' + esc(st.title) + '.</strong></label> ' + esc(st.text) +
          (st.figures || []).filter(f => FIGURES[f]).map(f =>
            '<figure class="step-fig">' + FIGURES[f].svg + '<figcaption>' + esc(FIGURES[f].caption) + '</figcaption></figure>').join('') +
        '</li>').join('') +
      '</ol>' +
      (def.faults ? '<h4>Common faults</h4><ul>' + def.faults.map(f => '<li>' + esc(f) + '</li>').join('') + '</ul>' : '') +
      '<p><strong>Why it works:</strong> ' + esc(def.principle) + '</p>' +
      '<p class="small-note">Source: ' + esc(def.master) + '. These are fighting arts: for partner work, train with a qualified instructor and proper protective gear.</p>' +
      '<div class="stack hema-buttons"></div>';
    const btns = box.querySelector('.hema-buttons');
    const go = addButton(btns, 'I have practised it: check what I learned', () => renderCheck(id, def, box, practiceOnly, inPanel));
    go.disabled = true;
    const boxes = box.querySelectorAll('input[data-step]');
    boxes.forEach(b => b.addEventListener('change', () => {
      go.disabled = !Array.from(boxes).every(x => x.checked);
    }));
    if (!practiceOnly && !inPanel) addButton(btns, 'Skip for now (no reward)', () => finishChallenge(id, 'skipped', false), 'secondary');
  }

  function renderCheck(id, def, box, practiceOnly, inPanel) {
    let i = 0;
    let right = 0;
    const qs = def.check;
    function show() {
      const c = qs[i];
      // Shuffled, so the right answer is not always in the same place.
      const q = { prompt: c.q, answer: c.options[c.answer], options: shuffle(c.options.slice()), full: c.explain };
      askQuestion(box, q, {
        kicker: 'Check your understanding (' + (i + 1) + ' of ' + qs.length + ')',
        feedback: ok => (ok ? 'Right. ' : 'Not quite. ') + c.explain,
        onAnswer: ok => { if (ok) right++; },
        nextLabel: i + 1 < qs.length ? 'Next question' : 'Finish',
        onNext: () => { i++; if (i < qs.length) show(); else done(); }
      });
    }
    function done() {
      const passed = right >= (def.passMark || qs.length);
      if (practiceOnly) {
        box.innerHTML = '<p class="feedback ok" tabindex="-1">You answered ' + right + ' of ' + qs.length + ' correctly. Well practised.</p>';
        box.firstChild.focus();
        return;
      }
      finishChallenge(id, passed ? 'passed' : 'failed', false, inPanel);
    }
    show();
  }

  /* ---------- Spaced review (a simple Leitner box per review item) ---------- */
  function reviewBoxes() { const r = lsGet(REVIEW_KEY); return r && typeof r === 'object' && !Array.isArray(r) ? r : {}; }
  function markReview(id, ok) {
    const r = reviewBoxes();
    r[id] = ok ? Math.min(4, (r[id] || 0) + 1) : 0;
    lsSet(REVIEW_KEY, r);
    // What the player has got right at least once stays counted, even after a later miss.
    if (ok && S && S.right) { S.right[id] = 1; autosave(); }
  }
  /* Up to n review questions on history the player has read in the journal,
     those answered wrongly or least often first. */
  function reviewQuestions(n, chapter) {
    const boxes = reviewBoxes();
    const ok = REVIEW.items.filter(it => S.jkeys[it.journal] && (!chapter || it.chapter <= chapter));
    const order = shuffle(ok).sort((a, b) => (boxes[a.id] || 0) - (boxes[b.id] || 0));
    return order.slice(0, n).map(it => {
      const jt = S.journal.find(e => e.key === it.journal);
      return {
        tab: 'From your journal', reviewId: it.id, prompt: it.q, answer: it.answer,
        options: shuffle([it.answer].concat(it.wrongs)), full: it.answer, explain: it.explain,
        lookBack: jt ? jt.title : null
      };
    });
  }

  /* Questions for a knowledge quiz: verses learned in the story, review items from
     the chapter, then sheet questions. Never asks about a verse not yet met. */
  function renderQuiz(id, def, box, practiceOnly, inPanel) {
    box.innerHTML = '<p class="challenge-kind">Knowledge challenge</p><h3>' + esc(def.title) + '</h3>' +
      '<p>' + fmt(def.intro) + '</p><p class="small-note" id="quiz-status">Fetching questions from the family question sheet…</p>' +
      '<div class="stack quiz-start"></div>';
    const startBox = box.querySelector('.quiz-start');
    if (!practiceOnly && !inPanel) addButton(startBox, 'Skip for now', () => finishChallenge(id, 'skipped', false), 'secondary');
    const tabs = def.tabs || [];
    Promise.all(tabs.map(t => (SHEET ? SHEET.loadTab(t) : Promise.resolve({ rows: null, live: false })))).then(results => {
      if (!document.body.contains(box)) return;
      let usedFallback = false;
      let offline = false;
      const questions = [];
      shuffle(S.verses.filter(v => VERSES[v])).slice(0, def.storyVerses || 0).forEach(v => questions.push(verseQuestion(v)));
      reviewQuestions(def.review || 0, def.chapter).forEach(q => questions.push(q));
      results.forEach((res, n) => {
        let rows = res.rows;
        if (!res.live) offline = true;
        if (!rows || rows.length < 4) {
          const fb = def.fallback && def.fallback[tabs[n]];
          rows = fb || (tabs[n] === 'Scripture Memory' ? S.verses.filter(v => VERSES[v]).map(verseRow) : []);
          usedFallback = true;
        }
        shuffle(rows).slice(0, def.perTab || 2).forEach(row => {
          const q = WS.buildQuizQuestion(row, tabs[n], rows, shuffle);
          if (q && q.options && q.options.length >= 2) { if (row.explain) q.explain = row.explain; questions.push(q); }
        });
      });
      const status = box.querySelector('#quiz-status');
      if (status) {
        status.textContent = usedFallback ? 'The question sheet could not be reached, so some questions come from the game itself.' :
          offline ? 'Using questions saved from the last time the sheet was reached.' :
          'Questions from the family question sheet and from your own journal.';
      }
      if (!usedFallback && tabs.indexOf('Scripture Memory') !== -1) {
        const note = document.createElement('p');
        note.className = 'small-note';
        note.textContent = 'Scripture quotations from the family question sheet are from the ESV® Bible (The Holy Bible, English Standard Version®), © 2001 by Crossway, a publishing ministry of Good News Publishers. Used by permission. All rights reserved. Verses quoted in the story itself are from the Geneva Bible or the King James Version, as marked.';
        box.insertBefore(note, startBox);
      }
      if (!questions.length) {
        if (status) status.textContent = 'No questions could be loaded just now. Try again later; skipping costs nothing.';
        return;
      }
      const need = Math.max(1, questions.length - (def.allowMisses != null ? def.allowMisses : 0));
      const begin = addButton(startBox, 'Begin the examination (' + questions.length + ' questions, ' + need + ' right to pass)',
        () => runQuiz(id, def, box, questions, practiceOnly, inPanel, need));
      startBox.insertBefore(begin, startBox.firstChild);
    }).catch(() => {
      const status = box.querySelector('#quiz-status');
      if (status) status.textContent = 'Something went wrong loading the questions. Try again later; skipping costs nothing.';
    });
  }

  function runQuiz(id, def, box, questions, practiceOnly, inPanel, need) {
    let i = 0;
    let right = 0;
    function show() {
      const q = questions[i];
      askQuestion(box, q, {
        kicker: q.tab + ' (' + (i + 1) + ' of ' + questions.length + ')',
        onAnswer: ok => { if (ok) right++; if (q.reviewId) markReview(q.reviewId, ok); if (ok && q.verseId && S.right) { S.right['v:' + q.verseId] = 1; autosave(); } },
        nextLabel: i + 1 < questions.length ? 'Next question' : 'Finish',
        onNext: () => { i++; if (i < questions.length) show(); else done(); }
      });
    }
    function done() {
      if (practiceOnly) {
        box.innerHTML = '<p class="feedback ok" tabindex="-1">You answered ' + right + ' of ' + questions.length + ' correctly.</p>';
        box.firstChild.focus();
        return;
      }
      finishChallenge(id, right >= need ? 'passed' : 'failed', false, inPanel);
    }
    show();
  }

  function openPractice() {
    if (!S) return;
    const ids = Object.keys(CHALLENGES).filter(id => S.done && S.done[id]);
    const reviewable = REVIEW.items.some(it => S.jkeys[it.journal]);
    openPanel('<h2 id="panel-title">Practice and quizzes</h2>' +
      (ids.length || reviewable ? '<p class="small-note">Try any challenge you have reached again. If you skipped it or did not pass, you can still pass it. What you answer correctly counts under "What you have learned".</p><div class="stack" id="practice-list"></div>'
        : '<p>You have not reached any challenges yet.</p>') +
      '<section class="challenge" id="practice-box" hidden></section>');
    const list = document.getElementById('practice-list');
    const box = document.getElementById('practice-box');
    ids.forEach(id => {
      const def = CHALLENGES[id];
      const forReward = S.done[id] !== 'passed';
      addButton(list, (def.type === 'hema' ? 'Practice: ' : 'Quiz: ') + def.title + (forReward ? (def.type === 'quiz' ? ' (try again)' : ' (try again for the reward)') : ''), () => {
        list.remove();
        box.hidden = false;
        if (def.type === 'hema') renderHema(id, def, box, !forReward, forReward);
        else renderQuiz(id, def, box, !forReward, forReward);
      }, forReward ? '' : 'secondary');
    });
    if (reviewable) {
      addButton(list, 'Review: questions from your journal', () => {
        list.remove();
        box.hidden = false;
        const qs = reviewQuestions(5);
        let i = 0, right = 0;
        (function show() {
          askQuestion(box, qs[i], {
            kicker: 'Review (' + (i + 1) + ' of ' + qs.length + ')',
            onAnswer: ok => { if (ok) right++; markReview(qs[i].reviewId, ok); },
            nextLabel: i + 1 < qs.length ? 'Next question' : 'Finish',
            onNext: () => {
              i++;
              if (i < qs.length) show();
              else { box.innerHTML = '<p class="feedback ok" tabindex="-1">You answered ' + right + ' of ' + qs.length + ' correctly. Questions you missed will come up first next time.</p>'; box.firstChild.focus(); }
            }
          });
        })();
      }, 'secondary');
    }
  }

  /* ---------- End of chapter: what you learned ---------- */
  function renderChapterReview(ch, box) {
    const info = REVIEW.chapters[ch.id];
    if (!info) { box.remove(); return; }
    const deeds = (info.deeds || []).filter(d => S.flags[d.flag]);
    box.innerHTML = '<h2>What you learned in Chapter ' + ch.id + '</h2>' +
      '<p class="small-note">Three quick questions from your journal, then a timeline. Nothing here can be lost; it is for remembering.</p>' +
      '<div class="review-q"></div>' +
      '<div class="review-rest" hidden>' +
        '<h3>The story so far</h3><p>' + esc(info.recap) + '</p>' +
        (deeds.length ? '<h3>Your deeds</h3><ul class="simple-list deeds">' + deeds.map(d => '<li>' + esc(d.text) + '</li>').join('') + '</ul>' : '') +
        (info.branchMoments ? '<p class="small-note">' + info.branchMoments + ' moments in this chapter could have gone another way.</p>' : '') +
      '</div>';
    const qbox = box.querySelector('.review-q');
    const rest = box.querySelector('.review-rest');
    const qs = reviewQuestions(3, ch.id);
    let i = 0, right = 0;
    function show() {
      if (i >= qs.length) { timeline(); return; }
      askQuestion(qbox, qs[i], {
        kicker: 'Remember (' + (i + 1) + ' of ' + qs.length + ')',
        scroll: false, focus: false,
        onAnswer: ok => {
          if (ok) right++;
          markReview(qs[i].reviewId, ok);
          const l = document.getElementById('learned-now');
          if (l) l.innerHTML = learnedHtml();
        },
        nextLabel: i + 1 < qs.length ? 'Next question' : 'On to the timeline',
        onNext: () => { i++; show(); }
      });
    }
    function timeline() {
      const events = info.timeline || [];
      if (!events.length) { finish(); return; }
      let placed = [], firstTry = 0, missed = false;
      function draw() {
        const left = shuffleOnce.filter(e => placed.indexOf(e) === -1);
        qbox.innerHTML = '<p class="challenge-kind">Timeline</p>' +
          '<h3 class="q-prompt" tabindex="-1">Put these events in order: tap the earliest first. Try to get each one right first time.</h3>' +
          '<ol class="timeline-done">' + placed.map(e => '<li><strong>' + esc(e.when) + ':</strong> ' + esc(e.what) + '</li>').join('') + '</ol>' +
          '<ul class="choices timeline-left"></ul><div class="mc-after" role="status" aria-live="polite"></div>';
        const list = qbox.querySelector('.timeline-left');
        renderedAt = Date.now();
        left.forEach(e => {
          const li = document.createElement('li');
          const b = document.createElement('button');
          b.type = 'button';
          b.className = 'choice';
          b.textContent = e.what;
          b.addEventListener('click', ev => {
            if (tooSoon() || ev.detail > 1) return;
            const next = events.filter(x => placed.indexOf(x) === -1).sort((a, c) => a.order - c.order)[0];
            const after = qbox.querySelector('.mc-after');
            if (e === next) {
              placed.push(e);
              if (!missed) firstTry++;
              missed = false;
              if (placed.length === events.length) {
                draw();
                qbox.querySelector('.mc-after').innerHTML = '<p class="feedback ' + (firstTry === events.length ? 'ok' : 'no') + '">' +
                  (firstTry === events.length ? 'All ' + events.length + ' in order, every one first time. Well done.' :
                    'All in order now. You placed ' + firstTry + ' of ' + events.length + ' right first time.') + '</p>';
                finish();
              } else {
                draw();
                const f = qbox.querySelector('.timeline-left button');
                if (f) f.focus({ preventScroll: true });
              }
            } else {
              missed = true;
              after.innerHTML = '<p class="feedback no">Not yet. Something on the list came before that. (' + esc(e.what) + ' was ' + esc(e.when) + '.)</p>';
            }
          });
          li.appendChild(b);
          list.appendChild(li);
        });
      }
      const shuffleOnce = shuffle(events);
      draw();
    }
    function finish() { rest.hidden = false; }
    if (qs.length) show(); else timeline();
  }

  /* ---------- Results: the Lamp, what you have learned, your character ---------- */
  function chapterSummaryHtml(ch) {
    const info = REVIEW.chapters[ch.id] || {};
    const costs = (info.costs || []).filter(c => S.flags[c.flag]);
    const g = info.grew;
    return '<section class="summary">' +
      '<h2>' + esc(S.name) + ' at the end of Chapter ' + ch.id + '</h2>' +
      lampHtml() +
      (costs.length ? '<h3>What it cost you</h3><ul class="simple-list">' + costs.map(c => '<li>' + esc(c.text) + '</li>').join('') + '</ul>' : '') +
      '<div id="learned-now">' + learnedHtml() + '</div>' +
      (g ? '<h3>What grew from it: ' + esc(g.title) + '</h3><dl class="grew">' +
        '<dt>Fact</dt><dd>' + esc(g.fact) + '</dd><dt>The Bible teaches</dt><dd>' + esc(g.bible) + '</dd>' +
        '<dt>Interpretation</dt><dd>' + esc(g.interpretation) + '</dd></dl>' : '') +
      characterHtml() + itemsHtml() +
      (info.family ? '<aside class="think"><h2>Talk about it at home</h2><p>' + esc(info.family) + '</p></aside>' : '') +
      '</section>';
  }

  function lampSvg(lit) {
    return '<svg class="lamp-pic' + (lit ? ' lit' : '') + '" viewBox="0 0 32 40" aria-hidden="true">' +
      '<circle class="lamp-glow" cx="16" cy="22" r="15"/>' +
      '<g fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">' +
      '<circle cx="16" cy="4" r="2.5"/><path d="M8 13 16 7l8 6z"/><path d="M9 13v18h14V13M7 31h18l-2 4H9z"/></g>' +
      '<path class="lamp-flame" d="M16 17c-3 4-3 8 0 10 3-2 3-6 0-10z"/></svg>';
  }
  function lampHtml() {
    const heart = LAMPS.heartLit(S);
    const row = (lit, name, meaning, body) => '<li class="lamp-row' + (lit ? ' lit' : '') + '">' + lampSvg(lit) +
      '<div><strong>' + esc(name) + '</strong><span class="sr-only">' + (lit ? ' (lit)' : ' (not lit)') + '</span> ' +
      '<span class="lamp-meaning">' + esc(meaning) + '</span>' + body + '</div></li>';
    return '<h3>The Lamp</h3><p class="small-note">Where has God\'s Word gone because you were faithful?</p><ul class="lamps">' +
      row(heart, 'The Heart', 'Lit by Christ. It is His gift, and cannot be earned.', '<p>' + (heart ? 'You trusted Christ alone to save you.' : 'Not lit yet.') + '</p>') +
      LAMPS.status(S).map(l => row(!!l.deeds.length, l.name, l.meaning,
        l.deeds.length ? l.deeds.map(d => '<p>' + esc(d) + '</p>').join('') : '<p>Not lit yet.</p>')).join('') +
      '</ul><p class="small-note">The order, from the heart to the home, the church, the town and the nation, follows how Christian historians such as Stephen McDowell believe God uses His Word to change a people (interpretation).</p>';
  }

  // The real player's learning: counts that only ever rise, and never change the hero.
  function learnedHtml() {
    const right = S.right || {};
    const hist = REVIEW.items.filter(it => S.jkeys[it.journal]);
    const verses = S.verses.filter(v => VERSES[v]);
    const known = verses.filter(v => right['v:' + v]);
    const seenW = LAMPS.met(S);
    return '<h3>What you have learned</h3>' +
      '<p><strong>His Story:</strong> ' + hist.filter(it => right[it.id]).length + ' of ' + hist.length + ' history questions answered correctly so far.</p>' +
      '<p><strong>His Word:</strong> ' + known.length + ' of ' + verses.length + ' verses remembered so far.</p>' +
      (verses.length ? '<ul class="simple-list verse-list">' + verses.map(v => '<li>' + esc(VERSES[v].ref) + (right['v:' + v] ? ' <span class="known">remembered</span>' : '') + '</li>').join('') + '</ul>' : '') +
      '<p><strong>Witnesses:</strong> ' + (seenW.length ? seenW.length + ' met so far. These were real people.' : 'none met yet.') + '</p>' +
      seenW.map(w => '<details class="witness"><summary>' + esc(w.name) + ' <span class="small-note">(' + esc(w.when) + ')</span></summary>' +
        '<p><strong>What it cost:</strong> ' + esc(w.cost) + '</p><p><strong>What they passed on:</strong> ' + esc(w.gave) + '</p></details>').join('') +
      '<p class="small-note">To raise these counts, use Menu, then Practice and quizzes.</p>';
  }

  function characterHtml() {
    return '<h3>Your character</h3>' + WS.BAR_STATS.map(k => {
      const v = S.stats[k] || 0;
      return '<div class="stat"><span>' + esc(WS.STAT_LABELS[k]) + '</span>' +
        '<span class="bar" aria-hidden="true"><span style="width:' + (v / WS.STAT_MAX * 100) + '%"></span></span>' +
        '<span class="num">' + v + '</span></div><p class="small-note stat-meaning">' + esc(WS.STAT_MEANINGS[k]) + '</p>';
    }).join('') +
      '<h3>People</h3><ul class="simple-list">' + WS.peopleLines(S).map(p => '<li>' + esc(p) + '</li>').join('') + '</ul>';
  }

  function itemsHtml() {
    if (!S.items.length) return '';
    return '<h3>Carrying</h3><ul class="simple-list">' +
      S.items.map(i => '<li>' + esc(WS.ITEM_LABELS[i] || i) + '</li>').join('') + '</ul>';
  }

  /* ---------- Panels ---------- */
  function openPanel(html) {
    const opening = panel.hidden;
    const titleText = el => { const t = el.querySelector('#panel-title'); return t ? t.textContent : ''; };
    const before = opening ? null : titleText(panelBody);
    const keepTop = panel.scrollTop;
    // Only remember where focus was when the panel first opens, not when it redraws itself.
    if (opening) { lastFocus = document.activeElement; pageScrollY = window.scrollY; }
    stopReading();
    panelBody.innerHTML = html;
    panel.hidden = false;
    // A redraw of the same panel (a journal filter, a Menu setting) stays where the reader was;
    // a different panel (Menu > Move to another device) starts at its top.
    panel.scrollTop = before !== null && before === titleText(panelBody) ? keepTop : 0;
    // Make the page behind truly unreachable while the panel is open.
    app.inert = true;
    topbar.inert = true;
    document.documentElement.classList.add('panel-open');
    document.body.classList.add('panel-open');
    if (opening && window.visualViewport) {
      visualViewport.addEventListener('resize', fitPanel);
      visualViewport.addEventListener('scroll', fitPanel);
      fitPanel();
    }
    const title = document.getElementById('panel-title');
    if (title) { title.setAttribute('tabindex', '-1'); title.focus({ preventScroll: true }); }
  }
  /* iPhone Safari: the on-screen keyboard covers the bottom of a fixed panel without
     shrinking it, so the last field and its button could not be scrolled into sight.
     Keep the panel the size of the part of the screen that is actually visible. */
  function fitPanel() {
    const vv = window.visualViewport;
    if (!vv || panel.hidden) return;
    panel.style.top = vv.offsetTop + 'px';
    panel.style.height = vv.height + 'px';
    panel.style.bottom = 'auto';
  }
  function closePanel() {
    if (panel.hidden) return;
    panel.hidden = true;
    panelBody.innerHTML = '';
    if (window.visualViewport) {
      visualViewport.removeEventListener('resize', fitPanel);
      visualViewport.removeEventListener('scroll', fitPanel);
    }
    panel.style.top = panel.style.height = panel.style.bottom = '';
    app.inert = false;
    topbar.inert = false;
    document.documentElement.classList.remove('panel-open');
    document.body.classList.remove('panel-open');
    // The keyboard can push the page behind the panel; put it back where the reader left it.
    if (Math.abs(window.scrollY - pageScrollY) > 1) window.scrollTo(0, pageScrollY);
    if (lastFocus && document.body.contains(lastFocus) && !topbar.hidden) lastFocus.focus({ preventScroll: true });
  }

  /* Scroll so el's top sits just below the sticky top bar (or at the top of the panel).
     Done by hand: some Safari versions ignore scroll-padding-top in scrollIntoView.
     onlyIfNeeded: leave the page alone when el's top is already in the upper part of the screen. */
  function scrollToTop(el, onlyIfNeeded) {
    if (!el || !el.isConnected) return;
    const top = el.getBoundingClientRect().top;
    if (panel.contains(el)) {
      panel.scrollTop += top - panel.getBoundingClientRect().top - 8;
      return;
    }
    const bar = topbar.hidden ? 0 : topbar.offsetHeight;
    const seen = window.visualViewport ? visualViewport.height : window.innerHeight;
    if (onlyIfNeeded && top >= bar && top <= seen * 0.4) return;
    window.scrollTo(0, Math.max(0, top + window.scrollY - bar - 8));
  }

  function openCharacter() {
    if (!S) return;
    openPanel(
      '<h2 id="panel-title">' + esc(S.name) + '</h2>' +
      '<p class="when">' + esc(sceneLabel(S)) + '</p>' +
      lampHtml() + characterHtml() + itemsHtml() + learnedHtml() +
      '<p class="small-print">Character runs from 0 to 10. Only what you do is measured here. God alone sees the heart (1 Samuel 16:7).</p>'
    );
  }

  const JOURNAL_TYPES = [
    ['all', 'All'],
    ['event', 'Your story'],
    ['verse', 'Verses'],
    ['history', 'History'],
    ['training', 'Training'],
    ['glossary', 'Glossary'],
    ['invented', 'Invented words'],
    ['note', 'Notes']
  ];
  const TYPE_LABEL = { event: 'Your story', verse: 'Verse', history: 'History', training: 'Training', glossary: 'Glossary', invented: 'Invented words', note: 'Note' };

  function openJournal(filter) {
    if (!S) return;
    const f = typeof filter === 'string' ? filter : 'all';
    const entries = S.journal.filter(e => f === 'all' || e.type === f).slice().reverse();
    const filters = JOURNAL_TYPES.map(([k, label]) =>
      '<button type="button" data-filter="' + k + '" aria-pressed="' + (k === f) + '">' + label + '</button>'
    ).join('');
    const body = entries.length ? entries.map(entryHtml).join('') : '<p>Nothing here yet.</p>';
    openPanel('<h2 id="panel-title">Journal</h2><div class="filters">' + filters + '</div>' + body);
    panelBody.querySelectorAll('[data-filter]').forEach(b => {
      b.addEventListener('click', () => {
        openJournal(b.getAttribute('data-filter'));
        const again = panelBody.querySelector('[data-filter="' + b.getAttribute('data-filter') + '"]');
        if (again) again.focus();
      });
    });
  }

  function entryHtml(e) {
    let inner = '';
    if (e.type === 'verse' && VERSES[e.verse]) {
      const v = VERSES[e.verse];
      inner = verseHtml(e.verse) +
        '<p><strong>In the Bible:</strong> ' + esc(v.setting) + '</p>' +
        '<p><strong>Why it mattered then:</strong> ' + esc(v.why) + '</p>';
    } else if (e.text) {
      inner = '<p>' + fmt(e.text) + '</p>';
    }
    return '<div class="entry"><span class="tag">' + esc(TYPE_LABEL[e.type] || e.type) + ' &middot; Chapter ' + esc(e.chapter) + '</span>' +
      '<h3>' + fmt(e.title) + '</h3>' + inner + '</div>';
  }

  function openMenu() {
    openPanel(
      '<h2 id="panel-title">Menu</h2>' +
      '<div class="stack" id="menu-buttons"></div>' +
      '<p class="small-print">Your progress is saved automatically after every choice.</p>'
    );
    const box = document.getElementById('menu-buttons');
    addButton(box, 'Save and load', openSaves);
    addButton(box, 'Practice and quizzes', openPractice, 'secondary');
    const ch = CHAPTERS[S && S.chapter];
    if (ch && ch.intro) addButton(box, 'Read the introduction: ' + ch.intro.title, () => openPanel(introHtml(ch, true)), 'secondary');
    addButton(box, document.documentElement.classList.contains('large-text') ? 'Normal text size' : 'Larger text', () => { toggleLargeText(); openMenu(); }, 'secondary');
    addButton(box, (lsGet(PREF_KEY) || {}).plainAll ? 'Plain English: hide all explanations' : 'Plain English: show all explanations',
      () => { togglePlainAll(); openMenu(); }, 'secondary');
    addButton(box, 'For parents: progress and talking points', () => { window.location.href = 'parent.html'; }, 'secondary');
    addButton(box, 'Title screen', showTitle, 'secondary');
    addButton(box, 'Delete all saves', () => {
      if (window.confirm('Delete your autosave, all saved spots and your review history from this browser? This cannot be undone. (Your text-size settings and the cached quiz questions are kept.)')) {
        [AUTO_KEY, SAVE_KEY, SPOTS_KEY, UNDO_KEY, REVIEW_KEY].forEach(lsDel); showTitle();
      }
    }, 'secondary');
  }

  /* ---------- Save and load ----------
     Saved spots live in this browser; a file carries one game anywhere. Loading anything
     first keeps the game it replaces, so one tap of Undo brings it back. */
  function spots() {
    const a = lsGet(SPOTS_KEY);
    return Array.isArray(a) ? a.filter(x => x && x.id && x.game && typeof x.game === 'object') : [];
  }
  const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

  // The one manual save of older versions becomes the first saved spot.
  function importOldSlot() {
    const old = lsGet(SAVE_KEY);
    if (!old || !repairSave(old)) return;
    if (lsSet(SPOTS_KEY, spots().concat([{ id: newId(), at: old.savedAt || new Date().toISOString(), game: old }]))) lsDel(SAVE_KEY);
  }

  function saveSpot() {
    if (!S) return false;
    const ok = lsSet(SPOTS_KEY, [{ id: newId(), at: new Date().toISOString(), game: S }].concat(spots()));
    toast([ok ? 'Spot saved: ' + whereIs(S) : 'Could not save. This browser is blocking storage, or it is full: delete an old spot, or save to a file.']);
    return ok;
  }

  function whereIs(g) {
    const sc = CHAPTERS[g.chapter] && CHAPTERS[g.chapter].scenes[g.scene];
    return (sc && (sc.when || sc.title)) || sceneLabel(g);
  }
  function shortDate(at) {
    const d = new Date(at);
    return isNaN(d) ? '' : d.toLocaleString([], { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
  }
  function spotDetail(g) {
    const lit = LAMPS.status(g).filter(l => l.deeds.length).map(l => l.name);
    return Object.keys(g.seen || {}).length + ' scenes in. Lamps: ' + (lit.length ? lit.join(', ') : 'none yet') + '. ' +
      WS.BAR_STATS.map(k => WS.STAT_LABELS[k] + ' ' + (g.stats[k] || 0)).join(', ') + '.';
  }

  // Keep the current game before something replaces it. False if there is one and it could not be kept.
  function stashUndo() {
    const cur = S || lsGet(AUTO_KEY);
    if (!cur) return true;
    return lsSet(UNDO_KEY, { at: new Date().toISOString(), game: cur });
  }
  function confirmLoad(game) {
    return !(S || lsGet(AUTO_KEY)) || window.confirm('Load ' + game.name + ', ' + whereIs(game) + '? It replaces the game you are playing. You can undo this in Save and load.');
  }
  /* review: spaced-review boxes that came with a file or code. The better result of each is
     kept, because what the player has learned should never go backwards. */
  function replaceGame(game, review) {
    if (!stashUndo() && !window.confirm('This browser could not keep a copy of your current game, so you would not be able to undo this. Load anyway?')) return;
    if (review) {
      const mine = reviewBoxes();
      REVIEW.items.forEach(it => {
        const n = Math.min(4, Math.floor(Number(review[it.id])));
        if (n >= 0 && !(mine[it.id] >= n)) mine[it.id] = n;
      });
      lsSet(REVIEW_KEY, mine);
    }
    pending = [];
    closePanel();
    loadState(game);
  }

  function openSaves() {
    const undo = lsGet(UNDO_KEY);
    const undoGame = undo && repairSave(undo.game);
    const list = spots();
    openPanel('<h2 id="panel-title">Save and load</h2>' +
      (undoGame ? '<div class="stack" id="undo-box"></div>' : '') +
      (S ? '<h3>Save</h3><p class="small-note">You are at: ' + esc(whereIs(S)) + '.</p><div class="stack" id="save-buttons"></div>' : '') +
      '<h3>Saved spots</h3>' + (list.length ? '<ul class="spots" id="spots"></ul>' : '<p>None yet.' + (S ? ' Tap Save this spot to keep your place and come back to it later.' : '') + '</p>') +
      '<h3>From a file</h3><div class="stack" id="file-buttons"></div>' +
      '<input type="file" id="load-file" accept="application/json,.json" hidden>' +
      '<p id="file-msg" class="feedback no" role="alert" hidden></p>' +
      '<p class="small-print">Saved spots stay in this browser, and are lost if its website data is erased. A file is safer, and works on any device. Nothing is sent online by the game.</p>');

    if (undoGame) addButton(document.getElementById('undo-box'), 'Undo: go back to ' + undoGame.name + ', ' + whereIs(undoGame), () => replaceGame(undoGame), 'secondary');
    if (S) {
      const b = document.getElementById('save-buttons');
      addButton(b, 'Save this spot', () => { if (!tooSoon() && saveSpot()) { openSaves(); renderedAt = Date.now(); } });
      addButton(b, 'Save to a file', saveFile, 'secondary');
    }
    const ul = document.getElementById('spots');
    list.forEach(sp => {
      const g = repairSave(sp.game);
      const li = document.createElement('li');
      const title = g ? g.name + ', ' + whereIs(g) : 'A game this version cannot read';
      li.innerHTML = '<strong>' + esc(title) + '</strong><span class="small-note">Saved ' + esc(shortDate(sp.at)) + '. ' + (g ? esc(spotDetail(g)) : '') + '</span><div class="spot-buttons"></div>';
      ul.appendChild(li);
      const bs = li.querySelector('.spot-buttons');
      if (g) addButton(bs, 'Go to this spot', () => replaceGame(g)).setAttribute('aria-label', 'Go to this spot: ' + title + ', saved ' + shortDate(sp.at));
      addButton(bs, 'Delete', () => {
        if (!window.confirm('Delete this saved spot? ' + title + ', saved ' + shortDate(sp.at) + '. This cannot be undone.')) return;
        lsSet(SPOTS_KEY, spots().filter(x => x.id !== sp.id));
        openSaves();
      }, 'secondary').setAttribute('aria-label', 'Delete this spot: ' + title + ', saved ' + shortDate(sp.at));
    });
    const input = document.getElementById('load-file');
    const fb = document.getElementById('file-buttons');
    addButton(fb, 'Load a file', () => input.click(), 'secondary');
    addButton(fb, 'Use a save code', openSaveCode, 'secondary');
    input.addEventListener('change', () => { if (input.files[0]) loadFile(input.files[0]); input.value = ''; });
  }

  let sharing = false;
  async function saveFile() {
    if (!S || sharing) return;
    sharing = true;
    try {
      const now = new Date();
      const day = now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0') + '-' + String(now.getDate()).padStart(2, '0');
      const name = ('Word and Sword ' + S.name + ' ' + whereIs(S) + ' ' + day).replace(/[^\p{L}\p{N}-]+/gu, '-') + '.json';
      const data = JSON.stringify({ app: 'the-word-and-the-sword', version: 1, saved: now.toISOString(), game: S, review: reviewBoxes() });
      const file = new File([data], name, { type: 'application/json' });
      // Phones and tablets: the share sheet, with Save to Files. Computers: an ordinary download.
      const touch = window.matchMedia && matchMedia('(pointer: coarse)').matches;
      if (touch && navigator.canShare && navigator.canShare({ files: [file] })) {
        try { await navigator.share({ files: [file] }); toast(['File made. Check that it is where you put it.']); }
        catch (e) { if (!e || e.name !== 'AbortError') toast(['The share sheet did not open. Please try again.']); }
        return;
      }
      const a = document.createElement('a');
      a.href = URL.createObjectURL(file);
      a.download = name;
      document.body.appendChild(a);
      a.click();
      setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
      toast(['File saved to your Downloads.']);
    } finally { sharing = false; }
  }

  // A saved file, or a text file holding a save code. Returns { game, review } or { error }.
  async function readSaveText(text) {
    let o = null;
    try { o = JSON.parse(text); } catch (e) { /* not a save file; perhaps a code */ }
    if (o && o.app === 'the-word-and-the-sword') {
      const game = repairSave(o.game);
      return game ? { game, review: o.review && typeof o.review === 'object' ? o.review : null } : { error: 'That file is damaged, and the game in it cannot be read.' };
    }
    if (!o && findSaveCode(text)) return readSaveCode(text);
    return { error: 'That is not a saved game from The Word and the Sword. Look for a file whose name starts with Word-and-Sword.' };
  }
  async function loadFile(file) {
    let r;
    try { r = file.size > 5e6 ? { error: 'That file is too big to be a saved game.' } : await readSaveText(await file.text()); }
    catch (e) { r = { error: 'That file could not be read. Please try again.' }; }
    const msg = document.getElementById('file-msg');
    if (r.error) {
      if (msg) { msg.textContent = r.error; msg.hidden = false; scrollToTop(msg, true); }
      return;
    }
    if (msg) msg.hidden = true;
    if (confirmLoad(r.game)) replaceGame(r.game, r.review);
  }

  /* ---------- Save codes: carry a game to another device ----------
     The whole game (and the spaced-review boxes) as one block of text the player
     copies, sends to himself and pastes on the other device. Nothing goes online.
     "WS3:" = the short code (below), made by browsers with CompressionStream;
     "WS2:" = the whole save, deflated then base64 (made before WS3; still read);
     "WS1:" = plain base64 of the UTF-8 JSON (made by older browsers). */
  function b64FromBytes(bytes) {
    let s = '';
    for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
    return btoa(s);
  }
  function bytesFromB64(b64) {
    const s = atob(b64);
    const out = new Uint8Array(s.length);
    for (let i = 0; i < s.length; i++) out[i] = s.charCodeAt(i);
    return out;
  }
  async function streamBytes(bytes, stream) {
    const res = new Response(new Blob([bytes]).stream().pipeThrough(stream));
    return new Uint8Array(await res.arrayBuffer());
  }
  /* "WS3:" (the short code) leaves out what the game files already hold.
     Every journal entry written from the story, an action or a challenge is sent
     as its chapter and a short fingerprint of its words ("1.k3j9x0"), and the
     loading device finds the words in its own copy of the game. Entries the game
     builds itself (such as verses learned) go whole. jkeys are rebuilt from the
     journal, and fields still at their starting values are left out (the save
     repair fills them back in). Then deflate, and URL-safe base64 without padding. */
  function entryPrint(e) {
    const s = [e.type || 'event', e.title || '', e.key || '', e.text || '', e.verse || '', e.year || ''].join('\u0001');
    let h = 0x811c9dc5;                          // FNV-1a, 32 bits
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193); }
    return (h >>> 0).toString(36);
  }
  let journalCatalog = null;
  function catalog() {
    if (journalCatalog) return journalCatalog;
    journalCatalog = {};
    const seen = new Set();
    (function walk(o) {
      if (!o || typeof o !== 'object' || seen.has(o)) return;
      seen.add(o);
      if (Array.isArray(o.journal)) o.journal.forEach(j => {
        if (!j || typeof j !== 'object' || !j.title) return;
        const e = { type: j.type || 'event', title: j.title };
        ['key', 'text', 'verse', 'year'].forEach(k => { if (j[k]) e[k] = j[k]; });
        journalCatalog[entryPrint(e)] = e;
      });
      Object.keys(o).forEach(k => walk(o[k]));
    })([CHAPTERS, ACTIONS, CHALLENGES]);
    return journalCatalog;
  }
  function packGame(state) {
    const g = JSON.parse(JSON.stringify(state));
    delete g.savedAt; delete g.jkeys;
    const cat = catalog();
    g.journal = (g.journal || []).map(e => {
      const p = entryPrint(e);
      return cat[p] ? e.chapter + '.' + p : e;
    });
    const fresh = WS.newState(g.name);
    Object.keys(fresh).forEach(k => {
      if (k !== 'name' && k !== 'v' && JSON.stringify(g[k]) === JSON.stringify(fresh[k])) delete g[k];
    });
    if (g.seen && typeof g.seen === 'object') g.seen = Object.keys(g.seen).filter(k => g.seen[k]);
    return g;
  }
  function unpackGame(g) {
    if (!g || typeof g !== 'object') return null;
    const cat = catalog();
    if (Array.isArray(g.seen)) { const o = {}; g.seen.forEach(k => { o[k] = true; }); g.seen = o; }
    if (!g.stats) g.stats = WS.newState(g.name || 'Thomas').stats;
    g.journal = (Array.isArray(g.journal) ? g.journal : []).map(x => {
      if (typeof x !== 'string') return x;
      const dot = x.indexOf('.');
      const e = cat[x.slice(dot + 1)];
      // Not in this copy of the game (its words have changed since): left out.
      return e ? Object.assign({ chapter: +x.slice(0, dot) || 1 }, JSON.parse(JSON.stringify(e))) : null;
    }).filter(Boolean);
    g.jkeys = {};
    g.journal.forEach(e => { g.jkeys[e.key || (e.type + '|' + e.title + '|' + (e.text || ''))] = 1; });
    return g;
  }
  const b64url = b => b.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const b64std = b => { const s = b.replace(/-/g, '+').replace(/_/g, '/'); return s + '==='.slice((s.length + 3) % 4); };

  async function makeSaveCode() {
    const rv = reviewBoxes();
    const payload = { g: packGame(S) };
    if (Object.keys(rv).length) payload.r = rv;
    const bytes = new TextEncoder().encode(JSON.stringify(payload));
    if (typeof CompressionStream === 'function') {
      try { return 'WS3:' + b64url(b64FromBytes(await streamBytes(bytes, new CompressionStream('deflate-raw')))); } catch (e) { /* fall through */ }
    }
    // Older browsers: the full save, uncompressed (long, but any browser can read it).
    const copy = JSON.parse(JSON.stringify(S));
    delete copy.savedAt;
    return 'WS1:' + b64FromBytes(new TextEncoder().encode(JSON.stringify({ game: copy, review: rv })));
  }
  /* Raw DEFLATE decoder (RFC 1951), so reading a code never depends on the browser:
     some phone browsers lack DecompressionStream or its 'deflate-raw' format.
     Throws on a damaged or incomplete code. */
  const LBASE = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258];
  const LEXT = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0];
  const DBASE = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577];
  const DEXT = [0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13];
  function inflateRaw(src) {
    let pos = 0, buf = 0, cnt = 0;
    const out = [];
    function bits(n) {
      let v = buf;
      while (cnt < n) { if (pos >= src.length) throw new Error('incomplete'); v |= src[pos++] << cnt; cnt += 8; }
      buf = v >>> n; cnt -= n;
      return v & ((1 << n) - 1);
    }
    function table(lengths) {
      const count = new Array(16).fill(0), offs = new Array(16).fill(0), symbol = [];
      lengths.forEach(l => { count[l]++; });
      count[0] = 0;
      for (let l = 1; l < 16; l++) offs[l] = offs[l - 1] + count[l - 1];
      lengths.forEach((l, s) => { if (l) symbol[offs[l]++] = s; });
      return { count, symbol };
    }
    function decode(h) {
      let code = 0, first = 0, index = 0;
      for (let l = 1; l < 16; l++) {
        code |= bits(1);
        const c = h.count[l];
        if (code - c < first) return h.symbol[index + (code - first)];
        index += c; first = (first + c) << 1; code <<= 1;
      }
      throw new Error('bad code');
    }
    let last;
    do {
      last = bits(1);
      const type = bits(2);
      if (type === 0) {
        buf = 0; cnt = 0;
        if (pos + 4 > src.length) throw new Error('incomplete');
        const len = src[pos] | (src[pos + 1] << 8);
        pos += 4;
        if (pos + len > src.length) throw new Error('incomplete');
        for (let i = 0; i < len; i++) out.push(src[pos++]);
        continue;
      }
      let lit, dist;
      if (type === 1) {
        const l = [];
        for (let i = 0; i < 288; i++) l.push(i < 144 ? 8 : i < 256 ? 9 : i < 280 ? 7 : 8);
        lit = table(l); dist = table(new Array(30).fill(5));
      } else if (type === 2) {
        const nlen = bits(5) + 257, ndist = bits(5) + 1, ncode = bits(4) + 4;
        const order = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15];
        const cl = new Array(19).fill(0);
        for (let i = 0; i < ncode; i++) cl[order[i]] = bits(3);
        const ch = table(cl);
        const lens = [];
        while (lens.length < nlen + ndist) {
          const sym = decode(ch);
          if (sym < 16) lens.push(sym);
          else {
            let rep, val = 0;
            if (sym === 16) { if (!lens.length) throw new Error('bad code'); val = lens[lens.length - 1]; rep = 3 + bits(2); }
            else if (sym === 17) rep = 3 + bits(3);
            else rep = 11 + bits(7);
            while (rep--) lens.push(val);
          }
        }
        lit = table(lens.slice(0, nlen)); dist = table(lens.slice(nlen, nlen + ndist));
      } else throw new Error('bad block');
      for (;;) {
        const sym = decode(lit);
        if (sym < 256) out.push(sym);
        else if (sym === 256) break;
        else {
          const i = sym - 257;
          if (i >= 29) throw new Error('bad code');
          const len = LBASE[i] + bits(LEXT[i]);
          const d = decode(dist);
          if (d >= 30) throw new Error('bad code');
          const back = DBASE[d] + bits(DEXT[d]);
          if (back > out.length) throw new Error('bad code');
          for (let k = 0; k < len; k++) out.push(out[out.length - back]);
        }
      }
    } while (!last);
    return new Uint8Array(out);
  }

  /* Find the code in whatever was pasted: a whole email or message is fine.
     Spaces, line breaks and invisible characters added by mail and chat apps are
     dropped, and the long dashes phones sometimes swap in are put back. */
  function findSaveCode(text) {
    const t = String(text || '')
      .replace(/[\u2010-\u2015\u2212\uFE58\uFE63\uFF0D]/g, '-')
      .replace(/[\s\u200B-\u200D\u2060\uFEFF\u00AD]+/g, '');
    return t.match(/WS([123]):([A-Za-z0-9+/=_-]+)/i);
  }
  /* Returns { game, review }, or { error } with a message for the player.
     All three code kinds are read the same way on every browser. */
  async function readSaveCode(text) {
    const m = findSaveCode(text);
    if (!m) return { error: 'There is no save code in what you pasted. A save code starts with WS3: (or WS2: or WS1:). Copy the whole code and try again.' };
    const kind = m[1];
    const damaged = { error: 'That save code is incomplete or has been changed. Copy all of it again, from WS' + kind + ': to the very last letter, and paste it here.' };
    let o;
    try {
      let bytes = bytesFromB64(kind === '3' ? b64std(m[2]) : m[2]);
      if (kind !== '1') bytes = inflateRaw(bytes);
      o = JSON.parse(new TextDecoder().decode(bytes));
    } catch (e) { return damaged; }
    try {
      const raw = kind === '3' ? unpackGame(o && o.g) : (o && o.game);
      const game = repairSave(raw);
      if (!game) return damaged;
      const rv = kind === '3' ? o.r : o.review;
      const review = rv && typeof rv === 'object' && !Array.isArray(rv) ? rv : null;
      return { game, review };
    } catch (e) { return damaged; }
  }

  function openSaveCode() {
    openPanel(
      '<h2 id="panel-title">Use a save code</h2>' +
      '<p class="small-note">A save code is your game as a block of text. A file is easier; use a code where files do not work.</p>' +
      '<div class="stack" id="code-back"></div>' +
      (S ?
        '<h3>1. Copy this game</h3>' +
        '<p>This code holds your whole game: ' + esc(S.name) + ', ' + esc(sceneLabel(S)) + ', with your journal and verses. ' +
          'Copy it and send it to yourself, by email or a message.</p>' +
        '<textarea id="code-out" class="save-code" rows="4" readonly aria-label="Your save code">Making your code…</textarea>' +
        '<div class="stack" id="code-out-buttons"></div>' +
        '<h3>2. On the other device</h3>' +
        '<p>Open the game there, choose <strong>Save and load</strong>, then <strong>Use a save code</strong>, and paste the code.</p>'
        : '') +
      '<h3>' + (S ? 'Or load a code here' : 'Paste your save code') + '</h3>' +
      '<p>Paste a code you copied. It replaces the game you are playing, and you can undo that in Save and load.</p>' +
      '<textarea id="code-in" class="save-code" rows="4" aria-label="Paste a save code" placeholder="WS3:…" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false"></textarea>' +
      '<div class="stack" id="code-in-buttons"></div>' +
      '<p id="code-msg" class="feedback no" role="alert" hidden></p>' +
      '<p class="small-print">The code stays on your devices: nothing is sent online. It contains only this game (your hero\'s name and progress).</p>'
    );
    addButton(document.getElementById('code-back'), 'Back to Save and load', openSaves, 'secondary');
    if (S) {
      const out = document.getElementById('code-out');
      const btns = document.getElementById('code-out-buttons');
      makeSaveCode().then(code => {
        out.value = code;
        const copyBtn = addButton(btns, 'Copy the code', () => {
          const done = ok => toast([ok ? 'Code copied. Now paste it into an email or message to yourself.' : 'Select the code and copy it yourself.']);
          if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(code).then(() => done(true), () => { out.select(); done(false); });
          else { out.select(); try { done(document.execCommand('copy')); } catch (e) { done(false); } }
        });
        if (navigator.share) addButton(btns, 'Send it with…', () => {
          navigator.share({ text: code }).catch(() => {});
        }, 'secondary');
        out.addEventListener('focus', () => out.select());
        copyBtn.focus({ preventScroll: true });
      });
    }
    const input = document.getElementById('code-in');
    addButton(document.getElementById('code-in-buttons'), 'Load this code', async () => {
      // On an iPhone the keyboard stays up after tapping the button and would hide the message below.
      if (document.activeElement === input) input.blur();
      const msgBox = document.getElementById('code-msg');
      const r = await readSaveCode(input.value);
      if (r.error) {
        // Shown in the panel, not as a passing toast, so it can be read at leisure.
        msgBox.textContent = r.error;
        msgBox.hidden = false;
        scrollToTop(msgBox, true);
        return;
      }
      msgBox.hidden = true;
      if (confirmLoad(r.game)) replaceGame(r.game, r.review);
    }, 'secondary');
  }

  /* ---------- Wiring ---------- */
  document.getElementById('btn-character').addEventListener('click', openCharacter);
  document.getElementById('btn-journal').addEventListener('click', () => openJournal('all'));
  document.getElementById('btn-menu').addEventListener('click', openMenu);
  document.getElementById('panel-close').addEventListener('click', closePanel);
  panel.addEventListener('click', e => { if (e.target === panel) closePanel(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closePanel(); });

  applyPrefs();
  if (!CHAPTERS[1]) {
    app.innerHTML = '<p>Story files did not load. Check that the story folder sits next to index.html.</p>';
  } else {
    showTitle();
    // Warm the cache of ESV memory verses, so in-story verse questions can use them.
    try { if (SHEET) SHEET.loadTab('Scripture Memory'); } catch (e) { /* offline: Geneva/KJV fallback */ }
  }
})();
