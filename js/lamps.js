/* The Lamp and the Witnesses (owner's decision, December 2026, after independent
   scoring reviews by the McDowell and Mangalwadi advisors).

   The Lamp is the game's main measure: "Where has God's Word gone because you
   were faithful?" Four lamps (Home, Church, Town, Nation) are lit by what the
   hero does. They are worked out from flags the story already sets, so old
   saves show them too. A lamp, once lit, never goes out.
   The Heart is not a score. Christ lights it; it is never earned or counted.
   Never light a lamp for prayer, conversion, sincerity or winning a battle.

   lamps      deeds: { flag, seen (a scene that must also have been reached), text }
              Later chapters add their own deeds to the same four lamps.
   witnesses  Real people met in the story: what it cost them, what they passed on.
              Each appears once the player has the journal entry it names, and says
              only what that chapter's journal or story says (see docs/HISTORY.md). */
(function (root) {
  'use strict';

  const lamps = [
    { id: 'home', name: 'Home', meaning: 'God\'s Word is read in a household.',
      deeds: [
        { flag: 'taughtTom', seen: 'c1_flood', text: 'You taught Tom Barker to read. Now he reads a chapter to his father every night.' }
      ] },
    { id: 'church', name: 'Church', meaning: 'God is worshipped as His Word teaches.',
      deeds: [
        { flag: 'debateWord', text: 'You told Edmund that no bishop may bind the conscience beyond God\'s Word.' },
        { flag: 'debateVerse', text: 'You answered Edmund from the Psalms: God\'s Word is lantern enough.' },
        { flag: 'rootBranch', text: 'You stood for a church ruled by the Word, without lord bishops.' },
        { flag: 'covenantNotes', text: 'You brought Master Hale an account of how New England churches are gathered by covenant.' }
      ] },
    { id: 'town', name: 'Town', meaning: 'Neighbours are treated with truth and justice.',
      deeds: [
        { flag: 'helpedPress', text: 'You helped print penny sheets of Scripture for homes too poor to buy a Bible.' },
        { flag: 'refusedLibel', text: 'You refused to print slander, even against the bishops.' },
        { flag: 'fairSeizure', text: 'You sent Master Lacey home unharmed and unrobbed.' },
        { flag: 'courierFreed', text: 'You did your duty, and showed mercy to a frightened servant.' }
      ] },
    { id: 'nation', name: 'Nation', meaning: 'Rulers and people live under God\'s law.',
      deeds: [
        { flag: 'honestTutor', text: 'You told your tutor plainly that even a king must keep the law.' },
        { flag: 'honestDebate', text: 'You answered with Peter that no king may command what God forbids.' },
        { flag: 'lawfulDebate', text: 'You argued that Parliament, as a lawful power, may hold a king to the law.' }
      ] }
  ];

  const witnesses = [
    { id: 'lollards', name: 'John Wycliffe and the Lollards', when: 'late 1300s', journal: 'englishBible',
      cost: 'They copied the Scriptures out by hand, and were hunted for carrying them from village to village.',
      gave: 'The Bible in English, and ordinary people taught to read it.' },
    { id: 'tyndale', name: 'William Tyndale', when: 'died 1536', journal: 'englishBible',
      cost: 'His books were burned, and he was put to death near Brussels.',
      gave: 'The New Testament in English, translated from the Greek and printed in 1526.' },
    { id: 'geneva', name: 'The Geneva exiles', when: '1560', journal: 'englishBible',
      cost: 'They fled their own country in Queen Mary\'s reign, when Protestants were burned.',
      gave: 'The first complete English Bible with numbered verses, and notes to help plain readers.' },
    { id: 'bilney', name: 'Thomas Bilney', when: 'died 1531', journal: 'bilney',
      cost: 'He was burned at Norwich.',
      gave: 'The good news he had found in 1 Timothy 1:15. Hugh Latimer was converted through him.' },
    { id: 'reynolds', name: 'John Reynolds', when: '1604', journal: 'hamptonCourt',
      cost: 'King James refused most of what he and the other Puritans asked.',
      gave: 'He asked for a new translation of the Bible. It became the King James Version of 1611.' },
    { id: 'prynne', name: 'Prynne, Burton and Bastwick', when: '1637', journal: 'tyndaleToParliament',
      cost: 'Their ears were cut off for what they wrote.',
      gave: 'Courage to others to speak. Parliament set them free and abolished the court that sentenced them.' },
    { id: 'pilgrims', name: 'The Pilgrims', when: '1620', journal: 'covenantTowns',
      cost: 'They left their homes, crossed an ocean, and came through a terrible first winter.',
      gave: 'The Mayflower Compact: a people agreeing before God to make "just and equal laws".' },
    { id: 'hooker', name: 'Thomas Hooker', when: 'preached at Hartford, 1638', journal: 'covenantTowns',
      cost: 'He left England and began again on the far side of the sea.',
      gave: 'He taught that authority rests on "the free consent of people". Connecticut wrote its own orders of government the next winter.' }
  ];

  const has = (s, d) => !!(s.flags && s.flags[d.flag] && (!d.seen || (s.seen && s.seen[d.seen])));

  // [{ id, name, meaning, deeds: [text] }]: a lamp is lit when it has at least one deed.
  function status(s) {
    return lamps.map(l => ({ id: l.id, name: l.name, meaning: l.meaning, deeds: l.deeds.filter(d => has(s, d)).map(d => d.text) }));
  }
  const heartLit = s => !!(s.flags && s.flags.newHeart);
  // Ids of everything alight, the Heart included, for "Lamp lit" messages.
  function litIds(s) {
    return (heartLit(s) ? ['heart'] : []).concat(status(s).filter(l => l.deeds.length).map(l => l.id));
  }
  const met = s => witnesses.filter(w => s.jkeys && s.jkeys[w.journal]);

  root.LAMPS = { lamps, witnesses, status, heartLit, litIds, met };
})(typeof window !== 'undefined' ? window : globalThis);
