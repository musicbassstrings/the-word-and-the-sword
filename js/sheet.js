/* Reads quiz questions live from the "History RPG Game Questions" Google Sheet.
   The sheet must be shared as "Anyone with the link: Viewer".
   Uses a script tag (not fetch), so it also works when index.html is opened from disk.
   The last good copy of each tab is cached in localStorage for offline play. */
(function (root) {
  'use strict';

  /* Safety rule: sheet text is untrusted. Never put a sheet value into innerHTML
     or fmt() without esc(); the engine uses esc() or textContent for all of it. */
  const CONFIG = {
    // ID of the "History RPG Game Questions" sheet (the long code in its URL between /d/ and /edit).
    sheetId: '1WSq1ndQ5mMdo7lp5dWVBampz4yPJoq0AWMHjxEDvfhw',
    timeoutMs: 8000
  };
  const CACHE_PREFIX = 'wordsword.sheet.v1.';
  let counter = 0;

  function cacheGet(tab) {
    try {
      const r = root.localStorage.getItem(CACHE_PREFIX + tab);
      const v = r ? JSON.parse(r) : null;
      return Array.isArray(v) ? v : null;
    } catch (e) { return null; }
  }
  function cacheSet(tab, rows) {
    try { root.localStorage.setItem(CACHE_PREFIX + tab, JSON.stringify(rows)); } catch (e) { /* ignore */ }
  }

  /* Turn a Google Visualization response into [{question, answer, reference}] rows. */
  function parseTable(resp) {
    if (!resp || resp.status === 'error' || !resp.table) return null;
    const cols = resp.table.cols.map(c => String(c.label || '').trim().toLowerCase());
    let rows = resp.table.rows.map(r => (r.c || []).map(cell => (cell && cell.v != null ? String(cell.v).trim() : '')));
    let header = cols;
    if (header.indexOf('question') === -1 && rows.length) {
      // No header labels detected: treat the first row as the header.
      header = rows[0].map(v => v.toLowerCase());
      rows = rows.slice(1);
    }
    const qi = header.indexOf('question');
    const ai = header.indexOf('answer');
    const ri = header.indexOf('reference');
    if (qi === -1 || ai === -1) return null;
    // Optional columns: "blank" (Scripture: the word to hide), wrong1-wrong3 (plausible
    // wrong answers) and "explain" (a sentence shown after the answer).
    const extra = ['blank', 'wrong1', 'wrong2', 'wrong3', 'explain'].map(n => [n, header.indexOf(n)]);
    return rows
      .map(r => {
        const o = { question: r[qi] || '', answer: r[ai] || '', reference: ri !== -1 ? (r[ri] || '') : '' };
        extra.forEach(([n, i]) => { if (i !== -1 && r[i]) o[n] = r[i]; });
        return o;
      })
      .filter(r => r.question && r.answer);
  }

  /* Fetch a tab live. Resolves {rows, live, error}. */
  function fetchTab(tab) {
    return new Promise((resolve) => {
      if (!CONFIG.sheetId) { resolve({ rows: null, live: false, error: 'No sheet configured' }); return; }
      const cb = '__wsSheet' + (++counter);
      const script = document.createElement('script');
      let finished = false;
      let timer = null;
      const finish = (rows, error) => {
        if (finished) return;
        finished = true;
        clearTimeout(timer);
        // Leave a harmless callback behind: a late reply from Google must not hit a missing function.
        root[cb] = function () {};
        setTimeout(() => { try { delete root[cb]; } catch (e) { /* ignore */ } }, 60000);
        script.remove();
        if (rows && rows.length) { cacheSet(tab, rows); resolve({ rows, live: true }); }
        else resolve({ rows: null, live: false, error: error || 'No questions found' });
      };
      root[cb] = resp => {
        let rows = null;
        try { rows = parseTable(resp); } catch (e) { rows = null; }
        finish(rows, resp && resp.status === 'error' ? 'Sheet error' : null);
      };
      script.onerror = () => finish(null, 'Could not reach the sheet');
      script.src = 'https://docs.google.com/spreadsheets/d/' + encodeURIComponent(CONFIG.sheetId) +
        '/gviz/tq?headers=1&tqx=' + encodeURIComponent('out:json;responseHandler:' + cb) +
        '&sheet=' + encodeURIComponent(tab);
      document.head.appendChild(script);
      timer = setTimeout(() => finish(null, 'The sheet took too long to answer'), CONFIG.timeoutMs);
    });
  }

  /* Questions for a tab. With a cached copy, answer at once from the cache and
     refresh it in the background; otherwise wait for the live sheet. */
  function loadTab(tab) {
    const cached = cacheGet(tab);
    if (cached && cached.length) {
      fetchTab(tab);
      return Promise.resolve({ rows: cached, live: false, cached: true });
    }
    return fetchTab(tab);
  }

  root.SHEET = { CONFIG, loadTab, fetchTab, parseTable, cached: cacheGet };
})(typeof window !== 'undefined' ? window : globalThis);
