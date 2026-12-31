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
      explain: 'Dutch traders ransomed William Swaine\'s two daughters and returned them to their families.' },
    // "Why" questions added December 2026 (Mangalwadi and providential-historian reviews).
    { id: 'r1_verses', chapter: 1, journal: 'englishBible',
      q: 'Why did the Geneva Bible\'s numbered verses help ordinary readers?',
      answer: 'A plain reader could find a passage and check it for himself', wrongs: ['They made the Bible shorter to print', 'They showed which verses the bishops approved', 'They marked the verses to be sung in church'],
      explain: 'The Geneva Bible (1560) was the first complete English Bible divided into numbered verses. With chapter and verse, a ploughman could find the place the preacher named and read it for himself.' },
    { id: 'r1_reading', chapter: 1, journal: 'readingLaw1642',
      q: 'Why did Puritans teach ordinary people to read?',
      answer: 'So every household could read and obey Scripture for itself', wrongs: ['So they could work as clerks for the bishops', 'So they could read the King\'s proclamations', 'So they could learn Latin and Greek'],
      explain: 'Puritans wanted every household to know God\'s Word for itself. In 1642 Massachusetts ordered that children be able to read and understand the principles of religion and the laws.' },
    { id: 'r1_genevanotes', chapter: 1, journal: 'genevaNotes',
      q: 'Why did King James I dislike the Geneva Bible\'s notes?',
      answer: 'Some approved of disobeying rulers who commanded what God forbade', wrongs: ['They were printed in Latin', 'They gave the bishops too much power', 'They left out the Psalms'],
      explain: 'A few notes approved of disobeying rulers who commanded what God forbade. The King James Version of 1611 was printed without such notes. The quarrel was over the notes: both Bibles gave the English people God\'s Word in their own language.' }
  ];

  const recall = {
    // Early questions (added December 2026) so memory work starts in the first half of the chapter.
    c1_heritage: { who: 'Mother', needs: { verses: ['ps119_105'] }, verse: 'ps119_105',
      intro: 'Mother brushes the hearth-dust from her hands. "Once more, without looking," she says. "Then it is yours."',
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
    c1_press: { who: 'Will', needs: { journal: 'cambridge1641' },
      intro: 'While the ink dries, Will tests you, the way scholars test each other.',
      q: '"You\'re the scholar. Who sits for Cambridge in this Parliament?"',
      answer: 'Oliver Cromwell, a Huntingdon man', wrongs: ['John Pym', 'John Hampden', 'Roger Daniel, the University Printer'],
      right: '"Just so. Born in your own town, and now he sits for ours."',
      wrong: '"Oliver Cromwell," Will says. "A Huntingdon man born and bred, like you. Now he sits for Cambridge."' },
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
    c1_home: { who: 'Mother', needs: { verses: ['john8_36'] }, verse: 'john8_36',
      intro: 'Before you go up to bed, Mother asks what verse carried you through your winter at Cambridge. You tell her about the night under the White Horse\'s sign, when you read the verse she had written out for you, and she asks you to say it for her.',
      right: 'She is quiet for a moment. "Your father would have liked to hear you say that," she says.',
      wrong: '"Like this," she says, and you say it through together by the fire.' }
  };

  const think = {
    // Rewritten December 2026 after the Mangalwadi and providential-historian reviews. Each prompt
    // starts from the scene and asks an open question a family can discuss. A prompt shows BEFORE
    // the scene's choices, so it must never hint at which choice is right. Across the set, the
    // Chain of Liberty runs from the heart set free by Christ to the household, the town and the nation.
    c1_morning: 'Mother says God\'s Word is a lantern, not the sun: it shows the next step, not the whole road. Why might God show us only the next step? What do you think she means when she says a man who walks by its light "needs fewer masters"?',
    c1_heritage: '"Every word you read in English," Mother says, "someone paid for." Why were men and women willing to die so that ordinary people could read the Bible? What would your life be like if you could not read it in your own language?',
    c1_hale: 'Ezra\'s helpers did not just read God\'s Law aloud; they "gave the sense," so that the people understood it (Nehemiah 8:8, Geneva Bible). Why does it matter that ordinary people, and not only ministers, can read and understand the Bible for themselves? What might change in a town when they can?',
    c1_flood: 'Tom learned to read, and soon his father was praying with his family for the first time in his life. How can one person learning God\'s Word change a whole household? Who could you share it with?',
    c1_ice: 'Sir Robert reads his Bible every morning, and says the King is the keystone of the arch: pull him out and everything falls, on the poor first. What is strong in his argument? If a king stands under God\'s law like everyone else, what should happen when the keystone itself starts to crack?',
    c1_newheart: 'For years Bilney tried to make himself good enough for God. He found peace only when he read that "Christ Jesus came into the world to save sinners" (1 Timothy 1:15, Geneva Bible). What is the difference between trying to earn God\'s love and trusting Christ? What does a person who is "free indeed" (John 8:36, Geneva Bible) no longer need to be afraid of?',
    c1_pamphlet: 'The bishops\' courts really had treated Puritans cruelly, and the journeyman says a jeering pamphlet sells. Why do you think slander and mockery sell so well? What do they do to the people who read them, and to the cause they are meant to help?',
    c1_debate1: 'Edmund asked, "Where does the Bible forbid a surplice?" A Puritan would turn the question round: "Where does it command one?" What is the difference between those two questions? When it comes to how God is to be worshipped, which do you think matters more, and why? In Mark 7, what rule had people added to God\'s commands?',
    c1_debate2: 'Edmund points to Romans 13: obey the powers God has set up. Peter said, "We ought rather to obey God than men" (Acts 5:29, Geneva Bible). Both are in the Bible. When should a Christian obey rulers, and when must he say no? Should one man decide that alone, or lawful leaders such as Parliament?',
    c1_study: 'Peter refused the council\'s order and suffered for it, but he did not raise a troop. What is the difference between refusing a wrong command and taking up arms? Why do you think Master Hale wanted Christians to try petition and protest, and to be willing to suffer, before anyone thought of fighting?',
    c1_hartleys: 'The Connecticut towns wrote down their own laws and chose their own leaders. Josiah\'s father says, "men who are not ruled by Christ will not long rule themselves." What do you think he means? What would happen to a town where everyone voted but nobody kept his promises?',
    c1_standard: 'Master Hale says a war is just only if lawful leaders call it, for a just cause, aiming at a godly peace and not plunder or revenge, and only when every petition has failed. Pick one of those conditions. What could go wrong in a war that did not have it?',
    c1_plate: 'The scholar is brave, and he truly believes the silver belongs to his King. Master Hale said: no plunder, no cruelty, no lies. Is it harder to keep rules like those when you are winning, or when you are losing? Why?',
    c1_courier: 'The servant was frightened, and he was only carrying what his master gave him. Micah says "to do justly, and to love mercy" (Micah 6:8, Geneva Bible). If you catch someone like that, what would justice look like? What would mercy look like? Can you do both at once?',
    c1_home: 'Mother says Psalm 46 promises "hope and strength," but "not safety." Why do you think God does not promise that faithful people will always be kept safe? What does He promise instead?'
  };

  const chapters = {
    1: {
      recap: 'In Chapter 1 (1640-1642), King Charles I had ruled for eleven years without Parliament, while Archbishop Laud and the bishops pressed ceremonies on the church that Puritans called traditions of men, and punished the ministers who refused them. War with the Scots, who would not accept the King\'s prayer book, forced him to call Parliament in 1640. Londoners petitioned for the bishops to be abolished "root and branch". Parliament struck back: it had Strafford executed, abolished Star Chamber, and listed its grievances in the Grand Remonstrance. When the King tried to arrest five members of the Commons in January 1642 and failed, he left London. Both sides claimed the county trained bands, and on 22 August 1642 the King raised his standard at Nottingham. Across the sea, the Puritans of New England were governing their towns by covenant and the consent of the people, and some of them came home to fight for Parliament. Behind it all ran a long story: the English Bible, from Wycliffe and Tyndale to Geneva and King James, which had taught ordinary people to read God\'s Word for themselves. And beneath that ran a deeper one, as Thomas Bilney had found at Cambridge long before: Christ first sets a person free inside, and hearts made new by Him go on to change their households, their churches and their nation.',
      timeline: [
        { when: 'April 1640', what: 'The Short Parliament meets and is sent home', order: 1 },
        { when: '11 December 1640', what: 'Londoners petition to abolish the bishops "root and branch"', order: 2 },
        { when: '18 December 1640', what: 'Parliament impeaches Archbishop Laud', order: 3 },
        { when: '12 May 1641', what: 'The Earl of Strafford is beheaded', order: 4 },
        { when: 'July 1641', what: 'Parliament abolishes the Court of Star Chamber', order: 5 },
        { when: 'November 1641', what: 'The Commons pass the Grand Remonstrance', order: 6 },
        { when: '4 January 1642', what: 'The King tries to arrest the Five Members', order: 7 },
        { when: '22 August 1642', what: 'The King raises his standard at Nottingham', order: 8 }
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
      // What the hero's faithfulness, or his mistakes, cost him. Listed, never scored.
      costs: [
        { flag: 'taughtTom', text: 'Two evenings a week, all winter, given to Tom Barker' },
        { flag: 'refusedLibel', text: 'A week\'s wages, lost for refusing to print slander' },
        { flag: 'honestTutor', text: 'The favour of a kind tutor, put at risk for the truth' },
        { flag: 'kegBurn', text: 'A burned hand at the powder keg' },
        { flag: 'floodSwept', text: 'Nearly drowned going out to Tom\'s father' },
        { flag: 'iceFever', text: 'A fortnight of fever after going onto the ice for Margaret' },
        { flag: 'raidCaught', text: 'A week shut inside the college after the Proctor\'s raid' },
        { flag: 'laceyWound', text: 'A wound from Master Lacey\'s rapier' }
      ],
      // "What grew from it": one link from then to now, with fact, Bible teaching and interpretation kept apart.
      grew: {
        title: 'Every child taught to read',
        fact: 'In 1642 Massachusetts told the leaders of every town to see that children could read and understand the principles of religion and the laws. In 1647 it ordered every town of fifty households to keep a schoolmaster.',
        bible: 'Parents are to teach God\'s words diligently to their children (Deuteronomy 6:6-7).',
        interpretation: 'Christian writers such as Stephen McDowell and Vishal Mangalwadi argue that schooling for every child, and not only for the rich, grew from the belief that everyone should be able to read God\'s Word.'
      },
      family: 'Whom could you teach, or share God\'s Word with, this week?',
      // A count of moments that could have gone another way, without saying which.
      branchMoments: 15
    }
  };

  root.REVIEW = { items, recall, think, chapters };
})(typeof window !== 'undefined' ? window : globalThis);
