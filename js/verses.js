/* Verse library.
   Every quotation below was checked word for word against the 1599 Geneva Bible
   (modern-spelling edition, as published on Bible Gateway, version "GNV").
   Words in _underscores_ are printed in italics in that edition: words the
   translators supplied to make the English read clearly.
   Never edit a verse's text without re-checking it against the source.
   'plain' is a simple explanation for younger readers, not a translation; the game labels it so. */
(function (root) {
  'use strict';
  const GENEVA = '1599 Geneva Bible';

  root.VERSES = {
    mark7_8: {
      ref: 'Mark 7:7-8',
      edition: GENEVA,
      text: 'But they worship me in vain, teaching _for_ doctrines the commandments of men. For ye lay the Commandments of God apart, and observe the tradition of men, _as_ the washing of pots and of cups, and many other such like things ye do.',
      setting: 'The Pharisees complain that Jesus\'s disciples eat without the ritual hand-washing their elders taught. Jesus answers from Isaiah that worship built on men\'s rules is empty.',
      why: 'This was the Puritans\' charge against the ceremonies the bishops required: the surplice, the sign of the cross in baptism, kneeling at the rail. They were traditions of men, set in the place of God\'s commandments.',
      plain: 'Worship is useless when people teach their own man-made rules as if they were God\'s commands. They push God\'s commandments aside and hold on to human traditions instead.'
    },
    ps119_105: {
      ref: 'Psalm 119:105',
      edition: GENEVA,
      text: 'Thy word _is_ a lantern unto my feet, and a light unto my paths.',
      setting: 'Psalm 119 is the longest psalm, a song of love for God\'s law: nearly every one of its 176 verses speaks of His word.',
      why: 'For a family that owned a Bible in English, this verse said the whole matter: the Word was not for priests only, but a light for every ordinary person\'s road.',
      plain: 'God\'s Word is like a flashlight on a dark path. It helps you see where to step next and which way to go.'
    },
    josh1_8: {
      ref: 'Joshua 1:8',
      edition: GENEVA,
      text: 'Let not this book of the Law depart out of thy mouth, but meditate therein day and night, that thou mayest observe and do according to all that is written therein: for then shalt thou make thy way prosperous, and then shalt thou have good success.',
      setting: 'God speaks to Joshua after the death of Moses, as Joshua is about to lead Israel into the promised land.',
      why: 'A commander told to keep the Book in his mouth: Puritans read it as a charge to soldiers and ploughmen alike, and as a reason to teach everyone to read, as Wycliffe\'s Lollard preachers had done long before.',
      plain: 'Keep talking about God\'s Word and thinking about it all the time, day and night, so that you will actually do what it says. That is the way to do well in life.'
    },
    neh8_8: {
      ref: 'Nehemiah 8:8',
      edition: GENEVA,
      text: 'And they read in the book of the Law of God distinctly, and gave the sense, and caused them to understand the reading.',
      setting: 'After the exiles return to Jerusalem, Ezra the scribe reads the Law aloud to all the people gathered in the square, and the Levites explain it.',
      why: 'Puritan preachers pointed to this verse: Scripture must be read aloud plainly and explained, so that common people understand it, not only hear it.',
      plain: 'They read God\'s Law out loud clearly and explained what it meant, so that everyone listening could understand it.'
    },
    tim3_16: {
      ref: '2 Timothy 3:16-17',
      edition: GENEVA,
      text: 'For the whole Scripture _is_ given by inspiration of God, and _is_ profitable to teach, to convince, to correct, _and_ to instruct in righteousness, That the man of God may be absolute, being made perfect unto all good works.',
      setting: 'Paul writes to the young pastor Timothy near the end of his life, urging him to hold to the Scriptures he had known since childhood.',
      why: 'The core of the Protestant cause, "Scripture alone" (sola scriptura): Scripture itself, not custom or tradition, is the rule by which the church should be taught and reformed.',
      plain: 'All of the Bible comes from God. It is useful for teaching us what is true, showing us when we are wrong, setting us straight, and training us to live right, so that God\'s people are ready for every good thing they need to do.'
    },
    tim1_15: {
      ref: '1 Timothy 1:15',
      edition: GENEVA,
      text: 'This _is_ a true saying, and by all means worthy to be received, that Christ Jesus came into the world to save sinners, of whom I am chief.',
      setting: 'Paul, who once hunted down Christians, writes to the young pastor Timothy about the mercy God showed him.',
      why: 'The verse that converted Thomas Bilney at Cambridge around 1516, and so helped begin the English Reformation: a man is saved by Christ, not by his own fasts and pilgrimages.',
      plain: 'This is true, and everyone should believe it: Jesus came into the world to save sinners, and I am the worst of them.'
    },
    john8_36: {
      ref: 'John 8:36',
      edition: GENEVA,
      text: 'If that Son therefore shall make you free, ye shall be free indeed.',
      setting: 'Jesus tells people who boast that they were never anyone\'s slaves that whoever sins is a slave to sin, and only the Son can set him free.',
      why: 'The root of the whole Chain of Liberty: freedom begins inside, when Christ frees a person from sin. Only then can he be trusted with freedom in the home, the church and the nation.',
      plain: 'If Jesus, God\'s Son, sets you free, you are truly free.'
    },
    ps118_8: {
      ref: 'Psalm 118:8-9',
      edition: GENEVA,
      text: 'It is better to trust in the Lord, than to have confidence in man. It is better to trust in the Lord, than to have confidence in princes.',
      setting: 'A psalm of thanksgiving, sung after the Lord had rescued His people when enemies surrounded them on every side.',
      why: 'Puritan soldiers fought hard and drilled well, but their preachers warned them never to trust in their own strength, or in Parliament, or in any general: the victory belongs to the Lord.',
      plain: 'Trusting God is better than relying on people, even powerful people like kings and leaders.'
    },
    acts5_29: {
      ref: 'Acts 5:29',
      edition: GENEVA,
      text: 'Then Peter and the Apostles answered, and said, We ought rather to obey God than men.',
      setting: 'The council in Jerusalem had ordered the apostles to stop preaching in the name of Jesus. This was their answer.',
      why: 'A warrant to refuse ungodly commands, and to suffer for it if need be. Reformed writers argued that armed resistance needed more: the lead of lawful lesser magistrates. Parliament\'s men claimed to be such magistrates; Royalists answered that Parliament had no such power against its King.',
      plain: 'Peter and the apostles told the leaders who ordered them to stop preaching: we have to obey God, even if that means disobeying people.'
    },
    rom13_1: {
      ref: 'Romans 13:1',
      edition: GENEVA,
      text: 'Let every soul be subject unto the higher powers: for there is no power but of God: and the powers that be, are ordained of God.',
      setting: 'Paul writes to the Christians in Rome, under the emperors, about how believers should live under rulers.',
      why: 'The Royalists\' strongest text: the King\'s power comes from God, so rebellion is sin. Parliament\'s men answered that Parliament was also one of "the higher powers".',
      plain: 'Everyone should obey the people in charge of the government, because all authority comes from God, and God is the one who put those rulers in their place.'
    },
    luke3_14: {
      ref: 'Luke 3:14',
      edition: GENEVA,
      text: 'The soldiers likewise demanded of him, saying, And what shall we do? And he said unto them, Do violence to no man, neither accuse any falsely, and be content with your wages.',
      setting: 'John the Baptist is preaching repentance at the Jordan. Tax collectors and soldiers come asking what repentance means for them.',
      why: 'John did not tell the soldiers to leave the army; he told them not to plunder, bully or lie. Godly officers used it as a rule for their men.',
      plain: 'Some soldiers asked John the Baptist what they should do. He told them: don\'t hurt people or bully them, don\'t accuse anyone of something they didn\'t do, and be happy with the pay you get.'
    },
    micah6_8: {
      ref: 'Micah 6:8',
      edition: GENEVA,
      text: 'He hath showed thee, O man, what is good, and what the Lord requireth of thee: surely to do justly, and to love mercy, and to humble thyself, to walk with thy God.',
      setting: 'The prophet Micah answers people who ask what offerings will please God: not sacrifices, but justice, mercy and humility.',
      why: 'A verse for the moment when you hold power over a defeated enemy: being right is not enough; you must also be just and merciful.',
      plain: 'God has already told you what is good and what He wants from you: treat people fairly, love showing kindness, and live humbly with God.'
    },
    ps46_1: {
      ref: 'Psalm 46:1',
      edition: GENEVA,
      text: 'God _is_ our hope and strength, _and_ help in troubles, ready to be found.',
      setting: 'A psalm of trust when the earth shakes and nations rage. Martin Luther\'s hymn "A Mighty Fortress" was based on it.',
      why: 'Sung and prayed by men going to war on both sides. It promises God\'s presence in trouble, not escape from it.',
      plain: 'God is our hope and our strength. He is there to help us when we are in trouble, and He is easy to find.'
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
