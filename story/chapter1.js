/* Chapter 1: The Lamp (1640-1642), Huntingdon and Cambridge.
   Scene fields: when, text, verse, textAfter, choices[{text, to, requires, effects}],
   effects / effectsIf (applied once on first entry), journal, characters, chapterEnd.
   characters lists who appears in the scene (used by the test script to catch
   dead characters reappearing). Fictional: mother, hale, will, edmund, tom, pryor,
   sirRobert, margaret, thorne (envious rival, runs through the game; see docs/STORY.md), lacey, josiah and elias (Hartley, from Connecticut), ainsworth (Royalist tutor).
   Historical: cromwell. */
window.STORY_CHAPTERS = window.STORY_CHAPTERS || [];
window.STORY_CHAPTERS.push({
  id: 1,
  title: 'The Lamp',
  subtitle: 'Huntingdon and Cambridge, 1640–1642',
  start: 'c1_morning',
  /* Shown once before the first scene (and from the Menu), like the preface of a
     Henty novel: the big picture the story itself does not stop to explain.
     Plain English for it is PLAIN.intro_1 in story/plain1.js. */
  intro: {
    when: 'Before the story begins',
    title: 'England in the Year 1640',
    figure: { after: 7, id: 'map_1640' },   // the map of Britain (js/figures.js), after the Huntingdon paragraph
    text: [
      'In the spring of 1640, England and Scotland are two separate kingdoms with one king between them, Charles I. He is a serious, chaste and unbending man, devoted to his bishops and his French Catholic queen, and he believes that God gives kings their power, and that a good subject obeys without arguing.',
      'A hundred years before, the Church of England broke away from the Pope, and the Bible was printed in English for ordinary people to read. England has been a Protestant country ever since. The King stands at the head of its church, and his bishops govern it under him.',
      'That Protestant faith was bought with blood. Under Queen Mary, some three hundred men and women were burned for it. As John Foxe tells it in his *Book of Martyrs*, old Hugh Latimer called to his friend at the stake in Oxford, "Be of good comfort, master Ridley, and play the man," and spoke of lighting "such a candle, by God\'s grace, in England, as I trust shall never be put out." Yet even under Protestant Elizabeth, men who wanted the church reformed by the Word alone were hunted. The Welsh preacher John Penry, hanged in 1593, wrote before he died that he must "prefer my testimony to the truth of Jesus Christ before the favour of any creature."',
      'Those who carry on that witness are called Puritans, a name first meant as a sneer. Their preachers call every hearer first to be born again and to rest in Christ alone, for only a heart made new can reform a church or a nation. And they believe the Reformation is only half done: Christ, not the King or the bishops, is the head of His church, and His Word alone must order its worship and government, so whatever men have added must go. They long for an England where the poorest labourer can read the Bible for himself, and many of them read the Geneva Bible at home, with its notes in the margins.',
      'For this they have suffered. A little congregation at Scrooby, in Nottinghamshire, bound themselves by covenant "to walk in all His ways, made known, or to be made known to them, according to their best endeavours, whatever it should cost them." They were "hunted and persecuted on every side," wrote one of them, William Bradford, and they fled to Holland. Some later sailed on the *Mayflower*, and Bradford became governor of Plymouth Colony in New England. Thomas Hooker, an Emmanuel College man silenced as a preacher by Bishop Laud, fled to Holland in 1631 and crossed to New England in 1633. In their own eyes these men were not rebels, but servants of Christ who must obey God rather than men. And the struggle will outlast this story: an eleven-year-old tinker\'s son near Bedford, John Bunyan, will one day lie twelve years in prison rather than stop preaching, and will write *The Pilgrim\'s Progress* (1678), the story of a man called Christian on his journey to the Celestial City.',
      'Since 1633 the Archbishop of Canterbury, William Laud, has pushed the church the other way: more ceremony, the communion table railed off like an altar, surplices (the white linen gowns ministers must wear to lead the service) and bowing, and the bishops\' courts to punish any minister who will not conform. Laud believes he is restoring the "beauty of holiness" (a phrase from the Psalms). The Puritans call these things men\'s inventions with no ground in the Word of God, and the bishops\' power over the churches an authority that Christ never gave. Three men who attacked the bishops in print have been fined, imprisoned, and had their ears cropped.',
      'For eleven years the King has ruled without calling a Parliament. Then, in 1637, he ordered the Scots to use a new prayer book. Scotland refused. Thousands signed a National Covenant to defend their church, and last year the King marched north against them. That war ended without a battle and settled nothing. Now, short of money for another, he must ask Parliament to pay for it.',
      'Huntingdon, where our story begins, is a small market town on the River Great Ouse, in the flat farming country of eastern England, about sixty miles north of London. The university town of Cambridge lies some fifteen miles away. This is strong Puritan country, and its people talk of religion and politics as readily as of the weather and the price of corn.',
      'No one in Huntingdon knows it yet, but in little more than two years Englishmen will be fighting Englishmen. The King\'s men will be called Cavaliers. Parliament\'s men will be called Roundheads, after the close-cropped hair of the London apprentices who shouted against the bishops. There will be brave men on both sides. But for the Puritans the war will turn on one great question: whether England\'s church and nation are to be governed by the Word of God, or by the traditions of men.',
      'This is the story of a boy who will become a Roundhead. The real battles will end as they really did, and your journal will show which people and events are real and which are invented. But what he believes, whom he trusts, and how he lives by the Word he has been given: those are yours to choose.'
    ]
  },
  scenes: {

    /* ------------------------------------------------------------------ */
    c1_morning: {
      when: 'Huntingdon, spring 1640',
      characters: ['mother'],
      text: [
        'Grey light comes over the rooftops of Huntingdon, and the house smells of bread and woodsmoke. Mother has the Bible open on the table before the fire is properly lit. She always does.',
        'You are fifteen this spring, tall for it, with your father\'s hands and, Mother says, his stubbornness. Breakfast is maslin bread, half wheat and half rye, with small beer, and pottage if the week has been kind. Through the window you can see Market Hill waking: a carter\'s horse, a woman in pattens picking her way round the puddles, and somewhere a church bell telling five.',
        'The Bible on the table is a Geneva Bible, dated 1599 on its title page: thick, soft at the corners, its margins crowded with the translators\' notes. Your grandfather bought it. Your father read from it every night until the fever took him. And your mother taught you your letters from it, her finger moving under each word, until one day the words began to move for you on their own.',
        'This morning she reads from the hundred and nineteenth Psalm, slowly, as if each word costs something.'
      ],
      verse: 'ps119_105',
      textAfter: [
        '"A lantern, {name}," she says. "Not the sun. It shows you the next step, and no further. Men always want to see the whole road. God gives us the next step."',
        'She closes the book, but keeps her hand on it. "The first thing that lantern shows a man is his own heart, and then his Saviour. Your father used to say that until Christ has made you free inside, you are only arguing. When the road goes dark, and it may, you will have to decide what you walk by. And a man who walks by its light needs fewer masters."'
      ],
      journal: [
        { key: 'g_pattens', type: 'glossary', title: 'Pattens, small beer, pottage', text: 'Pattens: wooden overshoes raised on an iron ring, worn to keep shoes out of the mud. Small beer: weak beer, drunk by everyone, children included, because water was often unsafe. Pottage: a thick stew of grain and vegetables, the everyday meal of ordinary families.' },
        { key: 'g_parliament', type: 'glossary', title: 'Parliament', text: 'England\'s law-making body, in two parts: the House of Lords (nobles and bishops) and the House of Commons (members elected by towns and counties). Only Parliament could lawfully approve most taxes, which is why a king short of money had to call it.' },
        { key: 'c1_fiction', type: 'note', title: 'Fact and fiction',
          text: 'Your family, Master Hale, Will Carter, Edmund, his father and sister, Ashcombe Hall, Tom Barker, Sergeant Pryor, Gideon Thorne, Master Lacey, Mr Ainsworth, and Josiah Hartley and his father are invented, and so are the Huntingdon flood and the Proctor\'s raid. Real events, people and dates are recorded in this journal under History. Anything said aloud by a real person is listed under Invented words. Where the journal explains God\'s purposes in history, it is marked as interpretation, separate from recorded fact.' },
        { key: 'personalRule', type: 'history', title: 'The Personal Rule and the Short Parliament',
          text: 'Charles I governed without Parliament from 1629 to 1640, raising money by royal authority, most famously "Ship Money", which John Hampden refused to pay. In April 1640 the King called Parliament to pay for war against the Scots. When it insisted on airing grievances first, he dissolved it after about three weeks; it is remembered as the Short Parliament.' }
      ],
      choices: [
        { text: 'Say the verse back to her until you have it by heart.',
          to: 'c1_heritage',
          effects: { learn: ['ps119_105'] } },
        { text: 'Ask her why men once died to put the Bible into English.',
          to: 'c1_heritage',
          effects: { flags: ['askedHeritage'] } },
        { text: 'Kiss her cheek and run for the green. The drill starts at seven.',
          to: 'c1_drill',
          effects: { flags: ['skippedHeritage'] } }
      ]
    },

    /* ------------------------------------------------------------------ */
    c1_heritage: {
      when: 'Huntingdon, spring 1640',
      characters: ['mother'],
      text: [
        { if: { flags: ['askedHeritage'] }, text: '"Why did men die for it?" you ask. Mother looks at you for a long moment, then pulls her stool closer.' },
        { if: { notFlags: ['askedHeritage'] }, text: 'You say the verse back three times, then a fourth time with your eyes shut. Mother nods. "Good. Now hear what it cost to have it in English at all."' },
        'She tells it the way her own mother told it to her. Long ago, John Wycliffe\'s poor preachers carried the Scriptures from village to village, copied out by hand, and were hunted for it. Then came William Tyndale. A learned man once told him it was better to be without God\'s law than the Pope\'s, and Tyndale answered him, as John Foxe sets it down in his *Book of Martyrs*: "if God spare my lyfe ere many yeares, I wyl cause a boye that dryveth the plough, shall knowe more of the scripture then thou doest." He kept his word. He had his English New Testament printed at Worms in 1526. Copies were smuggled into England in merchants\' goods and burned by the bishops, and Tyndale himself was strangled and burned near Brussels in 1536.',
        'Then Mother does a thing she has never done before. She kneels by the hearth, works her fingers under the edge of the old hearthstone, and lifts it. Beneath it is a hollow the size of a book, lined with dry clay. "My grandmother kept her English Testament here in Queen Mary\'s time," she says, "and read it by the fire with the shutters closed. That is our family\'s part of the story." She lowers the stone gently. "Remember where it is."',
        'The exiles who fled Mary\'s fires made the very translation you read every morning. They finished it at Geneva in 1560, with verse numbers so that a plain man could find his place, and notes in the margin so that he could understand what he found. "They learned that kings and bishops stand under God\'s law too," Mother says, "the same as ploughmen."',
        '"Every word you read in English," she says, "someone paid for. Some of them paid with everything they had."'
      ],
      journal: [
        { key: 'englishBible', type: 'history', title: 'The English Bible',
          text: 'John Wycliffe and his followers produced English Bibles in manuscript in the late 1300s, and his followers, the Lollards, taught ordinary people to read them. William Tyndale translated the New Testament from Greek; printing began at Cologne in 1525, and the first complete edition came from Worms in 1526. He was executed near Brussels in 1536. The Geneva Bible of 1560 was made by English Protestant exiles in Geneva. It was the first complete English Bible divided into numbered verses, so that a plain reader could find his place, and its study notes made it the household Bible of many Puritan families.' },
        { key: 'chainOfLiberty', type: 'history', title: 'The Chain of Liberty (interpretation)',
          text: 'Christian historians in the providential tradition see a chain of events by which God spread liberty, first in the heart and then in church and state, as the Bible reached ordinary people: Wycliffe, Tyndale, the Geneva exiles, the Puritans, and onward. Stephen McDowell of the Providence Foundation calls this the Chain of Liberty, and argues that the spread of the Bible among the people led to the rise of civil liberty. This is an interpretation of history, not a recorded fact.' }
      ],
      choices: [
        { text: 'Promise her you will guard the Word as they did.',
          to: 'c1_drill',
          effects: { flags: ['promise'],
            journal: [{ type: 'event', title: 'A promise', text: 'You promised Mother that you would guard the Word as Tyndale and the Geneva exiles did.' }] } },
        { text: 'Ask her why the King\'s bishops dislike the notes in the Geneva Bible.',
          to: 'c1_drill',
          effects: { flags: ['knowsNotes'],
            journal: [{ key: 'genevaNotes', type: 'history', title: 'The Geneva notes',
              text: 'A few of the Geneva Bible\'s marginal notes approved of disobeying rulers who commanded what God forbade. King James I disliked such notes, and the King James Version of 1611 was printed without them. The quarrel was over the notes, not over God\'s Word. Both Bibles were the work of careful scholars who drew on Tyndale, and both put the Scriptures into the hands of the English people.' }] } }
      ]
    },

    /* ------------------------------------------------------------------ */
    c1_drill: {
      when: 'Huntingdon, 1640',
      characters: ['pryor', 'thorne'],
      text: [
        { if: { flags: ['skippedHeritage'] }, text: 'You reach the green out of breath and pleased with yourself, just as drill begins. Behind you, Mother\'s Bible lies closed on the table.' },
        { if: { flags: ['knowsNotes'] }, text: 'Mother\'s answer stays with you all the way to the green: some of the Geneva notes say that a king who commands what God forbids need not be obeyed. Kings do not like to read that.' },
        'On the green beyond the church, Sergeant Pryor drills the young men of the town: the pike, sixteen feet of ash that must move as one with the pikes beside it; the matchlock musket, with its slow-burning cord, loaded and fired in good order or not at all; and, for those who will listen, the basket-hilted sword. He fought for the Dutch against Spain as a young man, and has the scars to prove it. England has forgotten how to fight, he says, and may soon need to remember.',
        'Gideon Thorne, the tanner\'s son, two years older than you and twice as loud, has lit a length of match-cord to make a fine figure before the girls on the churchyard wall. He swings it, glowing, over the open powder keg.',
        'Sergeant Pryor has his back turned, forty paces off. Nobody else has seen. One spark from that match, and the keg will blow up. There is no time to think.'
      ],
      journal: [
        { key: 'g_match', type: 'glossary', title: 'Match, matchlock, bandolier',
          text: 'Match-cord: cord soaked in saltpetre that smoulders slowly. A matchlock musket fires when a lever lowers the glowing match into a pan of priming powder. Musketeers carried their charges in small wooden bottles hung from a shoulder belt, the bandolier. Stray sparks near loose powder were a constant danger.' },
        { key: 'g_pike', type: 'glossary', title: 'Pike',
          text: 'A spear of ash about sixteen feet long, often cut shorter by soldiers on the march. Pikemen stood in a close block to protect the musketeers, especially from cavalry.' },
        { key: 'trainedBands', type: 'history', title: 'Trained bands',
          text: 'Each English county had "trained bands", a part-time militia drilled with pike and musket. Many Englishmen had also gained real experience as volunteers fighting for the Dutch against Spain.' },
        { key: 'swedishDiscipline', type: 'history', title: 'The Swedish Discipline',
          text: 'King Gustavus Adolphus of Sweden led the Protestant cause in the Thirty Years War from 1630 until he was killed at Lützen in 1632. Building on the drill of Maurice of Nassau in the Dutch army, he used small, well-drilled units, light field guns, and cavalry that charged home with the sword. His Articles of War required daily prayers and punished plunder and blasphemy. An English account, *The Swedish Discipline*, was printed in London in 1632, and many Scots and English officers learned their trade in his service, among them Alexander Leslie, who commanded the Scots against King Charles in 1639. Parliament\'s best commanders, Cromwell above all, later built their armies on these lessons.' },
        { key: 'dutchRevolt', type: 'history', title: 'The Dutch Revolt',
          text: 'The Dutch rose against Spanish rule in 1568, fighting for self-government and the Protestant faith; the war lasted until 1648. Thousands of English volunteers served with the Dutch. The Dutch city of Leiden sheltered the English Separatists later called the Pilgrims from 1609 until they sailed for New England in 1620.' }
      ],
      // The chapter's first peril check, against the clock. Acting yourself saves the green (the cost
      // differs); calling for Pryor, or freezing until time runs out, ends in disaster (c1_keg_blast).
      timed: { seconds: 8, onTimeout: 1, prompt: 'One spark, and the keg blows up. Act now!' },
      choices: [
        { text: 'Grab the match out of his hand.',
          to: 'c1_keg',
          check: { stat: 'courage', need: 2,
            plus: [{ flags: ['promise'], n: 1, label: 'your promise to Mother' }, { flags: ['askedHeritage'], n: 1, label: 'the martyrs\' example' }] },
          effects: { flags: ['kegGrab', 'thorneGrudge'], stats: { courage: 1 },
            journal: [{ key: 'ev_keg', type: 'event', title: 'The powder keg', text: 'On the drill green you snatched a burning match out of Gideon Thorne\'s hand as he swung it over an open powder keg. Thorne, the tanner\'s son, had to thank you in front of everyone. He has not forgiven you for it.' }] },
          fail: { effects: { flags: ['kegGrab', 'kegBurn', 'thorneGrudge'],
            journal: [{ key: 'ev_keg', type: 'event', title: 'The powder keg', text: 'On the drill green you swept a burning match off an open powder keg with your bare hand, and burned your knuckles doing it. Sergeant Pryor said you were brave but slow: your heart moved before your hand. Gideon Thorne has not forgiven you for shaming him.' }] } } },
        { text: 'Shout for Sergeant Pryor.',
          to: 'c1_keg_blast' },
        { text: 'Snatch up the keg\'s lid and slam it down.',
          to: 'c1_keg',
          effects: { flags: ['kegLid', 'thorneGrudge'], stats: { leadership: 1 },
            journal: [{ key: 'ev_keg', type: 'event', title: 'The powder keg', text: 'On the drill green you slammed the lid onto an open powder keg while Gideon Thorne swung a burning match over it. The girls on the wall laughed at him, and he has not forgiven you.' }] } }
      ]
    },

    /* ------------------------------------------------------------------ */
    // Game over: calling for Pryor (or freezing) is too slow. The player goes back to the drill green.
    c1_keg_blast: {
      when: 'Huntingdon, 1640',
      title: 'Too Late',
      characters: ['pryor', 'thorne'],
      text: [
        'For one frozen heartbeat you can only stare. Then you cry out, "Sergeant!" Pryor turns at the sound and starts to run, but forty paces is too far. Thorne jumps at your shout, the match dips, and a single spark falls into the open keg.',
        'There is a flash brighter than noon, and a roar you feel more than hear. The world goes white, then silent. You never feel the ground.',
        'Here your story ends, before it has well begun. Sergeant Pryor could not cover forty paces in a heartbeat. Only someone standing beside the keg could stop that spark, and you were the one standing there.'
      ],
      choices: [
        { text: 'Go back to the drill green and try again.', to: 'c1_drill' }
      ]
    },

    /* ------------------------------------------------------------------ */
    c1_keg: {
      when: 'Huntingdon, 1640',
      characters: ['pryor', 'thorne'],
      text: [
        { if: { flags: ['kegGrab'], notFlags: ['kegBurn'] }, text: 'You close your hand on the cord below the glowing end and wrench it out of his fingers, and grind the burning tip into the wet grass under your heel.' },
        { if: { flags: ['kegBurn'] }, text: 'You snatch at the match, but Thorne twists away, laughing, and the glowing cord drops onto the rim of the keg. You sweep it off with your bare hand. It spits sparks across your knuckles before it lands, hissing, in the wet grass.' },
        { if: { flags: ['kegLid'] }, text: 'You snatch the lid out of the grass and slam it down on the keg with both hands. The match swings harmlessly over solid oak. Thorne stares at you, then at the lid, and the girls on the wall start to laugh at him.' },
        'For a moment the whole green is silent. Then Sergeant Pryor walks over, very slowly, and looks at Thorne for a long while. "Powder is a soldier\'s bread and his coffin both," he says. "That boy has just saved your life and mine, and you will thank him." Every eye on the green turns to Thorne. Red creeps up his neck to his ears: to be scolded like a child, in front of the whole drill and the girls on the wall, is worse to him than the danger was. He mutters his thanks without looking at you. When his eyes do lift, they say something else.',
        'Until this morning Thorne was the strongest lad on the green and the one Pryor praised. As Pryor turns away, Thorne steps close to you, smiling, and says quietly, "I don\'t forget a debt, scholar. I pay it back when nobody is looking." Then he is laughing with his friends again, and telling the girls on the wall that you were lucky, and that one day the whole town will see which of you is the better soldier. Anyone watching would think he had wished you good day.',
        'Once the green has settled, Pryor takes a battered little book from his coat: *The Swedish Discipline*, printed in London when you were a small boy. It tells how Gustavus Adolphus, King of Sweden and the great Protestant captain of the German wars, made his army the terror of Europe: drill until every man knows his place, horsemen who charge home with the sword instead of halting to fire their pistols, no plunder and no swearing, and prayers in every regiment morning and evening. He looks hard at Thorne. "An army that prays together and drills together does not run," he says. "And it does not play with fire."',
        '"You will each pick one weapon, and learn it until your body knows it without you," he says. "Fear makes a fool of the mind. It cannot touch what the hands already know."',
        'But before anyone chooses, he hands everyone an ash staff. "Timing and distance before steel. A man who learns them on the staff can carry them to any weapon."',
        { if: { flags: ['kegBurn'] }, text: 'Before the staff work begins, Pryor binds your blistered hand himself. "Brave, but slow," he says. "Your heart moved first and your hand after. We will mend the order of that." The burn stings for a week.' }
      ],
      challenge: 'hema_c1_true_times',
      choices: [
        { text: 'The pike. A wall of men who trust each other.',
          to: 'c1_edmund',
          effects: { flags: ['pike'], stats: { trust: 1 },
            journal: [{ type: 'event', title: 'The pike', text: 'Sergeant Pryor drilled you at the pike, where every man depends on the man beside him.' }] } },
        { text: 'The musket. Steady hands, and the drill called out in order.',
          to: 'c1_edmund',
          effects: { flags: ['musket'], stats: { leadership: 1 },
            journal: [{ type: 'event', title: 'The musket', text: 'Sergeant Pryor drilled you at the musket. Before long he had you calling the motions for the others.' }] } },
        { text: 'The sword. Quick and close, where a man\'s own hand must answer for him.',
          to: 'c1_edmund',
          effects: { flags: ['sword'], stats: { courage: 1 },
            journal: [{ type: 'event', title: 'The sword', text: 'Sergeant Pryor taught you the basket-hilted sword: the cut, the thrust and the guard.' }] } }
      ]
    },

    /* ------------------------------------------------------------------ */
    c1_edmund: {
      when: 'Huntingdon, summer 1640',
      characters: ['edmund'],
      text: [
        { if: { flags: ['pike'] }, text: 'Weeks pass, and spring turns to summer. One evening you come home from drill with your shoulders aching from the pike…' },
        { if: { flags: ['musket'] }, text: 'Weeks pass, and spring turns to summer. One evening you come home from drill smelling of match-cord, your ears still ringing…' },
        { if: { flags: ['sword'] }, text: 'Weeks pass, and spring turns to summer. One evening you come home from drill with a bruised wrist and Pryor\'s last guard still in your arms…' },
        '…and find a grey mare tied at your gate. Your cousin Edmund has ridden over from his father\'s house at Ashcombe, three miles off beyond Brampton, with a basket of apples from the orchard and a new hat he is clearly proud of.',
        'You have known Edmund all your life. He is quick to laugh and quick to forgive, he sits a horse better than anyone in the county, and he loves the Church of England with his whole heart: its bells, its seasons, and above all the Book of Common Prayer.',
        '"You Puritans," he says, settling on the bench with an apple, "pray as if God were deaf and needed telling twice. We have prayers the whole realm has said together for nearly a hundred years. When I say them, I know my mother said them, and the King says them. Is that not a kind of love?"'
      ],
      journal: [
        { key: 'g_surplice', type: 'glossary', title: 'Surplice', text: 'A loose white linen gown worn over a minister\'s clothes when he leads a service. The Prayer Book and the bishops required it. Many Puritan ministers refused to wear it, because Scripture nowhere commands it, and some lost their places for refusing.' },
        { key: 'g_covenant', type: 'glossary', title: 'Covenant', text: 'A solemn, binding agreement made before God. The Scots\' National Covenant of 1638 bound its signers to defend their Reformed church.' },
        { key: 'scots1637', type: 'history', title: 'The Scots and the Prayer Book',
          text: 'In 1637 Charles I ordered a new Prayer Book for the Church of Scotland. Its first reading in St Giles\' Cathedral, Edinburgh, in July 1637 set off a riot. In 1638 thousands of Scots signed the National Covenant, binding themselves to defend the Reformed faith. The King\'s two failed campaigns against them, the Bishops\' Wars of 1639 and 1640, forced him to call Parliament.' },
        { key: 'prayerBook', type: 'history', title: 'The Book of Common Prayer',
          text: 'The Book of Common Prayer was first issued in 1549; its chief author, Archbishop Thomas Cranmer, was burned at Oxford in 1556 under Queen Mary. The Act of Uniformity of 1559 made its use compulsory in every parish. Puritans objected that it kept ceremonies with no warrant in Scripture, among them the surplice, the sign of the cross in baptism, kneeling to receive communion and the ring in marriage, and that it forced set prayers on every minister. Ministers who would not conform could be suspended or put out of their livings.' }
      ],
      choices: [
        { text: 'Tell him God gave His Word, not a service book, and no bishop may bind a man\'s conscience with ceremonies the Word does not command.',
          to: 'c1_debate1',
          effects: { flags: ['debateWord'], stats: { faith: 1, courage: 1 } } },
        { text: 'Answer him from the Bible: "Thy word is a lantern unto my feet." The lantern is enough. The bishops have no business hanging their own lamps beside it.',
          to: 'c1_debate1',
          requires: { verses: ['ps119_105'] },
          effects: { flags: ['debateVerse'], stats: { faith: 1, leadership: 1 } } },
        { text: 'Laugh, and change the subject. He is your cousin, and it is too fine a day to quarrel about religion.',
          to: 'c1_debate1',
          effects: { flags: ['debateDodge'], stats: { faith: -1 } } }
      ]
    },

    /* ------------------------------------------------------------------ */
    c1_debate1: {
      when: 'Huntingdon, summer 1640',
      characters: ['edmund'],
      text: [
        { if: { flags: ['debateWord'] }, text: '"And where does your Bible forbid a surplice?" Edmund demands, meaning the white linen gown the law makes every minister wear. "Where does it command one?" you answer. "God said it plainly in Deuteronomy," and you find the place in Mother\'s Geneva: *thou shalt put nothing thereto, nor take ought therefrom* (Deuteronomy 12:32, Geneva Bible). "The bishops have put a great deal." You name the things Master Hale, the town\'s lecturer, has taught you to look for in Scripture and not found there: the white surplice, the sign of the cross at baptism, kneeling at the rail, and lord bishops with courts to fine and silence godly ministers. Edmund argues every point and loses his temper at the last. You do not give an inch. Nothing is settled, but you have said what is true, and you would say it again.' },
        { if: { flags: ['debateVerse'] }, text: 'Edmund laughs, though not unkindly. "And who wrote the Prayer Book, cousin, if not men who loved that lantern? Cranmer burned for it, the same as your Tyndale." "Cranmer burned for the Gospel, and I honour him for it," you say. "But no book of men\'s making should be forced on every church in England by law, as if it stood beside the Bible." For once Edmund has no answer ready, and he does not try to laugh one up.' },
        { if: { flags: ['debateDodge'] }, text: 'You laugh, and ask about his new hat instead, and the afternoon passes pleasantly enough.' },
        'When he goes, he leans down from the saddle. "Come and ride with me at Ashcombe this winter. Father has a horse that needs a rider, and you sit a horse like a sack of wool."',
        { if: { flags: ['debateDodge'] }, text: 'That evening Mother asks what you and Edmund talked of, and when you tell her, she is quiet a long while. "Peace is a good thing," she says at last. "But not peace bought by keeping silent about God\'s truth. The martyrs could have had that kind of peace any day they liked."' },
        { if: { notFlags: ['debateWord'] }, text: 'That night, by the last of the candle, you find the place Master Hale, the town\'s lecturer, once showed you, where our Lord answers the Pharisees about their ceremonial washings:' },
        { if: { flags: ['debateWord'] }, text: 'That night, by the last of the candle, you find the place Master Hale once showed you, where our Lord answers the Pharisees about their ceremonial washings:' }
      ],
      verse: 'mark7_8',
      textAfter: [
        '"The tradition of men," you say aloud to the empty room, and you think of the surplice, the cross, the rail and the bishops\' courts. You read the verses over until you have them by heart. In the margin beside them, in your father\'s hand, is a note you have never noticed before: *Gal. 5:1. The liberty Christ bought.*'
      ],
      effects: { learn: ['mark7_8'] },
      choices: [
        { text: 'When autumn comes, go to hear Master Hale\'s Sunday lecture.', to: 'c1_hale' }
      ]
    },

    /* ------------------------------------------------------------------ */
    c1_hale: {
      when: 'Huntingdon, autumn 1640',
      characters: ['hale', 'tom', 'edmund'],
      text: [
        'On Sunday afternoon the church is full for Master Hale\'s lecture. He is a tall, plain man with ink on his cuffs, and he preaches without notes, though he carries the whole of Scripture in his head and half of it in Hebrew.',
        'Today it is Nehemiah. The exiles have come home to a ruined Jerusalem, and before the walls are finished they gather in the square, and Ezra the scribe reads them the Law from morning until midday.'
      ],
      verse: 'neh8_8',
      textAfter: [
        '"Mark it," says Master Hale. "They did not only read. They gave the sense. A Bible read in words the people cannot follow is a candle under a bushel. The Word must be read, and understood, by every soul in this parish. Wycliffe\'s followers, the Lollards, taught weavers and ploughmen their letters in secret, so they could read the Law for themselves. I ask no less of you. And mark what followed in Nehemiah: the people wept, then they rejoiced, and then they set their names to a covenant. The heart first, then the city."',
        'He has hardly finished when the church door bangs open. A man in a black gown strides up the aisle with a paper in his fist: the apparitor, the officer who serves the summonses of the bishop\'s courts. In a flat voice he reads it out before the whole congregation. Master Hale is cited to appear before the archdeacon\'s court for lecturing without first reading the Prayer Book service in a surplice and hood, as the King\'s Instructions require of every lecturer. Master Hale hears him to the end without a word. When the door has closed behind him, he says quietly, "They may silence me. They cannot silence this." He lays his hand on the Bible. "They will have a surplice on a man before he may open God\'s Word to you, and the King\'s Book of Sports gives this parish leave to be dancing on the green at this very hour, on the Lord\'s Day. Every ceremony they press upon us is a tradition of men, with no ground in the Word of God. Christ gave His church pastors, teachers and elders. He never gave it lords."',
        'Afterwards he finds you at the door. "There is a boy, Tom Barker, the ploughman\'s son. Twelve years old and cannot read a word, and his father thinks letters are for gentlefolk. Will you teach him? Two evenings a week, this winter."',
        'Over his shoulder you see Edmund waiting at the churchyard gate. He has come to settle the riding he spoke of in the summer: he wants you riding with him at Ashcombe two evenings a week, this winter.',
        'You cannot easily do both.'
      ],
      effects: { learn: ['neh8_8'] },
      journal: [
        { key: 'g_lecturer', type: 'glossary', title: 'Lecturer', text: 'A preacher paid by a town or parish to give extra sermons, often on weekday or Sunday afternoons.' },
        { key: 'lecturers', type: 'history', title: 'Lecturers',
          text: 'Many Puritan-minded towns and parishes paid "lecturers" to preach extra sermons, often on weekday or Sunday afternoons, alongside the regular services of the parish. Archbishop Laud worked to restrict them, and the church courts disciplined ministers who would not wear the surplice or follow the Prayer Book exactly. In 1629 the King\'s Instructions ordered every lecturer to read the Prayer Book service in surplice and hood before his lecture.' },
        { key: 'bookOfSports', type: 'history', title: 'The Book of Sports',
          text: 'King James I issued a Declaration of Sports in 1618, allowing dancing, archery and other games on Sundays after church. Charles I reissued it in 1633 and ordered it read in parish churches. Puritans held it an open breach of the Fourth Commandment, and some ministers who refused to read it were suspended.' },
        { key: 'bradford', type: 'history', title: 'William Bradford on the bishops and ceremonies',
          text: 'William Bradford, governor of the Pilgrims\' Plymouth Colony in New England, began his history *Of Plymouth Plantation* around 1630. He described the struggle in the English church as one between those who sought "the right worship of God and the discipline of Christ in the Church according to the simplicity of the gospel and without the mixture of men’s inventions", and those who used the bishops\' power to punish ministers who would not conform. The ceremonies forced on them, he wrote, had "no ground in the word of God." Bradford had left the Church of England altogether; most Puritans stayed in it and worked to reform it, but many shared his judgment of the bishops and their ceremonies. His book was not printed in full until 1856. (Quoted from the modern-English edition by Harold Paget, 1909.)' }
      ],
      choices: [
        { text: 'Teach Tom to read.',
          to: 'c1_teach',
          effects: { flags: ['taughtTom'], stats: { mercy: 1, faith: 1 } } },
        { text: 'Ride with Edmund at Ashcombe.',
          to: 'c1_ride',
          effects: { flags: ['rider'], stats: { courage: 1, friendship: 1 } } },
        { text: 'Try to do both, whatever it costs your own reading and your sleep.',
          to: 'c1_both',
          effects: { flags: ['taughtTom', 'rider'], stats: { mercy: 1, friendship: 1, faith: -1 } } }
      ]
    },

    /* ------------------------------------------------------------------ */
    c1_teach: {
      when: 'Huntingdon, winter 1640–41',
      characters: ['tom'],
      text: [
        'The Barkers\' cottage is one room, smoky and cold. You teach Tom by rushlight with a slate and a borrowed primer, while his father mends harness in the corner and pretends not to listen.',
        'Master Hale suggests a verse to practise on. "It was spoken to a soldier," he says, "but it will serve a scholar of twelve."'
      ],
      verse: 'josh1_8',
      textAfter: [
        'Tom is slow, and then all at once he is quick. By Candlemas he can read the verse alone, his finger under each word just as Mother\'s once was under yours. When he reaches the last words, *good success*, he looks up as if someone has handed him a field of his own. In the corner, his father sets down the harness. "Letters for gentlefolk," he mutters, "and ploughboys too, it seems." He takes up his work again, but he no longer pretends not to listen.',
        'Then, in February, the thaw comes all at once. One night Tom hammers on your door, soaked to the knees. The Ouse has burst over the low meadows, and his father went out after the ewes and is cut off on a hummock of ground in the dark, with the water still rising round him.'
      ],
      effects: {
        learn: ['josh1_8'],
        journal: [
          { type: 'event', title: 'Tom Barker', text: 'Over the winter you taught Tom Barker, the ploughman\'s son, to read. His first verse was Joshua 1:8.' }
        ]
      },
      // A peril against the clock (the Tom route's own danger). Barker is saved every way; the cost differs.
      timed: { seconds: 8, onTimeout: 2, prompt: 'Run for the meadow!' },
      choices: [
        { text: 'Wade out with a hurdle stake, testing the ground ahead of you, and bring him back yourself.',
          to: 'c1_flood',
          check: { stat: 'courage', need: 3 },
          effects: { flags: ['floodWade'], stats: { courage: 1 } },
          fail: { effects: { flags: ['floodWade', 'floodSwept'] } } },
        { text: 'Rouse the street and bring the ferryman\'s boat down the lane.',
          to: 'c1_flood',
          effects: { flags: ['floodBoat'], stats: { leadership: 1 } } },
        { text: 'Shout to him to stay where he is, and wait for light.',
          to: 'c1_flood',
          effects: { flags: ['floodWait'] } }
      ]
    },

    /* ------------------------------------------------------------------ */
    c1_flood: {
      when: 'Huntingdon, February 1641',
      characters: ['tom'],
      text: [
        { if: { flags: ['floodWade'], notFlags: ['floodSwept'] }, text: 'The water is black and bitter cold, and over the ditches it is deeper than it looks. You feel your way with the stake, a step at a time, and find old Barker clinging to a willow with two ewes bleating at his knees. You bring him back along your own footsteps, his hand on your shoulder, and Tom hauls you both out onto the lane.' },
        { if: { flags: ['floodSwept'] }, text: 'Halfway out, the ground goes from under you and the current takes you off your feet. You come up gasping, your stake gone. It is old Barker who reaches you, with Tom roaring from the bank, and the two of you come out together, half drowned and holding each other up.' },
        { if: { flags: ['floodBoat'] }, text: 'You beat on doors up and down the street until a dozen men are out with lanterns. The ferryman grumbles, but you drag his boat down the flooded lane between you, and you row out to the hummock with Tom holding the light. Old Barker climbs in with a ewe under each arm.' },
        { if: { flags: ['floodWait'] }, text: 'You shout yourself hoarse across the water, and he shouts back that he will hold. It is the longest night of your life. At first light the ferryman rows out and brings him in, blue with cold and very much alive. He looks at you a long time, and says nothing.' },
        'A week later there is a loaf on your doorstep, and the week after that, another. Then Tom tells you something that makes you sit down on the step. Every night since the flood, his father has had him read a chapter aloud by the fire, and then the old man prays, in his own rough words, for the first time in his life.',
        { if: { flags: ['floodWait'] }, text: 'The loaves are Tom\'s doing, you suspect, more than his father\'s. But the chapter by the fire is the old man\'s own idea.' },
        'When you tell Master Hale, he is quiet for a while. "First the Word in one boy\'s heart," he says, "and now it is in the household. That is how God mends a parish, and in the end a kingdom: one heart at a time, and then one house at a time. A man who can read God\'s law can govern himself by it. And a parish of such men needs very little governing."'
      ],
      effects: {
        journal: [
          { type: 'event', title: 'The flood', text: 'When the Ouse flooded the low meadows in February, you went to the rescue of Tom Barker\'s father, cut off by the rising water. Afterwards he began family prayers, with Tom reading the chapter. (The flood and the Barkers are invented.)' },
          { key: 'selfGovernment', type: 'history', title: 'Self-government (interpretation)',
            text: 'In the providential tradition, Stephen McDowell argues that liberty moves from the inside out: the more self-government a person has within, under God, the less outward government he needs, and a changed heart changes first the household, then the church and the nation. Puritans taught reading so that every household could know and obey Scripture for itself, and urged fathers to lead family worship. This is an interpretation, not a recorded fact.' }
        ]
      },
      choices: [
        { text: 'The water goes down, and spring comes.', to: 'c1_spring' }
      ]
    },

    /* ------------------------------------------------------------------ */
    c1_spring: {
      when: 'Huntingdon, April 1641',
      characters: ['pryor', 'thorne'],
      text: [
        { if: { flags: ['floodSwept'] }, text: 'Your chest is sore from the flood all through March, but by April you are yourself again.' },
        'By spring, the news from London has changed things for Master Hale. His case before the archdeacon\'s court has quietly been dropped. Parliament met in November. In December fifteen thousand Londoners petitioned it to pull up the bishops\' government root and branch, and before Christmas it impeached Archbishop Laud. In March it sent him to the Tower. The church\'s officers walk softly now.',
        'On market day you pass Gideon Thorne outside his father\'s tannery. He is telling a knot of lads how he once saved the whole drill green from a powder keg. When he sees you, he stops, smiles, and touches his cap, as pleasant as you please. The lads laugh at something he says after you have gone by.',
        'One evening in April, Sergeant Pryor leans on your gate with two ash staves over his shoulder. The news from London is all of the Earl of Strafford, the King\'s great minister, on trial for his life before Parliament, and Pryor has been reading it in the alehouse.',
        '"They will have his head, or the King will lose London," he says. "Either way, England will want soldiers before long." He tosses you a staff. "A year since the powder keg. Let us see what your hands have learned. One bout."'
      ],
      journal: [
        { key: 'rootAndBranch', type: 'history', title: 'Root and Branch',
          text: 'In December 1640 a petition signed by about 15,000 Londoners asked Parliament to abolish government by bishops "root and branch". In 1641 the Commons debated a Root and Branch Bill to do it, and Oliver Cromwell was among its supporters. Parliament finally abolished archbishops and bishops in 1646.' }
      ],
      action: 'bout_pryor',
      choices: [
        { text: 'Spring passes, then summer. In the autumn, a letter comes from Master Hale.', to: 'c1_cambridge' }
      ]
    },

    /* ------------------------------------------------------------------ */
    c1_ride: {
      when: 'Ashcombe, winter 1640–41',
      characters: ['edmund', 'sirRobert', 'margaret'],
      text: [
        'Edmund\'s father, Sir Robert, has a spare horse, a bay gelding called Bramble, with a mind of his own. For the first month he puts you in the mud whenever he likes. Then, slowly, you learn: to sit the gallop, to keep your knee against the next rider\'s knee, to wheel on command and not to charge on alone.',
        'Edmund is a patient teacher and a merciless mocker, and you have rarely been happier. He has one vanity: no one in the county, he says, sits a horse as well as he does. It is very nearly true.',
        'In January the river freezes, and Edmund\'s sister Margaret goes out on the ice after a strayed lamb. You hear the crack before you hear her cry.',
        'She is in the black water to her shoulders, clawing at an edge that breaks every time she grips it. Edmund is running for the bank. Bramble\'s halter rope is in your hand.'
      ],
      // The second peril check. Margaret is saved either way; the cost differs.
      choices: [
        { text: 'Throw yourself flat on the ice and push the rope out to her.',
          to: 'c1_ice',
          check: { stat: 'courage', need: 3 },
          effects: { flags: ['iceRope'], stats: { courage: 1 } },
          fail: { effects: { flags: ['iceRope', 'iceFever'], stats: { friendship: 1 } } } },
        { text: 'Run to the barn for a ladder to lay across the ice.',
          to: 'c1_ice',
          effects: { flags: ['iceLadder'], stats: { leadership: 1 } } }
      ]
    },

    /* ------------------------------------------------------------------ */
    c1_ice: {
      when: 'Ashcombe, winter 1640–41',
      characters: ['edmund', 'sirRobert', 'margaret'],
      text: [
        { if: { flags: ['iceRope'], notFlags: ['iceFever'] }, text: 'You throw yourself flat, as Sergeant Pryor once said men do on the Dutch canals, to spread your weight, and push the rope out to her across the ice. Edmund hauls on your boots. It is a long minute before all three of you are on the bank, soaked and shaking and laughing like fools.' },
        { if: { flags: ['iceFever'] }, text: 'You crawl out too fast. Ten feet from her the ice gives under your chest, and then you are both in the water, and the cold is like a fist. It is Edmund who saves you, flat on the ice with the halter rope wound round his wrist, hauling you both out one after the other. That night you shake with fever, and you lie a fortnight in Sir Robert\'s best bed while Edmund reads to you, badly, on purpose.' },
        { if: { flags: ['iceLadder'] }, text: 'You sprint for the barn and come back staggering under a ladder. Together you and Edmund slide it out across the ice like a bridge. Edmund crawls along it, you hold the end steady, and between you Margaret comes out of the water and up the rungs, white and gasping, still clutching the lamb.' },
        { if: { flags: ['iceFever'] }, text: 'Margaret says nothing at all to you then. But the first evening you come down to supper, she sends the best of the apples down the table to your place.' },
        { if: { notFlags: ['iceFever'] }, text: 'Margaret says nothing at all to you then. But that evening at supper, she sends the best of the apples down the table to your place.' },
        'In the evenings, Edmund\'s father talks by the fire. Sir Robert is no courtier. He reads his Bible every morning, gives generously to the poor of his parish, and loves the King the way he loves the old oak in his park.',
        '"The King is the keystone of the arch," he says. "I grant you he has made mistakes. But pull out the keystone, and the whole arch falls. And it falls on the poor first."'
      ],
      textAfter: [
        'One night, riding home, you pass the Barkers\' cottage, dark and silent. Someone else will have to teach Tom his letters, or no one will.'
      ],
      effects: {
        flags: ['savedMargaret'],
        journal: [{ type: 'event', title: 'Winter at Ashcombe', text: 'You spent the winter riding at Ashcombe with Edmund, and learned to sit a horse at the gallop and to ride knee to knee in a line. You and Edmund pulled his sister Margaret from the broken ice. Sir Robert made the Royalist case honestly: the King is the keystone of the arch.' }]
      },
      choices: [
        { text: 'The ice breaks up, and spring comes.', to: 'c1_spring' }
      ]
    },

    /* ------------------------------------------------------------------ */
    c1_both: {
      when: 'Huntingdon and Ashcombe, winter 1640–41',
      characters: ['tom', 'edmund'],
      text: [
        'It is a hard winter. Two nights a week you teach Tom by rushlight in the Barkers\' smoky cottage; two more you ride at Ashcombe until your legs shake. Somewhere in between you sleep.',
        'Tom learns slowly from Joshua 1:8, and you learn it with him. Edmund teaches you to sit a horse at the gallop and to keep your place in a line.',
        'Your own Bible reading shrinks to a verse snatched at dawn. You fall asleep at family prayers. Mother notices before you do.',
        '"You are pouring water out of a jug you never fill," she says, and you have no answer.',
        'That night you open your Bible to Tom\'s verse, and it reads differently:'
      ],
      verse: 'josh1_8',
      textAfter: [
        'Then, in February, the thaw comes all at once. You are stumbling home from Ashcombe near midnight when Tom comes splashing up the lane to meet you. The Ouse has burst over the low meadows, and his father went out after the ewes and is cut off on a hummock in the dark, with the water still rising.'
      ],
      effects: {
        learn: ['josh1_8'],
        journal: [{ type: 'event', title: 'A hard winter', text: 'You taught Tom Barker to read and rode with Edmund at Ashcombe, but your own reading and prayer suffered for it.' }]
      },
      // The same flood as the Tom route, met on the way home from Ashcombe, tired.
      timed: { seconds: 8, onTimeout: 2, prompt: 'Run for the meadow!' },
      choices: [
        { text: 'Wade out with a hurdle stake, testing the ground ahead of you, and bring him back yourself.',
          to: 'c1_flood',
          check: { stat: 'courage', need: 3 },
          effects: { flags: ['floodWade'], stats: { courage: 1 } },
          fail: { effects: { flags: ['floodWade', 'floodSwept'] } } },
        { text: 'Rouse the street and bring the ferryman\'s boat down the lane.',
          to: 'c1_flood',
          effects: { flags: ['floodBoat'], stats: { leadership: 1 } } },
        { text: 'Shout to him to stay where he is, and wait for light.',
          to: 'c1_flood',
          effects: { flags: ['floodWait'] } }
      ]
    },

    /* ------------------------------------------------------------------ */
    c1_cambridge: {
      when: 'Cambridge, autumn 1641',
      characters: ['will'],
      text: [
        'Master Hale has found you a place at Emmanuel College as a sizar, a poor scholar who waits at table and runs errands to pay for his learning. Mother cries when you go, then tells you to stop fussing.',
        'Emmanuel is a plain brick college with a chapel that faces the wrong way, north and south, as if to say it will not bow to old customs. Its men have gone out to preach all over England, and over the sea: Thomas Hooker and John Cotton, who now preach in New England, were fellows here, and John Harvard, who left his books to the new college at Cambridge in Massachusetts, was a scholar here not ten years ago.',
        'Cambridge is in a ferment. Parliament has been sitting at Westminster for a year, and the town\'s member is Oliver Cromwell, a Huntingdon man; Mother remembers him as a boy at the grammar school.',
        'Will Carter, who grew up two doors from you in Huntingdon, finds you on your second day, waving a pamphlet. "No Star Chamber since July!" he crows across the market. "No more ears cropped for printing the truth!" The fall of Strafford is still the talk of the town, and Will has a woodcut of the scaffold pinned over his bed. "The King promised him on his word as a king that he should not suffer," Will says, "and then signed his death warrant. If that is what the King\'s word is worth to his best servant, what is it worth to the rest of us?" He has ink to the elbows and the same grin he had at seven. He is apprenticed now to the University Printer, near Great St Mary\'s.',
        '"By day we print Latin grammars for the gownsmen," he says, dropping his voice. "By night the journeyman prints English, for anyone who can spell out a line, and asks no licence for it. A whole country wants to read, and I\'m always hungry. Come and help me in the evenings. I\'ll teach you the trade, and the journeyman pays a few pence a night."',
        'But first your tutor means to examine you, and he has warned you that sizars who fall behind do not stay long. Master Hale has promised to write to you every week.'
      ],
      // Shown once the examination is over: the story remembers how it went.
      textAfter: [
        { if: { flags: ['passedExam1'] }, text: 'Your tutor hears you out, nods once, and writes your name in his book. "You will do," he says, which from him is high praise. He lends you his own Greek New Testament for the winter.' },
        { if: { flags: ['triedExam1'], notFlags: ['passedExam1'] }, text: 'Your tutor frowns over your answers and sets you extra reading for the winter. That week Master Hale writes: "One examination is not a life. Read again, and ask again. The disciples themselves were slow to understand."' },
        { if: { flags: ['skippedExam1'], notFlags: ['passedExam1', 'triedExam1'] }, text: 'Your tutor sighs when you put him off, and says he will examine you another time instead. You had better be ready.' }
      ],
      challenge: 'quiz_c1',
      journal: [
        { key: 'g_sizar', type: 'glossary', title: 'Sizar', text: 'A poor student who paid for his studies by working: waiting at table and running errands.' },
        { key: 'emmanuelMen', type: 'history', title: 'Emmanuel College and New England',
          text: 'Emmanuel College was founded in 1584 by Sir Walter Mildmay to train preachers. Its first chapel, the old hall of the Dominican friars, ran north and south instead of facing east. Emmanuel men led the Puritan migration to New England: Thomas Hooker (founder of Hartford) and John Cotton (minister at Boston) had been fellows of the college; Samuel Stone, Hooker\'s fellow minister at Hartford, studied there; and John Harvard (BA 1632), who died in Massachusetts in 1638, left half his estate and his library to the new college at Cambridge, Massachusetts, which was named after him.' },
        { key: 'strafford', type: 'history', title: 'The fall of Strafford',
          text: 'Thomas Wentworth, Earl of Strafford, the King\'s most able minister, was condemned by Act of Parliament and beheaded on Tower Hill on 12 May 1641. In April the King had written to assure Strafford, on his word as a king, that he would not suffer in life, honour or fortune; on 10 May, with London crowds at Whitehall, he signed the act. Charles never forgave himself for it, and his opponents never forgot it. Will Carter\'s words about it are invented.' },
        { key: 'charlesCharacter', type: 'history', title: 'What Puritans thought of Charles I',
          text: 'Even his enemies granted Charles I a sober, faithful private life. Lucy Hutchinson, wife of a Parliamentarian colonel, wrote that "King Charles was temperate, chaste, and serious", but also that he was "the most obstinate person in his self-will that ever was" and "a prince that had nothing of faith or truth, justice or generosity, in him" (*Memoirs of Colonel Hutchinson*). Puritans distrusted his support for Archbishop Laud, his Catholic queen and the Mass said at court, and above all his habit of breaking his word. Royalists saw him as a devout king and, after 1649, as a martyr.' },
        { key: 'cambridge1641', type: 'history', title: 'Cambridge and the presses, 1641',
          text: 'Emmanuel College was founded in 1584 by Sir Walter Mildmay and was known for training Puritan-minded preachers. A sizar was a student who paid for his studies by working. The Long Parliament met in November 1640; Oliver Cromwell, born in Huntingdon in 1599, sat for Cambridge. Parliament abolished the Court of Star Chamber in 1641, and control of printing collapsed: pamphlets poured from the presses, most of them in London. Outside London, only the two universities, Cambridge and Oxford, had lawful presses; Roger Daniel was Printer to the University of Cambridge at this time. Will\'s night work in the game is invented.' }
      ],
      choices: [
        { text: 'Spend your evenings at Will\'s press.', to: 'c1_press' },
        { text: 'Keep to your books, and to Master Hale\'s letters.', to: 'c1_study',
          effects: { flags: ['studied'] } }
      ]
    },

    /* ------------------------------------------------------------------ */
    c1_press: {
      when: 'Cambridge, winter 1641–42',
      characters: ['will'],
      text: [
        'Will teaches you to set type: each tiny metal letter picked from the case and placed backwards in the composing stick, line by line, until your fingers know the case without your eyes.',
        'After dark, with the shutters barred, the journeyman prints cheap single sheets of Scripture for households too poor to buy a Bible. Your first job is this:'
      ],
      verse: 'tim3_16',
      textAfter: [
        '"A whole Bible costs more than most poor families can spare," Will says, pulling the first sheet off the press and holding it up to the lamp. "But a sheet like this costs a penny, and goes where no sermon ever will."',
        'Then, in the second week of January, a rider comes in from London with news that sets the whole town shouting, and the journeyman sets it in type that same night. On the fourth of January the King went down to the House of Commons with armed men at his back, to arrest five members for treason. The five had been warned, and were gone. The King looked along the empty benches, said that his birds had flown, and walked out with members shouting after him that he had broken the privilege of the House. Now London is in uproar, and the King has left his capital.',
        'It has been coming for months. In November the Commons passed the Grand Remonstrance, their long list of complaints against the King\'s government, by only eleven votes, and men almost drew swords in the House over it. Now the journeyman means to have the news on every bench in Cambridge by breakfast. You are pegging the wet sheets on the line when a fist hammers on the door. "Open, in the name of the Proctor!"'
      ],
      effects: {
        learn: ['tim3_16'],
        flags: ['helpedPress'],
        journal: [{ key: 'pressLiberty', type: 'history', title: 'The printing press and liberty',
          text: 'In the 1640s the number of pamphlets and newsbooks printed in England rose from a few hundred a year to thousands. Cheap print let ordinary people read Scripture, sermons and arguments about government for themselves. Writers in the providential tradition, such as Charles Coffin, saw the press as one of God\'s means of weakening tyranny (interpretation).' }]
      },
      journal: [
        { key: 'g_newsbook', type: 'glossary', title: 'Newsbook', text: 'A cheap printed sheet of news, sold for a penny. Weekly newsbooks reporting Parliament\'s doings began in late 1641.' },
        { key: 'g_remonstrance', type: 'glossary', title: 'Remonstrance', text: 'A formal protest or list of complaints. The Grand Remonstrance of November 1641 listed Parliament\'s grievances against the King\'s government.' },
        { key: 'fiveMembers', type: 'history', title: 'The Five Members',
          text: 'In November 1641 the Commons passed the Grand Remonstrance, a long statement of grievances against the King\'s government, by 159 votes to 148. On 4 January 1642, Charles I entered the House of Commons with armed men to arrest five members he accused of treason. His charges said they had tried to overthrow the laws of the kingdom and had encouraged the Scots to invade. The Commons declared that his coming into their House with armed men to take its members was a high breach of the privilege of Parliament. The five had been warned and had escaped. Within a week the King left London. Weekly printed newsbooks reporting Parliament\'s doings had begun in late 1641.' }
      ],
      action: 'raid_proctor',
      choices: [
        { text: 'Go on.', to: 'c1_pamphlet' }
      ]
    },

    /* ------------------------------------------------------------------ */
    c1_pamphlet: {
      when: 'Cambridge, January 1642',
      characters: ['will'],
      text: [
        { if: { flags: ['raidHidden'] }, text: 'For a week the press prints nothing but Latin grammars, and Will jumps every time a cart stops in the lane.' },
        { if: { flags: ['raidCaught'] }, text: 'You spend the next week inside the college walls, and Will spends it working off his docked wages.' },
        'Then the journeyman hands you another job: a pamphlet against Archbishop Laud and the bishops, full of slanders and jeering filth, with a woodcut worse than the words. "Set it," he says. "It sells."'
      ],
      choices: [
        { text: 'Refuse. Argue against the bishops with the truth, not with filth.',
          to: 'c1_whitehorse',
          effects: { flags: ['refusedLibel'], stats: { mercy: 1, faith: 1, courage: 1 },
            journal: [{ type: 'event', title: 'The pamphlet', text: 'You refused to set a filthy pamphlet against the bishops. Will stood with you, and the two of you lost a week\'s wages for it.' }] } },
        { text: 'Set it. The bishops cut off better men\'s ears.',
          to: 'c1_whitehorse',
          effects: { flags: ['setLibel'], stats: { faith: -1, mercy: -1 },
            journal: [{ type: 'event', title: 'The pamphlet', text: 'You set a jeering pamphlet against the bishops. It sold well. You did not read it twice.' }] } }
      ]
    },

    /* ------------------------------------------------------------------ */
    c1_study: {
      when: 'Cambridge, winter 1641–42',
      characters: ['hale', 'ainsworth'],
      text: [
        'You keep to your books: Latin in the morning, Greek in the afternoon, and the Greek New Testament by candlelight, a word at a time.',
        'Master Hale\'s letters come every week, and one of them you keep for the rest of your life. "Everyone in England is quoting Romans 13 at you this winter," he writes. "Let every soul be subject unto the higher powers. Good. It is God\'s Word. But read also what Peter said, when the council forbade him to preach:"'
      ],
      verse: 'acts5_29',
      textAfter: [
        '"Both are Scripture, and both are true. Paul bids us honour the magistrate; Peter shows us there is a line no magistrate may cross. But mark what Peter did *not* do. He refused, and he suffered for it; he did not raise a troop. If Christian men must ever take up arms against a king\'s commands, it must be at the call of lawful magistrates beneath him, such as a Parliament to which the law of England gives a voice, and only after petition and protest have failed. The French Protestants argued so in their *Defence of Liberty against Tyrants*, and the Scots say the same today."',
        '"And if it comes to war, remember what makes a war just. It must be made by a lawful authority, for a just cause, such as the defence of true religion and of the laws and liberties of the realm; it must aim at a godly peace, not at plunder or revenge; and it must be fought only out of necessity, when every petition has failed. A man who fights on those terms may fight with a clear conscience, and then he must fight hard, and well, and under discipline. But no man can keep discipline in a regiment who has not first let Christ rule his own heart."',
        'In the second week of January a boy runs up Trumpington Street crying a newsbook, the ink still wet enough to come off on your thumb. On the fourth of January the King went down to the House of Commons with armed men to arrest five members for treason, and found them warned and gone. In November the Commons had passed their Grand Remonstrance against his government by only eleven votes. Now London is in uproar, and the King has left his capital. A gownsman calls it treason; a carter calls it tyranny; they are at each other\'s collars before the boy has his penny.',
        'That evening your tutor, Mr Ainsworth, calls his pupils to his rooms. He is a sincere, scholarly man who has been kind to you, and he loves the King as he loves the Church. He has a loyal address to His Majesty on the table, deploring the tumults in London, and he wants every name in his care on it. He turns to you last. "You are Master Hale\'s pupil. Tell me plainly: did the King do wrong?" Every eye in the room is on you.'
      ],
      effects: {
        learn: ['acts5_29'],
        journal: [
          { type: 'event', title: 'Master Hale\'s letter', text: 'Master Hale wrote to you about Romans 13 and Acts 5:29: both are Scripture, and an honest man must ask when each one applies. Refusing a wicked command is one thing; taking up arms is another, and needs lawful lesser magistrates.' },
          { key: 'lesserMagistrates', type: 'history', title: 'Lesser magistrates',
            text: 'Reformation writers taught that when a ruler breaks God\'s law, lower lawful authorities (nobles, towns, parliaments) may, and sometimes must, resist him, while private persons should refuse wicked commands and suffer rather than take up arms. The French Huguenot book *Vindiciae contra Tyrannos* ("A Defence of Liberty against Tyrants", 1579) set out this case. Parliament\'s supporters used it in the 1640s; Royalists answered that Parliament had no authority over its King.' },
          { key: 'justWar', type: 'history', title: 'Just war',
            text: 'Christian teachers from Augustine onward set out the conditions for a just war: it must be declared by a lawful authority, for a just cause, and with a right intention, and (as Augustine wrote) only out of necessity; and it must be fought without needless cruelty. From 1642 Puritan preachers used this teaching to argue that Parliament, as a lawful authority, might take up arms to defend true religion and the laws and liberties of England, and that its soldiers must keep strict discipline.' }
        ]
      },
      journal: [
        { key: 'g_newsbook', type: 'glossary', title: 'Newsbook', text: 'A cheap printed sheet of news, sold for a penny. Weekly newsbooks reporting Parliament\'s doings began in late 1641.' },
        { key: 'g_remonstrance', type: 'glossary', title: 'Remonstrance', text: 'A formal protest or list of complaints. The Grand Remonstrance of November 1641 listed Parliament\'s grievances against the King\'s government.' },
        { key: 'fiveMembers', type: 'history', title: 'The Five Members',
          text: 'In November 1641 the Commons passed the Grand Remonstrance, a long statement of grievances against the King\'s government, by 159 votes to 148. On 4 January 1642, Charles I entered the House of Commons with armed men to arrest five members he accused of treason. His charges said they had tried to overthrow the laws of the kingdom and had encouraged the Scots to invade. The Commons declared that his coming into their House with armed men to take its members was a high breach of the privilege of Parliament. The five had been warned and had escaped. Within a week the King left London. Weekly printed newsbooks reporting Parliament\'s doings had begun in late 1641.' }
      ],
      // An honesty test against the clock: hesitating is the one answer that earns nothing.
      timed: { seconds: 8, onTimeout: 2, prompt: 'Answer him!' },
      choices: [
        { text: 'Answer him honestly, and with respect: the King broke the privilege of Parliament when he came with armed men to seize its members, and you cannot put your name to the address.',
          to: 'c1_whitehorse',
          effects: { flags: ['honestTutor'], stats: { faith: 1, courage: 1 },
            journal: [{ type: 'event', title: 'Mr Ainsworth\'s address', text: 'Your Royalist tutor asked you to your face whether the King had done wrong. You told him the truth, respectfully, and would not sign his loyal address.' }] } },
        { text: 'Tell him what he wants to hear, and sign. It costs nothing, and he has been kind to you.',
          to: 'c1_whitehorse',
          effects: { flags: ['flatteredTutor'], stats: { faith: -1 },
            journal: [{ type: 'event', title: 'Mr Ainsworth\'s address', text: 'You signed your tutor\'s loyal address to the King, though you did not believe a word of it.' }] } },
        { text: 'Stammer that you do not know, and say nothing more.',
          to: 'c1_whitehorse',
          effects: { flags: ['silentTutor'] } }
      ]
    },

    /* ------------------------------------------------------------------ */
    c1_whitehorse: {
      when: 'Cambridge, February 1642',
      characters: ['will'],
      text: [
        { if: { flags: ['honestTutor'] }, text: 'Mr Ainsworth looked at you a long moment, then put the address away without your name on it. "An honest opponent is worth more to me than a flattering pupil," he said. "Your Greek had better be very good." It has been. But you have lain awake since, wondering whether you spoke from conviction or only from pride.' },
        { if: { flags: ['flatteredTutor'] }, text: 'Mr Ainsworth smiled and blotted your name. He has been kinder than ever since. You cannot look him in the eye.' },
        { if: { flags: ['silentTutor'] }, text: 'Mr Ainsworth sighed, and passed on to the next pupil. You were too slow to answer him, and too slow to be honest with yourself about why.' },
        { if: { flags: ['refusedLibel'] }, text: 'You and Will lost a week\'s wages for refusing the pamphlet, and you were proud of it. Lately that pride has begun to trouble you more than the pamphlet did.' },
        { if: { flags: ['setLibel'] }, text: 'The pamphlet sold well. You have heard it read aloud in an alehouse, to roars of laughter, and every word of it in your own setting. It has begun to sit in your stomach like a stone.' },
        'One raw February evening you find yourself at the door of the White Horse, a plain old inn near King\'s College. More than a hundred years ago, young scholars crept in here to read the New Testament in Erasmus\'s new edition, and argue about Luther. One of them was Thomas Bilney, a little priest who had worn himself thin with fasts and vigils and masses, trying to make his peace with God. He bought a forbidden Testament, shut himself in his room, and the first words his eyes fell on were these:'
      ],
      verse: 'tim1_15',
      textAfter: [
        'Bilney wrote afterwards that this one sentence was sweeter to his soul than anything he had ever known: *at last I heard of Jesus*. All his fasts and pilgrimages had been running hard down the wrong road. Christ saves sinners, and he was one. They burned him for preaching it, at Norwich in 1531.',
        'You stand in the cold with your hands in your sleeves, and for the first time you see your own heart plainly. You have argued about surplices, and with yourself about kings. You have been proud of your verses and proud of your stands. But you are a sinner like Bilney, no better and no worse, and all your arguing has never once made you free.',
        'There is a verse Mother wrote on the flyleaf of your Testament the day you left home. You had never thought much about it. You think about it now.'
      ],
      effects: {
        learn: ['tim1_15'],
        journal: [
          { key: 'bilney', type: 'history', title: 'Thomas Bilney and the White Horse',
            text: 'Around 1516 the Cambridge scholar Thomas Bilney bought Erasmus\'s Greek and Latin New Testament and was converted by reading 1 Timothy 1:15. He later wrote, in Latin, that by this one sentence God taught him inwardly in his heart, and "Tandem de Jesu audiebam": at last I heard of Jesus (from Bilney\'s letter in Foxe\'s *Acts and Monuments*, as quoted by J. H. Merle d\'Aubigné). Bilney and other scholars met at the White Horse inn in Cambridge to discuss the Scriptures and Luther\'s writings; Hugh Latimer was converted through him. Bilney was burned at Norwich in 1531.' },
          { key: 'revival', type: 'history', title: 'The heart first (interpretation)',
            text: 'Providential historians teach that outward reformation of church and nation grows out of inward change in individual hearts: Christ first frees a person from sin, and changed people then change their families, churches and governments. Stephen McDowell sums it up: "Revival therefore must precede Reformation." This is an interpretation, not a recorded fact.' }
        ]
      },
      choices: [
        { text: 'Read Mother\'s verse, and give yourself to Christ, as Bilney did.',
          to: 'c1_newheart',
          effects: { flags: ['newHeart'] } }   // never points: Christ's gift, not an achievement
      ]
    },

    /* ------------------------------------------------------------------ */
    c1_newheart: {
      when: 'Cambridge, February 1642',
      characters: ['edmund'],
      text: [
        'Under the White Horse\'s sign, by the light from its window, you read the verse Mother wrote:'
      ],
      verse: 'john8_36',
      textAfter: [
        'You do not hear any voice, and the sky does not open. But standing in the lane, you tell the Lord plainly that you are a sinner, and that you will trust Christ alone to save you, not your verses, not your stands, not your cause. And something that has been clenched in you for a long time lets go.',
        'You walk back to college through the dark lighter than you have felt in years. Bilney\'s Testament, the martyrs\' fires, the old Bible on Mother\'s table: you had thought they were all about a Book. Now you see they were about a Saviour, and the Book was how He came into every cottage.',
        'A letter is waiting from Edmund. His father is ill with worry, he writes. The King is the Lord\'s anointed, and what Parliament is doing will end in blood. But he does not curse you, or Parliament\'s men, or even the Puritans. He signs it: *Your cousin always, whatever comes. I shall be in Cambridge at Easter. Meet me by the river.*'
      ],
      effects: {
        learn: ['john8_36'],
        journal: [{ type: 'event', title: 'At the White Horse', text: 'At the door of the White Horse, where Thomas Bilney\'s friends once met, you saw your own sin plainly and trusted Christ alone to save you. Mother\'s verse, John 8:36, was the first you learned as a free man.' }]
      },
      choices: [
        { text: 'At Easter, go to meet Edmund by the river.', to: 'c1_debate2' }
      ]
    },

    /* ------------------------------------------------------------------ */
    c1_debate2: {
      when: 'Cambridge, Easter 1642',
      characters: ['edmund'],
      text: [
        'You walk by the river behind the colleges. The willows are coming green, and Edmund is not laughing.',
        'He takes your pocket Testament and finds the place without looking. "Paul says it here, cousin, in your Bible and in mine. It is the same Word in both."'
      ],
      verse: 'rom13_1',
      textAfter: [
        '"The King is the power that is. Parliament has its rights, and the King should hear it. But to take up arms against the Lord\'s anointed? Scripture calls rebellion a grievous sin."',
        '"And when the bishops are gone, what then? Every cobbler his own pope, every barn its own church, a hundred sects cursing one another. The Prayer Book holds England together. Pull it down, and you will not get your godly commonwealth. You will get Babel."',
        'He means every word. He is no courtier and no papist. He is your cousin, and he is afraid for England.'
      ],
      effects: { learn: ['rom13_1'] },
      choices: [
        { text: 'Answer with Peter: "We ought rather to obey God than men." No king may command what God forbids.',
          to: 'c1_debate2_end',
          requires: { verses: ['acts5_29'] },
          effects: { flags: ['honestDebate'], stats: { courage: 1 } } },
        { text: 'Argue that Parliament is a lawful power too, a lesser magistrate under God and the laws of England, and may resist the King\'s evil counsellors when petitions fail.',
          to: 'c1_debate2_end',
          effects: { flags: ['lawfulDebate'], stats: { leadership: 1 },
            journal: [{ key: 'lesserMagistrates', type: 'history', title: 'Lesser magistrates',
              text: 'Reformation writers taught that when a ruler breaks God\'s law, lower lawful authorities (nobles, towns, parliaments) may, and sometimes must, resist him, while private persons should refuse wicked commands and suffer rather than take up arms. The French Huguenot book *Vindiciae contra Tyrannos* ("A Defence of Liberty against Tyrants", 1579) set out this case. Parliament\'s supporters used it in the 1640s; Royalists answered that Parliament had no authority over its King.' }] } },
        { text: 'Answer his Babel: Christ gave His church pastors, teachers and elders, not lords. Pull the bishops up root and branch, and the church will be ruled by the Word at last.',
          to: 'c1_debate2_end',
          effects: { flags: ['rootBranch'], stats: { courage: 1 },
            journal: [{ key: 'rootAndBranch', type: 'history', title: 'Root and Branch',
              text: 'In December 1640 a petition signed by about 15,000 Londoners asked Parliament to abolish government by bishops "root and branch". In 1641 the Commons debated a Root and Branch Bill to do it, and Oliver Cromwell was among its supporters. Parliament finally abolished archbishops and bishops in 1646.' }] } }
      ]
    },

    /* ------------------------------------------------------------------ */
    c1_debate2_end: {
      when: 'Cambridge, Easter 1642',
      characters: ['edmund'],
      text: [
        { if: { flags: ['honestDebate'] }, text: 'Edmund is quiet for a long time. "Peter disobeyed a council that forbade him to preach Christ," he says at last. "Does the King forbid you to preach Christ?" "He let his bishops silence the men who did," you answer, "and fine them, and crop their ears, and drive them over the sea to New England. Only Parliament stopped it." He has no answer to that, and he does not pretend to have one.' },
        { if: { flags: ['lawfulDebate'] }, text: '"For King and Parliament: that is your cry, is it not?" Edmund says, with a crooked smile. "You will shoot at the King\'s own banner to rescue him from his friends? And who made Parliament judge over the King?" Yet he nods slowly. Thousands of honest men are saying what you say this spring, and he knows they are not all fools.' },
        { if: { flags: ['rootBranch'] }, text: '"Pastors, teachers and elders," Edmund repeats. "And who will keep them in order, when every one of them thinks himself a prophet?" "The Word will," you say, "as it did in the apostles\' day, before there was ever a lord bishop." Edmund shakes his head. But fifteen thousand Londoners have put their names to a petition asking for exactly that, and he knows it.' },
        'As you turn back toward the town, he says, "Remember that it was one of your own Puritans who asked King James for the Bible read in every church today. And remember what the King answered when the Puritans asked him for more: no bishop, no king." He means it as a warning. You hear it as an admission. The bishops stand or fall with the King\'s claim to rule the church, and both are about to be tried.'
      ],
      journal: [
        { key: 'hamptonCourt', type: 'history', title: 'The Hampton Court Conference',
          text: 'In 1603 Puritan ministers presented King James I with the Millenary Petition, asking among other things that the sign of the cross in baptism, the ring in marriage and the compulsory surplice be done away with. At the Hampton Court Conference in 1604, James refused most of their requests, warning "No bishop, no King." He granted one request, made by the Puritan scholar John Reynolds: a new translation of the Bible, which became the King James Version of 1611.' }
      ],
      choices: [
        { text: 'Shake his hand, and let him go.', to: 'c1_hartleys' },
        // Friendship grows by shared life, never by giving ground on the Word.
        { text: 'You have not given an inch, and neither has he. Spend your last pennies on a supper for you both, and ask after his father, Margaret and the horses.', to: 'c1_hartleys',
          effects: { stats: { friendship: 1 },
            journal: [{ type: 'event', title: 'Supper with Edmund', text: 'After you and Edmund had argued about the King, you spent your last pennies on a supper together, and talked of his father, Margaret and the horses. Neither of you had changed his mind, and you parted as friends.' }] } }
      ]
    },

    /* ------------------------------------------------------------------ */
    c1_hartleys: {
      when: 'Cambridge, June 1642',
      characters: ['hale', 'josiah', 'elias'],
      text: [
        'In June, Master Hale comes to Cambridge with two strangers, burned brown by a hotter sun than England\'s. Elias Hartley is a broad, quiet man with a carpenter\'s hands. His son Josiah, a year or two older than you, has a grin that seems to come into a room before he does. They have sailed home from Connecticut, in New England, because they heard that England might soon come to blows with its King. "Twelve years we have prayed for England from the far side of the sea," Elias says. "Now we have come to do more than pray."',
        'By the afternoon you and Josiah are sitting on the college wall with his father\'s old fowling piece in pieces between you, scouring rust off the lock, and he is firing questions faster than you can answer them. In Connecticut the news comes a season late and all in pieces. So you give him the last two years whole: the Scots\' Covenant and the King\'s failed wars, the cropped men set free, Strafford\'s trial and his head, Archbishop Laud in the Tower, the Grand Remonstrance, the five members, and a Parliament that will not go home. Then, because Master Hale taught you always to begin at the beginning, you show him how it hangs together: King Henry, who broke with the Pope but kept the Mass, and yet ordered an English Bible set up in every parish church where any man might read it; Queen Elizabeth, who kept the bishops and the ceremonies and silenced the preachers who asked for more; King James at Hampton Court; and at last Laud, who pressed the ceremonies harder than any of them. "Before the summer is out," you finish, "there will be war."',
        '"And all of it about one Book," Josiah says. "Whether a ploughboy may read it, and obey it, without a bishop standing over him." He snaps the lock back into place. "Now ask me about Connecticut. I have been waiting all day."',
        'So you ask. "No bishop rules us there, and no lord either," he says. "When families mean to found a town, they gather a church first. Each one stands up and tells plainly how the Lord has dealt with his soul, and then they covenant together before God to walk in all His ways as His Word makes them known. Nobody is pressed into it. A man joins because Christ has changed his heart, or he does not join at all."',
        '"And the towns are governed the same way. The Pilgrims who sailed to Plymouth signed a compact on board their ship before they ever set foot ashore. They said they had come *for the glory of God, and advancement of the Christian faith*, and they promised to *covenant and combine* themselves *into a civil body politic*, and make *just and equal laws*. In Hartford, Mr Hooker preached that the foundation of authority is laid firstly in the free consent of people, and the next winter the freemen of our three river towns wrote down how they would be governed, and chose their magistrates by it. The very first thing it says is that we joined together to keep the liberty and purity of the Gospel of our Lord Jesus. Father says that is the whole secret: men who are not ruled by Christ will not long rule themselves."',
        'His grin fades. "It has not been easy. Five years ago this spring, Pequot warriors fell on the men and women working in the meadow at Wethersfield, our town. Nine were killed. Two girls, William Swaine\'s daughters, were carried off down the river. I knew them. We prayed for them every day, and the Lord answered: Dutch traders ransomed them and brought them home. All that summer no man went to the fields without his musket."',
        '"Not every Indian was against us," he adds. "When the Pilgrims had come through their first terrible winter, the Lord sent them Squanto, who showed them how to plant corn and where to fish, and Massasoit made a peace with them that he has kept these twenty years. Governor Bradford calls Squanto *a special instrument sent of God for their good, beyond their expectation*. And Narragansett and Mohegan men fought beside us against the Pequots. The Lord has many instruments."',
        'Then the grin is back, and he sights down the clean barrel. "And now it is England\'s turn. Parliament has London, the money and the navy. With men like Mr Cromwell to lead us, we\'ll have the King\'s army scattered by Christmas, and England as free as Hartford by spring."',
        'Half of Cambridge is saying the same this summer. But something in the way he says *men like Mr Cromwell* brings a verse from the Psalms into your head:'
      ],
      verse: 'ps118_8',
      textAfter: [
        '"Cromwell may be all you say," you tell him, "and Parliament too. But they are men. If England is set free, it will be the Lord who does it, and He may take longer about it than Christmas."',
        'Josiah looks at you, then laughs and claps you on the shoulder. "You sound like my father. He tells me that about once a week." Then, more quietly: "He is right, of course. We did not come through that summer at Wethersfield by trusting in muskets."'
      ],
      effects: { learn: ['ps118_8'] },
      journal: [
        { key: 'readingLaw1642', type: 'history', title: 'Massachusetts orders children taught (1642)',
          text: 'On 14 June 1642 the Massachusetts General Court charged the chosen men of every town to see that children were taught, and gave them power to ask parents and masters about their children\'s "ability to read & understand the principles of religion & the capitall lawes of this country" (original spelling), and to fine those who neglected it. In 1647 a further law ordered every town of fifty households to keep a schoolmaster, so that children could read the Scriptures. Josiah and his father had sailed before the first law was passed. Providential historians count such laws among the fruits of the Bible in ordinary hands (interpretation).' },
        { key: 'tyndaleToParliament', type: 'history', title: 'From Tyndale to the Long Parliament',
          text: 'William Tyndale was strangled and burned near Brussels in 1536. Henry VIII broke with Rome but kept Catholic doctrine and the Mass (the Six Articles, 1539). His Injunctions of 1538 ordered every parish church to set up an English Bible where people could read it; the Great Bible was published in 1539, and a royal proclamation of 1541 repeated the order. Under Mary I (1553-1558) about three hundred Protestants were burned. Elizabeth I\'s settlement of 1559 restored a Protestant church but kept bishops, vestments and many ceremonies, and Puritan preachers who pressed for more reform were suspended. In 1604 James I refused most Puritan requests at Hampton Court but granted a new translation of the Bible. Under Charles I and Archbishop Laud, ministers who would not conform were silenced; William Prynne lost his ears in 1634, and Prynne, Burton and Bastwick were cropped in 1637; the Scots swore the National Covenant in 1638 against the new prayer book; and the cost of war with Scotland forced the King to call Parliament in 1640.' },
        { key: 'newEnglanders', type: 'history', title: 'New Englanders come home',
          text: 'After 1640 the great migration to New England stopped, and in the 1640s more people sailed from New England back to England than came out. Among those who returned to serve Parliament were the ministers Hugh Peter and Thomas Welde, sent to England by Massachusetts in 1641; Sir Henry Vane, a former governor of Massachusetts, who became a leader in Parliament; and George Downing, one of Harvard College\'s first graduates, who later served as a chaplain and scoutmaster in the New Model Army. Josiah and Elias Hartley are invented.' },
        { key: 'bodyOfLiberties', type: 'history', title: 'New England, 1620-1641',
          text: 'The Pilgrims reached Plymouth in 1620. From 1630 many thousands of Puritans, a large number from East Anglia, followed John Winthrop to Massachusetts. In December 1641 Massachusetts adopted the Body of Liberties, drafted largely by the Puritan minister Nathaniel Ward, a written list of rights and laws.' },
        { key: 'covenantTowns', type: 'history', title: 'Covenant and consent in New England',
          text: 'In November 1620, before landing, the Pilgrims signed the Mayflower Compact. Having undertaken their voyage "for the glory of God, and advancement of the Christian faith", they promised "solemnly and mutually in the presence of God, and of one another" to "covenant and combine ourselves into a civil body politic" and to make "just and equal laws" (Bradford, *Of Plymouth Plantation*, modern English edition). New England churches were gathered by covenant: those who could give a credible account of their faith in Christ bound themselves together before God to walk in His ways. On 31 May 1638 Thomas Hooker preached at Hartford; the only record, a hearer\'s shorthand notes, gives his reason that "the foundation of authority is laid firstly in the free consent of people". In January 1639 the freemen of Hartford, Windsor and Wethersfield adopted the Fundamental Orders of Connecticut, whose preamble says they joined together "to maintaine and presearve the liberty and purity of the gospell of our Lord Jesus" (original spelling); under it they elected their magistrates. Providential historians count these covenants as links in the Chain of Liberty, freedom growing outward from hearts governed by Christ (interpretation).' },
        { key: 'wethersfield', type: 'history', title: 'Wethersfield, 1637',
          text: 'On 23 April 1637 Pequot warriors attacked settlers working in the fields at Wethersfield, Connecticut, killing nine (six men and three women) and carrying off two daughters of William Swaine. Dutch traders ransomed the girls and returned them. Connecticut declared war on the Pequots on 1 May 1637; Narragansett and Mohegan warriors fought as allies of the English, and the war ended with the Pequots\' defeat by 1638.' },
        { key: 'squanto', type: 'history', title: 'Squanto and Massasoit',
          text: 'In March 1621 Massasoit, leader of the Wampanoag, made a treaty of peace with Plymouth Colony, which he kept until his death in about 1661. Squanto (Tisquantum) stayed with the Pilgrims as interpreter and taught them to plant corn and to fish. William Bradford wrote that he "became a special instrument sent of God for their good, beyond their expectation" (*Of Plymouth Plantation*, modern English edition).' },
        { key: 'inv_hartleys', type: 'invented', title: 'Josiah and Elias Hartley',
          text: 'Josiah Hartley and his father are invented, and so are their words. The words they quote from the Mayflower Compact, Thomas Hooker and William Bradford are real; the Fundamental Orders are paraphrased.' }
      ],
      choices: [
        { text: 'Ask Josiah to write out for you how a covenant church is gathered, to show Master Hale.',
          to: 'c1_standard',
          effects: { flags: ['covenantNotes'], stats: { leadership: 1 },
            journal: [{ type: 'event', title: 'Josiah Hartley', text: 'You met Josiah Hartley, home from Connecticut to fight for Parliament, and he wrote out for you how a New England church is gathered by covenant.' }] } },
        { text: 'Ask Josiah and his father to pray with you for England, as they prayed at Wethersfield.',
          to: 'c1_standard',
          effects: { flags: ['prayedHartleys'],   // prayer is never scored
            journal: [{ type: 'event', title: 'Josiah Hartley', text: 'You met Josiah Hartley, home from Connecticut to fight for Parliament, and prayed with him and his father for England.' }] } }
      ]
    },

    /* ------------------------------------------------------------------ */
    c1_standard: {
      when: 'Cambridge, August 1642',
      characters: ['cromwell', 'hale', 'will', 'josiah', 'thorne'],
      text: [
        'All summer the church door of Great St Mary\'s is papered over with proclamations, one on top of another, until the oak is hidden. Parliament\'s Militia Ordinance calls the trained bands out in Parliament\'s name; the King\'s Commissions of Array, pasted over it, call the same men out in his. Every morning someone tears down the other side\'s paper, and every evening a new one goes up. Meanwhile some of the colleges are packing their silver plate to send to the King, to be melted down to pay his soldiers. Then Oliver Cromwell rides in with armed men from the countryside to secure the weapons in the castle and stop the plate on the roads.',
        'You see him in the market: a broad, plainly dressed man in his forties, red-faced from riding. He speaks to the volunteers briefly. "Some of you have never held a weapon in anger. I pray you never need to. But the roads must be watched tonight, and I would have them watched by honest men."',
        'Josiah Hartley is among the volunteers, his father\'s old fowling piece over his shoulder, as cheerful as if it were market day.',
        'Master Hale has come from Huntingdon with a party of men. Before they go out, he reads them a verse.'
      ],
      verse: 'luke3_14',
      textAfter: [
        '"You are not soldiers yet," he says, "but you may soon be, and you must begin as you mean to go on. No plunder. No cruelty. No lies. And mark this: if it comes to war, it must be called by lawful authority, for a just cause, to win a godly peace and not plunder or revenge, and only when every petition has failed. Then you fight, and you fight under discipline."',
        'There are two jobs tonight. Some men must watch the road where the plate may pass. Others are needed in the town, to watch the back gates of the colleges, where silver may be slipped out by night a little at a time.',
        'Gideon Thorne has come over from Huntingdon with Master Hale\'s party, and before you can open your mouth he has asked for the road, and for the command of it. "Unless the hero of the powder keg wants it," he says loudly, so that everyone can hear.'
      ],
      // A quick decision, made in front of the men.
      timed: { seconds: 8, onTimeout: 1, prompt: 'Everyone is waiting for your answer.' },
      effects: { learn: ['luke3_14'] },
      journal: [
        { key: 'justWar', type: 'history', title: 'Just war',
            text: 'Christian teachers from Augustine onward set out the conditions for a just war: it must be declared by a lawful authority, for a just cause, and with a right intention, and (as Augustine wrote) only out of necessity; and it must be fought without needless cruelty. From 1642 Puritan preachers used this teaching to argue that Parliament, as a lawful authority, might take up arms to defend true religion and the laws and liberties of England, and that its soldiers must keep strict discipline.' },
        { key: 'g_array', type: 'glossary', title: 'Militia Ordinance and Commissions of Array', text: 'Two rival orders of 1642 for the same county soldiers (the trained bands). Parliament\'s Militia Ordinance claimed command of them without the King\'s consent; the King\'s Commissions of Array called them to serve him. Each side said the other had no right.' },
        { key: 'g_plate', type: 'glossary', title: 'Plate', text: 'Valuable dishes, cups and candlesticks of silver or gold. Colleges and families could melt their plate down into coin, which is why both sides wanted it.' },
        { key: 'cambridge1642', type: 'history', title: 'Cambridge, August 1642',
          text: 'In March 1642 Parliament passed the Militia Ordinance, claiming control of the county trained bands without the King\'s assent; from June the King issued Commissions of Array to raise the same forces for himself. In August 1642 Oliver Cromwell, MP for Cambridge, secured the arms stored in Cambridge Castle and tried to stop the colleges sending their silver plate to the King. Some of the plate still reached the King. On 22 August 1642 Charles I raised his standard at Nottingham, the date usually given for the start of the First Civil War.' },
        { key: 'inv_cromwell1', type: 'invented', title: 'Oliver Cromwell at Cambridge',
          text: 'Cromwell\'s words to the volunteers in Cambridge ("Some of you have never held a weapon in anger…") are invented for this game.' }
      ],
      choices: [
        { text: 'Take the road yourself. Thorne can watch the gates.', to: 'c1_plate', effects: { flags: ['roadWatch', 'thorneGates'] } },
        { text: 'Let Thorne have the road. Watch the college gates in the town.', to: 'c1_courier', effects: { flags: ['townWatch', 'thorneRoad'] } }
      ]
    },

    /* ------------------------------------------------------------------ */
    c1_plate: {
      when: 'Near Cambridge, August 1642, night',
      characters: ['lacey'],
      text: [
        'Long after midnight you hear it: the creak of a cart and the clink of something heavy under sacking. Eight of you step into the road with lanterns.',
        'The cart is driven by two frightened servants. Beside it rides a young scholar, not much older than you, in a black gown with a rapier at his hip. When you call on him to halt, he gets down, draws, and stands alone in front of the cart.',
        '"This silver was given to my college by men long dead," he says, "and my college gives it to my King. You will take it over me." His voice shakes, but his blade does not.',
        'The others are farmhands and tradesmen with staves and one old musket that nobody has loaded, and they are looking at you. You have only the ash staff you carry on watch. Sergeant Pryor used to say that a good staff in steady hands is a match for any rapier, if you keep your distance and watch the man, not the blade.',
        'As you step forward, a verse Master Hale set you to copy out in one of his letters last winter comes into your head:'
      ],
      verse: 'micah6_8',
      effects: { learn: ['micah6_8'] },
      action: 'bout_lacey',
      choices: [
        { text: 'Send him back to his college on foot, with his purse untouched, and take the cart to the castle.',
          to: 'c1_home',
          requires: { flags: ['beatLacey'] },
          effects: { flags: ['fairSeizure'], stats: { mercy: 1, leadership: 1 },
            journal: [{ type: 'event', title: 'Master Lacey', text: 'You sent the scholar you disarmed, Master Lacey, back to his college unharmed and unrobbed, as Master Hale charged: no plunder.' }] } },
        { text: 'Let the men share out his purse, as pay for a cold night\'s work.',
          to: 'c1_home',
          requires: { flags: ['beatLacey'] },
          effects: { flags: ['plunderedLacey'], stats: { faith: -1, mercy: -1, leadership: -1 },
            journal: [{ type: 'event', title: 'Master Lacey', text: 'You let your men empty the purse of the scholar you disarmed, Master Lacey, though Master Hale had charged you: no plunder.' }] } },
        { text: 'Let him go, and follow the cart to the castle.',
          to: 'c1_home',
          requires: { flags: ['lostToLacey'], notFlags: ['laceyWound'] } },
        { text: 'Let the men lift you onto the cart, and ride with the silver to the castle.',
          to: 'c1_home',
          requires: { flags: ['laceyWound'] } }
      ]
    },

    /* ------------------------------------------------------------------ */
    c1_courier: {
      when: 'Cambridge, August 1642, night',
      characters: [],
      text: [
        'The town is no quiet place either. Near midnight a gate creaks at the back of one of the colleges, and a servant slips out into the lane with a saddlebag over his shoulder. It clinks as he walks. Somewhere beyond the town, a horseman will be waiting for him.',
        'He sees your lantern, and runs. As you go after him, words of the prophet Micah that Master Hale set you to copy out in one of his letters last winter come back to you: *to do justly, and to love mercy*.'
      ],
      action: 'chase_courier',
      choices: [
        { text: 'March him and the saddlebag to Mr Cromwell\'s men at the castle.',
          to: 'c1_home',
          requires: { flags: ['caughtCourier'] },
          effects: { flags: ['courierTaken'], stats: { leadership: 1 },
            journal: [{ type: 'event', title: 'The chase', text: 'You chased a college servant through the lanes of Cambridge and caught him at the river gate with four silver cups and a salt cellar bound for the King. You handed him and the silver to Mr Cromwell\'s men.' }] } },
        { text: 'Take the silver, and send the frightened boy home to his mother.',
          to: 'c1_home',
          requires: { flags: ['caughtCourier'] },
          effects: { flags: ['courierFreed'], stats: { mercy: 1 },
            journal: [{ type: 'event', title: 'The chase', text: 'You chased a college servant through the lanes of Cambridge and caught him at the river gate with silver bound for the King. You took the silver to the castle and let the frightened boy go home.' }] } },
        { text: 'Go back to the castle and report that he got away.',
          to: 'c1_home',
          requires: { flags: ['courierEscaped'] } }
      ]
    },

    /* ------------------------------------------------------------------ */
    c1_home: {
      when: 'Huntingdon, late August 1642',
      characters: ['mother'],
      text: [
        { if: { flags: ['fairSeizure'] }, text: 'The scholar, whose name you later learn is Lacey, went back to his college on foot, bruised, furious and unharmed, with his purse still at his belt. The silver went to the castle. Afterwards the men slapped your back and called you "Sergeant". You have no right to the title. You find you like it more than you should.' },
        { if: { flags: ['plunderedLacey'] }, text: 'The men shared out the scholar\'s purse by lantern-light and laughed about it all the way back. The silver went to the castle. Master Hale heard of it before morning, and said nothing to you at all, which was worse than anything he could have said.' },
        { if: { flags: ['lostToLacey'], notFlags: ['laceyWound'] }, text: 'While the scholar fought you, your men took the cart, and in the end he could only walk away with his rapier in his hand. The silver went to the castle. But for weeks the men told the story of the night as the time a college boy held you off in the road.' },
        { if: { flags: ['laceyWound'] }, text: 'The silver went to the castle, and the scholar walked away with his rapier in his hand. A surgeon at the castle stitched your arm by candlelight and told you that you were lucky: the scholar could have finished you and chose not to. Your arm is still stiff.' },
        { if: { flags: ['courierTaken'] }, text: 'At the castle Mr Cromwell\'s men weighed the cups, wrote down your name, and locked the servant in the guardroom until morning, when they sent him home with a warning.' },
        { if: { flags: ['courierFreed'] }, text: 'The boy ran off into the dark without a word of thanks. At the castle Mr Cromwell\'s men weighed the cups and wrote down your name.' },
        { if: { flags: ['courierEscaped'] }, text: 'Somewhere on the road north, a horseman rode hard through the night with a saddlebag of college silver for the King.' },
        { if: { flags: ['thorneGates'] }, text: 'Thorne\'s party in the town spent the night at the wrong gate and came back empty-handed. By noon half the town had heard, from Thorne\'s friends, that you sent him to the wrong gate on purpose to keep the glory for yourself. Thorne himself said nothing of the kind, and smiled at you across the market place.' },
        { if: { flags: ['thorneRoad'] }, text: 'On the road, Thorne\'s men stopped a cart of plate without a blow struck, and by morning Thorne had told the story a dozen times, each time with more swords in it.' },
        'You come home to Huntingdon with the news everyone already knows. The King has raised his standard at Nottingham. There will be war.',
        { if: { flags: ['laceyWound'] }, text: 'Mother dresses your wound every morning, without a word of reproach, though her hands shake.' },
        { if: { flags: ['newHeart'] }, text: 'Mother watches you across the supper table for a long while. At last she says quietly, "Something has happened to you at Cambridge, and it was not the Greek." You tell her about the White Horse. She does not say anything at all. She only takes your hand, and holds it, and her eyes are wet.' },
        { if: { flags: ['skippedHeritage'] }, text: 'Then she lifts the old hearthstone and shows you the hollow beneath it, where her grandmother hid an English Testament from Queen Mary\'s searchers: the story you once ran off to the drill instead of hearing. "You should carry it knowing what it cost," she says.' },
        'Then she takes the Geneva Bible from the table and puts it into your hands. "Your father would have wanted you to have it. Your grandfather bought it with a year of savings. Carry it well."',
        'She reads you one more verse before she lets it go.'
      ],
      verse: 'ps46_1',
      textAfter: [
        '"Hope and strength," she says. "Not safety. He does not promise that. He promises to be found."'
      ],
      effects: {
        give: ['familyBible'],
        learn: ['ps46_1'],
        journal: [{ type: 'event', title: 'The family Bible', text: 'Mother gave you the family Geneva Bible, your grandfather\'s, to carry to war.' }]
      },
      effectsIf: [
        { if: { flags: ['skippedHeritage'] },
          effects: { journal: [{ key: 'englishBible', type: 'history', title: 'The English Bible',
            text: 'John Wycliffe and his followers produced English Bibles in manuscript in the late 1300s, and his followers, the Lollards, taught ordinary people to read them. William Tyndale translated the New Testament from Greek; printing began at Cologne in 1525, and the first complete edition came from Worms in 1526. He was executed near Brussels in 1536. The Geneva Bible of 1560 was made by English Protestant exiles in Geneva. It was the first complete English Bible divided into numbered verses, so that a plain reader could find his place, and its study notes made it the household Bible of many Puritan families.' }] } }
      ],
      choices: [
        { text: 'Decide how you will serve.', to: 'c1_choose' }
      ]
    },

    /* ------------------------------------------------------------------ */
    c1_choose: {
      when: 'Huntingdon, September 1642',
      characters: ['will', 'mother', 'pryor'],
      text: [
        'All across the county, men are choosing. Oliver Cromwell, now Captain Cromwell, is raising a troop of horse and wants men who know what they are fighting for. In July Parliament named the Earl of Essex Lord General of its army, and he needs thousands of foot soldiers, pikemen and musketeers.',
        'Will Carter turns up at your door with a bundle over his shoulder. He has left his master and the press. "Wherever you go, I go," he says. "Somebody has to keep you out of trouble."',
        { if: { flags: ['rider'] }, text: 'Your winter at Ashcombe means you can sit a horse at the gallop and keep your place knee to knee. You cannot help seeing the irony: Edmund taught you.' },
        { if: { flags: ['pike'] }, text: 'Sergeant Pryor\'s pike drill is still in your shoulders. Any regiment of foot would be glad of a man who knows it.' },
        { if: { flags: ['musket'] }, text: 'Sergeant Pryor\'s musket drill is still in your hands. Any regiment of foot would be glad of a man who can call it.' },
        { if: { flags: ['sword'] }, text: 'Sergeant Pryor\'s swordplay would serve you on foot or on horseback.' },
        'Sergeant Pryor himself stops by your gate, on his way to join the trained bands. "Horse or foot, lad? The horse are the army\'s eyes and its hammer; they win the charge and lose the battle if they cannot be stopped from chasing. The foot are the anvil: slow, and the hardest thing on the field to break. Pick the one you will not run from. And remember the Swede: the King\'s gentlemen ride better than you ever will, but horse who keep their order and charge home together will break horse who ride well and fight alone."',
        { if: { flags: ['hema1_passed'] }, text: 'As he turns to go, he taps your wrist. "And you still lead with the hand. I saw it when we crossed staves. Keep it so, and you will be quicker than men twice your size."' }
      ],
      choices: [
        { text: 'Ride with Captain Cromwell\'s troop of horse.', to: 'c1_horse', effects: { flags: ['horse'] } },
        { text: 'March with the foot, in the Earl of Essex\'s army.', to: 'c1_foot', effects: { flags: ['foot'] } }
      ]
    },

    /* ------------------------------------------------------------------ */
    c1_horse: {
      when: 'Huntingdonshire, September 1642',
      characters: ['cromwell', 'will', 'thorne'],
      text: [
        'Captain Cromwell sees each new man himself. He asks you two questions: can you ride, and do you read your Bible? He listens to your answers more carefully than the questions seem to need. He does not ask who your father was, or what land your family holds.',
        'Then he nods. "Good. Neither one is enough without the other."',
        'They give you a buff coat of thick oiled leather, a back-and-breast plate, a lobster-tailed helmet, a sword and a pair of pistols. Will is given the same, and looks like a boy dressed in his father\'s clothes. You suspect you look no better.',
        { if: { flags: ['rider'] }, text: 'Because you can already ride in a line, the corporal sets you to help drill the clumsier recruits. Edmund would laugh to see it.' },
        { if: { notFlags: ['rider'] }, text: 'You fall off twice in the first week, to the delight of the whole troop. By the third week you have stopped falling off.' },
        'Early on, a big, loud recruit rides in on a borrowed cob and signs the troop\'s roll with a great hooked flourish: Gideon Thorne. He sees you, and his jaw sets. Whatever you can do, he means to be seen doing better.',
        'Your Bible rides in your saddlebag, wrapped in oilcloth.'
      ],
      effectsIf: [
        { if: { flags: ['rider'] }, effects: { stats: { leadership: 1 } } },
        { if: { notFlags: ['rider'] }, effects: { stats: { courage: 1 } } }
      ],
      effects: {
        journal: [{ type: 'event', title: 'Cromwell\'s troop', text: 'You and Will Carter enlisted in Captain Oliver Cromwell\'s troop of horse.' }]
      },
      journal: [
        { key: 'g_buffcoat', type: 'glossary', title: 'Buff coat, troop of horse', text: 'A buff coat is a thick coat of oiled leather that could turn a sword cut. A troop of horse was a cavalry unit of about sixty men under a captain.' },
        { key: 'cromwellTroop', type: 'history', title: 'Cromwell\'s troop of horse',
          text: 'In 1642 Oliver Cromwell raised a troop of horse in his home region, which served in the Earl of Essex\'s army. A trooper usually wore a buff coat and often a back-and-breast plate and a "lobster-tail" helmet, and carried a sword and pistols.' },
        { key: 'inv_cromwell2', type: 'invented', title: 'Oliver Cromwell enlisting recruits',
          text: 'Cromwell\'s two questions, his remark ("Neither one is enough without the other"), and this whole enlistment scene are invented for this game.' }
      ],
      choices: [
        { text: 'Before the troop rides out, there is one more farewell.', to: 'c1_farewell' }
      ]
    },

    /* ------------------------------------------------------------------ */
    c1_foot: {
      when: 'Huntingdon, September 1642',
      characters: ['will', 'tom', 'thorne'],
      text: [
        'You put your name down for a regiment of foot marching to join the Earl of Essex. The captain is a London merchant\'s son with a new sash and an old sergeant who does all the real work.',
        { if: { flags: ['pike'] }, text: 'They give you a pike, and the sergeant watches you handle it and grunts, which you later learn is high praise.' },
        { if: { flags: ['musket'] }, text: 'They give you a matchlock and a bandolier of powder charges. On the first day the sergeant hears you calling the motions under your breath and makes you call them for the whole file.' },
        { if: { flags: ['sword'] }, text: 'They give you a musket, which you have barely touched, and a sword, which you have. The sergeant sets you to learn the musket, and quickly.' },
        'Will enlists beside you, and is so bad with a musket that the sergeant makes him a pikeman out of mercy.',
        'The next man in the line is Gideon Thorne. He signs the roll with a great hooked flourish, sees you watching, and his jaw sets. Whatever you can do, he means to be seen doing better.',
        { if: { flags: ['taughtTom'] }, text: 'On the morning you march, Tom Barker comes running down the road with a bundle and his father\'s blessing. He is fourteen, too young for a pike, so the captain takes him on as a drummer boy. "You taught me to read the Book," Tom says. "I can carry a drum for it."' },
        'Your Bible rides in your knapsack, wrapped in oilcloth.'
      ],
      effectsIf: [
        { if: { flags: ['taughtTom'] }, effects: { flags: ['tomEnlisted'], stats: { trust: 1 } } }
      ],
      effects: {
        journal: [{ type: 'event', title: 'A regiment of foot', text: 'You and Will Carter enlisted in a regiment of foot in the Earl of Essex\'s army.' }]
      },
      journal: [
        { key: 'footRegiment', type: 'history', title: 'Regiments of foot',
          text: 'A regiment of foot combined pikemen, who protected the formation, especially against cavalry, with musketeers, who provided its firepower. Drummers passed orders in battle. In 1642 the Earl of Essex commanded Parliament\'s main field army.' }
      ],
      choices: [
        { text: 'Before the regiment marches, there is one more farewell.', to: 'c1_farewell' }
      ]
    },

    /* ------------------------------------------------------------------ */
    c1_farewell: {
      when: 'The Huntingdon road, September 1642',
      characters: ['edmund'],
      text: [
        'On the last morning, a party of horsemen comes down the road from Ashcombe: Sir Robert\'s servants, and Edmund at their head on his grey mare, riding to join the King.',
        'He sees you, and reins in.',
        { if: { min: { friendship: 4 } }, text: 'For a moment neither of you speaks. Then he pulls the signet ring from his finger, with the Ashcombe crest cut in the stone. "We have not changed each other\'s minds, and I think we never shall," he says. "But if you are ever among the King\'s men and need a friend, show them this, and ask for me."' },
        { if: { min: { friendship: 2 }, max: { friendship: 3 } }, text: '"Well, cousin," he says. "It seems we shall both find out who was right." He tries to smile. He nearly manages it.' },
        { if: { max: { friendship: 1 } }, text: 'He looks at you a long while, and whatever he means to say, he does not say it. "God keep you," he says at last, stiffly, as if to a stranger.' }
      ],
      choices: [
        { text: 'Take his ring, and give him your hand.',
          to: 'c1_end',
          requires: { min: { friendship: 4 }, hidden: true },
          effects: { give: ['edmundToken'], flags: ['edmundToken'],
            journal: [{ type: 'event', title: 'Edmund\'s ring', text: 'Edmund gave you his signet ring as he rode to join the King. "If you are ever among the King\'s men and need a friend, show them this."' }] } },
        { text: 'Wish him God\'s protection, and watch him ride away.',
          to: 'c1_end',
          effects: { journal: [{ type: 'event', title: 'Farewell', text: 'Edmund rode away to join the King.' }] } }
      ]
    },

    /* ------------------------------------------------------------------ */
    c1_end: {
      when: 'Autumn 1642',
      chapterEnd: true,
      characters: [],
      // Wounds from this chapter have healed by the next one.
      effects: { unflag: ['wounded'] },
      title: 'End of Chapter 1: The Lamp',
      text: [
        { if: { flags: ['horse'] }, text: 'By October, Captain Cromwell\'s troop is riding west to join the Earl of Essex, who is hunting the King\'s army across the Midlands.' },
        { if: { flags: ['foot'] }, text: 'By October, your regiment is marching west to join the Earl of Essex, who is hunting the King\'s army across the Midlands.' },
        'You carry your grandfather\'s Bible, the verses you have learned, and the faces of the people you have left behind. You do not know what lies ahead. The lantern shows only the next step.',
        'Somewhere across the sea, in Massachusetts and Connecticut, men are building on the same Lord and the same Book.',
        { if: { flags: ['horse'] }, text: 'Somewhere on the road west, you find a note tucked deep in your saddlebag, unsigned, in a hand you cannot place. Someone must have put it there before you rode out: *Your cousin has gone to the King\'s horse. There are those on your own side who will make use of it.* Yet something in the hook of its letters nags at you, and you cannot say why.' },
        { if: { flags: ['foot'] }, text: 'Somewhere on the road west, you find a note tucked deep in your knapsack, unsigned, in a hand you cannot place. Someone must have put it there before you marched: *Your cousin has gone to the King\'s horse. There are those on your own side who will make use of it.* Yet something in the hook of its letters nags at you, and you cannot say why.' },
        '*Next: Chapter 2, First Blood. Edgehill, 23 October 1642.*'
      ]
    }
  }
});
