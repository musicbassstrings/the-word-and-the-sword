/* Learning and review content (added on the educator's advice).
   Kept apart from the story files so that story paragraphs, and their
   plain-English explanations in story/plainN.js, stay in step.

   items     Review questions about the chapter's history. Each is asked only
             after the player has the journal entry it names (journal), so the
             game never tests what it has not taught. explain is shown after
             the answer, with the journal entry's title to look back at.
   recall    One question in a scene, asked by a character before the choices.
             It appears only when "needs" is met. A wrong answer costs nothing:
             the character gives the answer kindly and the story goes on.
             { verse: id } builds a fill-in-the-blank from a verse in js/verses.js.
   think     A "Think about it" question in a scene, with no right answer,
             for the reader to ponder or talk over with a parent.
   chapters  End-of-chapter review: a recap, a timeline to put in order,
             and the deeds the player's choices earned.

   Every fact here comes from the chapter's journal entries, which were
   checked against docs/HISTORY.md. */
(function (root) {
  'use strict';

  const items = [
    { id: 'r1_geneva', chapter: 1, journal: 'englishBible',
      q: 'In what year was the Geneva Bible first published?',
      answer: '1560', wrongs: ['1526', '1611', '1599'],
      explain: 'English Protestant exiles in Geneva published it in 1560. It was the first complete English Bible divided into numbered verses. (1526 was Tyndale\'s New Testament; 1611 the King James Version; 1599 is the date in your family Bible, a later printing.)' },
    { id: 'r1_tyndale', chapter: 1, journal: 'englishBible',
      q: 'From which city did the first complete edition of Tyndale\'s printed English New Testament come, in 1526?',
      answer: 'Worms', wrongs: ['Geneva', 'Cologne', 'Brussels'],
      explain: 'Printing began at Cologne in 1525 but was stopped; the first complete edition came from Worms in 1526. Tyndale was executed near Brussels in 1536.' },
    { id: 'r1_wycliffe', chapter: 1, journal: 'englishBible',
      q: 'What were the followers of John Wycliffe called, who taught ordinary people to read the English Bible?',
      answer: 'Lollards', wrongs: ['Covenanters', 'Pilgrims', 'Separatists'],
      explain: 'Wycliffe\'s followers, the Lollards, carried hand-written English Bibles in the late 1300s, long before printing.' },
    { id: 'r1_shortparl', chapter: 1, journal: 'personalRule',
      q: 'Why is the Parliament of April 1640 called the Short Parliament?',
      answer: 'The King dissolved it after about three weeks', wrongs: ['It met for only one day', 'It had fewer members than usual', 'It was held in a small hall at Westminster'],
      explain: 'Charles I called it to pay for war against the Scots. When it insisted on airing grievances first, he sent it home after about three weeks.' },
    { id: 'r1_shipmoney', chapter: 1, journal: 'personalRule',
      q: 'Which tax, raised without Parliament, did John Hampden refuse to pay?',
      answer: 'Ship Money', wrongs: ['Tonnage and Poundage', 'The Hearth Tax', 'Peter\'s Pence'],
      explain: 'During the Personal Rule (1629-1640) Charles I raised Ship Money by royal authority alone. Hampden\'s refusal made him famous.' },
    { id: 'r1_bands', chapter: 1, journal: 'trainedBands',
      q: 'What were the "trained bands"?',
      answer: 'Each county\'s part-time militia, drilled with pike and musket', wrongs: ['The King\'s full-time paid army', 'English volunteers fighting for the Dutch', 'Guards who kept order at Parliament'],
      explain: 'Every county had trained bands: ordinary men drilled part-time. In 1642 King and Parliament both claimed the right to command them.' },
    { id: 'r1_scots', chapter: 1, journal: 'scots1637',
      q: 'What set off a riot in St Giles\' Cathedral, Edinburgh, in July 1637?',
      answer: 'The first reading of a new Prayer Book the King ordered for Scotland', wrongs: ['The arrest of a popular Scottish preacher', 'A new tax on Scottish wool', 'The burning of Geneva Bibles'],
      explain: 'Charles I ordered a new Prayer Book for the Church of Scotland. The riot led to the National Covenant (1638) and the Bishops\' Wars, which forced the King to call Parliament.' },
    { id: 'r1_cranmer', chapter: 1, journal: 'prayerBook',
      q: 'Who was the chief author of the Book of Common Prayer?',
      answer: 'Archbishop Thomas Cranmer', wrongs: ['Archbishop William Laud', 'King James I', 'John Reynolds'],
      explain: 'Cranmer\'s Prayer Book was first issued in 1549. He was burned at Oxford in 1556 under Queen Mary.' },
    { id: 'r1_bilney', chapter: 1, journal: 'bilney',
      q: 'At which Cambridge inn did Thomas Bilney and his friends meet to discuss the Scriptures and Luther\'s writings?',
      answer: 'The White Horse', wrongs: ['The Eagle', 'The Red Lion', 'The Mitre'],
      explain: 'Bilney was converted reading Erasmus\'s New Testament around 1516. He and others met at the White Horse; he was burned at Norwich in 1531.' },
    { id: 'r1_strafford', chapter: 1, journal: 'strafford',
      q: 'Who was the King\'s most able minister, beheaded on 12 May 1641?',
      answer: 'The Earl of Strafford', wrongs: ['Archbishop Laud', 'John Hampden', 'The Earl of Essex'],
      explain: 'Thomas Wentworth, Earl of Strafford, was condemned by Act of Parliament. The King signed under pressure and never forgave himself.' },
    { id: 'r1_starchamber', chapter: 1, journal: 'cambridge1641',
      q: 'What happened to printing after Parliament abolished the Court of Star Chamber in 1641?',
      answer: 'Control of printing collapsed and pamphlets poured out', wrongs: ['All printing presses were closed', 'Only the King could license books', 'Printing moved from London to Cambridge'],
      explain: 'With Star Chamber gone, the old controls on printing broke down. Most pamphlets came from London; outside it, only Cambridge and Oxford had lawful presses.' },
    { id: 'r1_fivemembers', chapter: 1, journal: 'fiveMembers',
      q: 'What did Charles I try to do on 4 January 1642?',
      answer: 'Arrest five members of the House of Commons', wrongs: ['Dissolve Parliament for good', 'Raise his standard at Nottingham', 'Sign the Grand Remonstrance'],
      explain: 'He entered the Commons with armed men to arrest five members for treason, but they had been warned and escaped. Within a week he left London.' },
    { id: 'r1_hampton', chapter: 1, journal: 'hamptonCourt',
      q: 'Who asked King James I for a new translation of the Bible at Hampton Court in 1604?',
      answer: 'John Reynolds, a Puritan scholar', wrongs: ['Archbishop Cranmer', 'William Tyndale', 'Oliver Cromwell'],
      explain: 'Reynolds\'s request led to the King James Version of 1611. It was one of the few Puritan requests James granted; to their call for deeper reform he answered, "No bishop, no King."' },
    { id: 'r1_nobishop', chapter: 1, journal: 'hamptonCourt',
      q: 'What did King James I warn when the Puritans asked him to reform the church\'s ceremonies?',
      answer: '"No bishop, no King"', wrongs: ['"One king, one faith"', '"God save the Church"', '"The bishops serve the Parliament"'],
      explain: 'James saw that bishops appointed by the Crown upheld the King\'s rule over the church. Take away the bishops, he feared, and the King\'s power would go with them.' },
    { id: 'r1_ceremonies', chapter: 1, journal: 'prayerBook',
      q: 'Which of these was one of the ceremonies Puritans objected to, because Scripture does not command it?',
      answer: 'The sign of the cross in baptism', wrongs: ['Singing the Psalms', 'Preaching a sermon', 'Reading the Bible aloud'],
      explain: 'Puritans objected to the surplice, the sign of the cross in baptism, kneeling at communion and the ring in marriage: traditions of men with no warrant in the Word. Psalms, preaching and Scripture reading they loved.' },
    { id: 'r1_bradford', chapter: 1, journal: 'bradford',
      q: 'William Bradford wrote that the Puritans sought worship "according to the simplicity of the gospel and without the mixture of..." what?',
      answer: 'Men\'s inventions', wrongs: ['Latin prayers', 'Royal commands', 'Foreign customs'],
      explain: 'Bradford, governor of Plymouth Colony, wanted worship ruled by God\'s Word alone, "without the mixture of men’s inventions."' },
    { id: 'r1_sports', chapter: 1, journal: 'bookOfSports',
      q: 'Why did Puritan ministers refuse to read the King\'s Book of Sports?',
      answer: 'It allowed games and dancing on the Lord\'s Day', wrongs: ['It banned archery practice', 'It was printed in Latin', 'It raised a tax on ale-houses'],
      explain: 'Charles I reissued it in 1633 and ordered it read in churches. Puritans held it a breach of the Fourth Commandment, and some ministers were suspended for refusing.' },
    { id: 'r1_rootbranch', chapter: 1, journal: 'rootAndBranch',
      q: 'What did the Root and Branch petition of December 1640 ask Parliament to do?',
      answer: 'Abolish government of the church by bishops', wrongs: ['Execute the Earl of Strafford', 'Recall the King from Scotland', 'Print a new English Bible'],
      explain: 'About 15,000 Londoners signed it. Parliament finally abolished archbishops and bishops in 1646.' },
    { id: 'r1_swedish', chapter: 1, journal: 'swedishDiscipline',
      q: 'How did the horsemen of King Gustavus Adolphus of Sweden fight differently?',
      answer: 'They charged home with the sword instead of halting to fire pistols', wrongs: ['They fought on foot with long pikes', 'They rode only at night', 'They wore no armour at all'],
      explain: 'Gustavus made drill, discipline and prayer the strength of his army. Parliament\'s commanders, Cromwell above all, later learned from him.' },
    { id: 'r1_justwar', chapter: 1, journal: 'justWar',
      q: 'Which of these is one of the conditions of a just war?',
      answer: 'It must be declared by a lawful authority', wrongs: ['It must be over quickly', 'It must be fought abroad', 'It must win new land'],
      explain: 'A just war needs a lawful authority, a just cause and a right intention, and must be fought only out of necessity. Puritans argued Parliament was such an authority.' },
    { id: 'r1_standard', chapter: 1, journal: 'cambridge1642',
      q: 'Where did Charles I raise his standard on 22 August 1642?',
      answer: 'Nottingham', wrongs: ['Oxford', 'York', 'Cambridge'],
      explain: 'Raising the royal standard called loyal subjects to arms. 22 August 1642 is usually given as the start of the First Civil War.' },
    { id: 'r1_militia', chapter: 1, journal: 'cambridge1642',
      q: 'What did Parliament\'s Militia Ordinance of March 1642 claim?',
      answer: 'Command of the trained bands without the King\'s consent', wrongs: ['The right to choose the next king', 'Control of all the colleges\' silver', 'The power to license every printer'],
      explain: 'The King answered with Commissions of Array, calling the same men to serve him. Every county had to choose whose orders to obey.' },
    { id: 'r1_foot', chapter: 1, journal: 'footRegiment',
      q: 'In a regiment of foot, what was the main job of the pikemen?',
      answer: 'To protect the formation, especially against cavalry', wrongs: ['To fire volleys at the enemy', 'To pass orders with drums', 'To scout ahead on horseback'],
      explain: 'Pikemen protected the regiment; musketeers gave it firepower; drummers passed orders.' },
    { id: 'r1_trooper', chapter: 1, journal: 'cromwellTroop',
      q: 'What thick coat did a trooper of horse usually wear?',
      answer: 'A buff coat of oiled leather', wrongs: ['A coat of chain mail', 'A quilted linen jack', 'A red wool cassock'],
      explain: 'A buff coat could turn a sword cut. Troopers often added a back-and-breast plate and a "lobster-tail" helmet.' },
    { id: 'r1_bodylib', chapter: 1, journal: 'bodyOfLiberties',
      q: 'What did Massachusetts adopt in December 1641?',
      answer: 'The Body of Liberties, a written list of rights and laws', wrongs: ['The Mayflower Compact', 'The National Covenant', 'The Grand Remonstrance'],
      explain: 'Drafted largely by the minister Nathaniel Ward, it was a written list of rights: one link in what providential historians call the Chain of Liberty.' },
    { id: 'r1_mayflower', chapter: 1, journal: 'covenantTowns',
      q: 'In the Mayflower Compact of 1620, what did the Pilgrims promise to "covenant and combine" themselves into?',
      answer: 'A civil body politic', wrongs: ['A church of England', 'A company of merchants', 'A regiment of the King'],
      explain: 'Before landing, they promised before God and one another to form a civil body politic and make "just and equal laws": government by covenant and consent.' },
    { id: 'r1_fundorders', chapter: 1, journal: 'covenantTowns',
      q: 'What did the freemen of Hartford, Windsor and Wethersfield adopt in January 1639?',
      answer: 'The Fundamental Orders of Connecticut', wrongs: ['The Body of Liberties', 'The Mayflower Compact', 'The Grand Remonstrance'],
      explain: 'A written frame of government under which they elected their own magistrates, after Thomas Hooker preached that authority rests on the free consent of the people.' },
    { id: 'r1_wethersfield', chapter: 1, journal: 'wethersfield',
      q: 'How were the two girls carried off from Wethersfield in 1637 brought home?',
      answer: 'Dutch traders ransomed them', wrongs: ['They escaped by canoe', 'The Narragansetts traded them back', 'Soldiers from Boston rescued them'],
      explain: 'Dutch traders ransomed William Swaine\'s two daughters and returned them to their families.' }
  ];

  const recall = {
    // Early questions (added December 2026) so memory work starts in the first half of the chapter.
    c1_heritage: { who: 'Mother', needs: { verses: ['ps119_105'] }, verse: 'ps119_105',
      intro: 'Mother wipes her hands on her apron. "Before anything else, the verse. Say it back to me."',
      right: '"Good. Hide it in your heart, and no one can take it from you."',
      wrong: '"Again, slowly," she says, and says it with you.' },
    c1_hale: { who: 'Master Hale', needs: { verses: ['mark7_8'] }, verse: 'mark7_8',
      intro: 'At the church door Master Hale stops you. "I hear you found the place in Mark I once showed you. Let me hear it."',
      right: '"You have it. Now you know why we will not add to God\'s worship."',
      wrong: '"Here it is," Hale says. "Learn it well. You will need it."' },
    c1_flood: { who: 'Tom', needs: { verses: ['josh1_8'] }, verse: 'josh1_8',
      intro: 'When the cottage is quiet, Tom sidles up to you. "I can say my verse now, near enough. Help me with the bit I always miss?"',
      right: 'Tom grins. "That\'s it! I\'ll not miss it again."',
      wrong: 'You find the place in the book, and you say it through together, Tom\'s finger under every word.' },
    c1_spring: { who: 'Sergeant Pryor', needs: { journal: 'trainedBands' },
      intro: 'Pryor leans on his staff to get his breath. "Now, before you go in. One question."',
      q: '"What are the trained bands, lad?"',
      answer: 'Each county\'s part-time militia, drilled with pike and musket', wrongs: ['The King\'s full-time paid army', 'English volunteers fighting for the Dutch', 'Guards who keep order at Parliament'],
      right: '"Right. Part-time soldiers. Most of them have never seen a real fight."',
      wrong: '"The county\'s own part-time militia," Pryor says. "Drilled with pike and musket on a Sunday afternoon. Most have never seen a real fight."' },
    c1_press: { who: 'Will', needs: { journal: 'englishBible' },
      intro: 'While the ink dries, Will tests you, the way scholars test each other.',
      q: '"You\'re the scholar. When was the Geneva Bible first printed?"',
      answer: '1560', wrongs: ['1526', '1611', '1599'],
      right: '"Just so. The year the exiles finished it, in Geneva."',
      wrong: '"1560," Will says. "Your family Bible says 1599, but that is a later printing. The exiles finished the first in 1560."' },
    c1_hartleys: { who: 'Josiah', needs: { journal: 'englishBible' },
      intro: 'Josiah puts down the gun lock. "Wait. Go back to the start, to Tyndale. Father will ask me, and I never remember dates."',
      q: '"What year did they burn him?"',
      answer: '1536', wrongs: ['1526', '1555', '1611'],
      right: '"1536," Josiah repeats. "Ten years after his Testament was printed. I\'ll remember."',
      wrong: '"1536, near Brussels," says Elias quietly. "Ten years after his Testament came from the press at Worms."' },
    c1_standard: { who: 'Master Hale', needs: { verses: ['neh8_8'] }, verse: 'neh8_8',
      intro: 'Master Hale looks round at the men, then at you. "You heard me preach on Ezra. Say it with me."',
      right: '"Good. You kept it. Now keep the sense of it too."',
      wrong: '"Here it is again," Hale says gently, and says it slowly for all of them.' },
    c1_home: { who: 'Mother', needs: { verses: ['ps119_105'] }, verse: 'ps119_105',
      intro: 'Before you go up to bed, Mother asks for the verse she taught you first.',
      right: 'She smiles. "You have not forgotten it, then."',
      wrong: '"Like this," she says, and says it with you, as she did when you were small.' }
  };

  const think = {
    // Reviewed by the providential-historian agent (December 2026): each prompt leads from the heart
    // set free by Christ (internal liberty) to its fruit in family, church and nation (external liberty).
    c1_hale: 'When Ezra read the Law so the people understood it, they wept, then rejoiced, then made a covenant to obey it (Nehemiah 8-9). Why must the Word reach a person\'s heart before it can change a family, a church or a town?',
    c1_flood: 'Master Hale says God mends a parish "one heart at a time, and then one house at a time." Tom learned to read God\'s Word, and then his father began to pray with his family. Why does God\'s Word change a household from the inside, in a way no law could?',
    c1_newheart: 'Jesus said, "If that Son therefore shall make you free, ye shall be free indeed" (John 8:36, Geneva Bible). Bilney fasted and prayed for years and found no peace until he trusted Christ. Why must a person be set free from sin on the inside before he can be trusted with freedom in his church or his country?',
    c1_pamphlet: 'The pamphlet attacks men who really did treat Puritans cruelly. A man whose heart Christ has changed answers with the truth, not with jeers. Why would a cause won with lies fail to make a nation truly free?',
    c1_debate1: 'Jesus said worship is "in vain" when men teach their own rules as God\'s commandments, and Paul wrote, "Stand fast therefore in the liberty wherewith Christ hath made us free" (Galatians 5:1, King James Version). Why did the Puritans believe that a conscience Christ has set free must not be bound by ceremonies the Bible does not command?',
    c1_debate2: 'Peter could defy the council because Christ had already made him free inside. Edmund says the bishops and the Prayer Book hold England together. When should a Christian obey rulers, and when must he obey God rather than men? If God\'s Word sets out how He is to be worshipped, may a king or bishop add to it?',
    c1_study: 'Master Hale says a just war needs a lawful authority, a just cause and a right purpose, and must be fought only out of necessity. Why can only a man who first governs himself under Christ fight such a war with discipline and a clear conscience?',
    c1_hartleys: 'The Connecticut towns joined together "to maintain and preserve the liberty and purity of the Gospel of our Lord Jesus," and each family joined freely. Why does government by consent work only among people whose hearts are governed by Christ? And why must even a good cause trust in the Lord, not in its leaders?',
    c1_plate: 'Master Hale told the men: no plunder, no cruelty, no lies. Why should a godly army keep stricter discipline than its enemy, even when the enemy is brave and on the wrong side? And what does it show about whose rule is in a soldier\'s heart?',
    c1_courier: 'Micah 6:8 asks you "to do justly, and to love mercy." When you caught the frightened servant, how could a heart changed by Christ show both justice and mercy at once?'
  };

  const chapters = {
    1: {
      recap: 'In Chapter 1 (1640-1642), King Charles I had ruled for eleven years without Parliament, while Archbishop Laud and the bishops pressed ceremonies on the church that Puritans called traditions of men, and punished the ministers who refused them. War with the Scots, who would not accept the King\'s prayer book, forced him to call Parliament in 1640. Londoners petitioned for the bishops to be abolished "root and branch". Parliament struck back: it had Strafford executed, abolished Star Chamber, and listed its grievances in the Grand Remonstrance. When the King tried to arrest five members of the Commons in January 1642 and failed, he left London. Both sides claimed the county trained bands, and on 22 August 1642 the King raised his standard at Nottingham. Across the sea, the Puritans of New England were governing their towns by covenant and the consent of the people, and some of them came home to fight for Parliament. Behind it all ran a long story: the English Bible, from Wycliffe and Tyndale to Geneva and King James, which had taught ordinary people to read God\'s Word for themselves. And beneath that ran a deeper one, as Thomas Bilney had found at Cambridge long before: Christ first sets a person free inside, and hearts made new by Him go on to change their households, their churches and their nation.',
      timeline: [
        { when: 'April 1640', what: 'The Short Parliament meets and is sent home', order: 1 },
        { when: 'December 1640', what: 'Londoners petition to abolish the bishops "root and branch"', order: 2 },
        { when: '12 May 1641', what: 'The Earl of Strafford is beheaded', order: 3 },
        { when: 'November 1641', what: 'The Commons pass the Grand Remonstrance', order: 4 },
        { when: '4 January 1642', what: 'The King tries to arrest the Five Members', order: 5 },
        { when: '22 August 1642', what: 'The King raises his standard at Nottingham', order: 6 }
      ],
      deeds: [
        { flag: 'taughtTom', text: 'Taught Tom Barker to read' },
        { flag: 'savedMargaret', text: 'Pulled Margaret from the broken ice, with Edmund' },
        { flag: 'thorneGrudge', text: 'Stopped a powder keg from blowing up the drill green' },
        { flag: 'refusedLibel', text: 'Refused to print lies, even against the bishops' },
        { flag: 'floodWade', text: 'Went out into the flood for Tom Barker\'s father' },
        { flag: 'floodBoat', text: 'Roused the street and rowed out to save Tom Barker\'s father' },
        { flag: 'raidHidden', text: 'Hid the press from the Proctor\'s men' },
        { flag: 'honestTutor', text: 'Told your Royalist tutor the truth to his face' },
        { flag: 'newHeart', text: 'Trusted Christ alone to save you, at the door of the White Horse' },
        { flag: 'debateWord', text: 'Told Edmund that no bishop may bind the conscience beyond the Word' },
        { flag: 'honestDebate', text: 'Answered Edmund with Peter: obey God rather than men' },
        { flag: 'rootBranch', text: 'Stood for a church ruled by the Word, without lord bishops' },
        { flag: 'covenantNotes', text: 'Copied out how a New England church is gathered by covenant' },
        { flag: 'prayedHartleys', text: 'Prayed for England with the Hartleys from Connecticut' },
        { flag: 'fairSeizure', text: 'Took the college silver without harming its guard' },
        { flag: 'beatLacey', text: 'Disarmed an armed scholar with an ash staff' },
        { flag: 'caughtCourier', text: 'Ran down a silver courier in the lanes of Cambridge' },
        { flag: 'beatPryor', text: 'Beat Sergeant Pryor in a bout' },
        { flag: 'promise', text: 'Promised your mother to guard the Word as your forebears did' }
      ],
      // A count of moments that could have gone another way, without saying which.
      branchMoments: 14
    }
  };

  root.REVIEW = { items, recall, think, chapters };
})(typeof window !== 'undefined' ? window : globalThis);
