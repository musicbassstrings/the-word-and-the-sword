/* Chapter 1 in plain modern American English, for younger readers.
   Each scene lists one entry per paragraph, in the same order as the scene's
   text and textAfter arrays in story/chapter1.js (conditional paragraphs included).
   null means the paragraph is simple enough already and gets no Explain button.
   Each explanation also says who people are (real or invented), where places are,
   and what historical references mean, the first time they come up in a scene,
   so that any one explanation makes sense on its own.
   The test script checks that the counts match, so update both files together. */
window.PLAIN = window.PLAIN || {};
Object.assign(window.PLAIN, {

  // The chapter introduction (chapter1.js, intro.text).
  intro_1: {
    text: [
      'The year is 1640. England and Scotland are two different countries, but they have the same king, Charles I (a real person, king from 1625 to 1649). He is a serious man who is faithful to his wife and very stubborn. He strongly supports the bishops, and his wife, Queen Henrietta Maria, is a French Roman Catholic, which worries Protestants. He believes in the "divine right of kings": the idea that God gives a king his power, so people should obey him and not argue.',
      'About a hundred years earlier, under King Henry VIII, the Church of England broke away from the Pope (the head of the Roman Catholic Church), and English Bibles were printed so ordinary people could read them. Since then England had been a Protestant country. The king was in charge of the church, and bishops (senior church leaders) ran it for him.',
      'Becoming Protestant cost many lives. Queen Mary (a Catholic queen, 1553 to 1558) had about 300 Protestants burned to death. John Foxe (a real person) wrote their stories in a famous book called the Book of Martyrs (a martyr is someone killed for their faith). Foxe says that Hugh Latimer, an old preacher, encouraged his friend Nicholas Ridley as they were burned together in Oxford in 1555: be brave, because by God\'s grace their deaths would light a candle in England that would never go out. Even under the Protestant Queen Elizabeth (1558 to 1603), people who wanted the church changed to match the Bible were punished. John Penry (a real person), a preacher from Wales, was hanged in 1593. Before he died he wrote that he had to be true to Jesus Christ even if it cost him the favor of everyone on earth.',
      'These people were called "Puritans," a name that started as an insult. Their preachers told everyone that first they must be "born again" (given a new heart by God, as Jesus said in John 3) and trust Christ alone to save them, because only people with changed hearts can change a church or a country. They also believed the Reformation (the break from the Pope\'s church) was only half finished. Jesus, not the king or the bishops, is the true head of the church, so the Bible alone should decide how God is worshipped and how the church is run, and anything people had added should be removed. They wanted good preaching and wanted every ordinary person to be able to read the Bible. Many of them read the Geneva Bible at home, an English Bible with explanation notes printed in the margins.',
      'They suffered for this. A small church in the village of Scrooby, in northern England, made a solemn promise (a "covenant") to obey everything God showed them in His Word, no matter what it cost. One of them, William Bradford (a real person), later wrote that they were hunted and persecuted from every side. They escaped to Holland. Some of them later sailed to America on the Mayflower, and Bradford became governor of Plymouth Colony. Thomas Hooker (a real person), a preacher who had studied at Emmanuel College in Cambridge, was banned from preaching by Bishop Laud. He escaped to Holland in 1631 and went on to New England in 1633. These people did not think of themselves as rebels, but as Christ\'s servants who had to obey God first. And it did not end with this story: about 20 years later, John Bunyan (a real person, eleven years old in 1640, who later wrote The Pilgrim\'s Progress) spent twelve years in prison rather than stop preaching.',
      'William Laud (a real person) was the Archbishop of Canterbury, the most powerful bishop in England, from 1633. He moved the church in the opposite direction: fancier services, the communion table fenced off with a rail like a Catholic altar, white robes called surplices, bowing, and church courts to punish ministers who would not go along. Laud believed he was making worship beautiful and holy. The Puritans said these things were made up by men and found nowhere in the Bible, and that Jesus never gave bishops the right to rule over the churches. In 1637 three men who wrote against the bishops were fined, jailed, and had parts of their ears cut off as punishment.',
      'For eleven years (1629 to 1640) the king ruled without a Parliament, England\'s law-making body. In 1637 he ordered Scotland to use a new prayer book (a book of set prayers for church services). The Scots refused, and thousands signed the "National Covenant," a promise to protect their own church. In 1639 the king led an army toward Scotland, but the war ended without a real battle and solved nothing. Now he needed money for another war, and only Parliament could lawfully approve new taxes.',
      'Huntingdon is a real market town in eastern England, on a river called the Great Ouse (say "ooze"), about 60 miles north of London. Cambridge, famous for its university, is about 15 miles away. Many people in this area were Puritans, and they talked about religion and politics all the time.',
      'Nobody knew it yet, but about two years later (in August 1642) a civil war began: a war between people of the same country. The king\'s supporters were nicknamed "Cavaliers" (from a word meaning horsemen). Parliament\'s supporters were nicknamed "Roundheads," because some young London apprentices (teenagers learning a trade) who protested against the bishops wore their hair cut very short. There were brave men on both sides. But for the Puritans the war was about one big question: would England\'s church and country be run by what God\'s Word says, or by rules and customs people had made up?',
      'This game tells the story of a boy who will grow up to fight for Parliament. Real battles turn out the way they did in history, and your journal tells you which people and events are real and which are made up. But you get to choose what he believes, who he trusts, and how he follows the Bible.'
    ]
  },

  c1_morning: {
    text: [
      'It is early morning in Huntingdon, a small market town in eastern England, about 60 miles north of London. Your mother is already reading the Bible at the table before the fire is even going. She does this every day.',
      'You are fifteen. Breakfast is a coarse bread made of wheat and rye, "small beer" (a weak beer that people drank instead of water, which was often unsafe), and pottage, a thick vegetable stew, when there is enough food. Market Hill is the town square. "Pattens" are wooden platform shoes worn over regular shoes to keep your feet out of the mud.',
      'Your family\'s Bible is a Geneva Bible, a popular English translation, printed in 1599. It is old and worn, with notes printed in the margins to explain the text. Your grandfather bought it, your father read it every night until he died of a fever, and your mother taught you to read with it.',
      'This morning she reads from Psalm 119 (the longest chapter in the Bible, all about loving God\'s Word), slowly and carefully.'
    ],
    textAfter: [
      'Mother explains: God\'s Word is like a lantern, not the sun. It doesn\'t show you your whole future, just the next step. People want to know everything ahead, but God shows us one step at a time.',
      'She says the first thing God\'s Word shows a person is the truth about his own heart (that he is a sinner), and then it shows him Jesus, the Savior. Your father used to say that until Christ sets you free on the inside, all your arguing about religion is just talk. Hard times may come, and you will have to decide what guides your life. A person who lives by God\'s Word doesn\'t need as many people bossing him around.'
    ]
  },

  c1_heritage: {
    text: [
      'You ask why people died to get the Bible in English. Mother pulls her stool closer to tell you.',
      'You repeat the verse until you know it by heart. Mother is pleased, and says now you should hear what it cost to have the Bible in English.',
      'In the 1380s, the followers of an Oxford scholar named John Wycliffe (a real person) carried hand-copied English Bibles from village to village (there were no printing presses yet), and they were hunted for it. Later came William Tyndale (a real person). When a learned man told him it would be better to have no law of God than to be without the Pope\'s law, Tyndale answered (in the old spelling of John Foxe\'s *Book of Martyrs*, first printed in 1563) that if God let him live a few more years, he would make sure a boy who drives a plow knew more of the Bible than that learned man did. ("Then" in the old spelling means "than".) And he did it: he had his English New Testament printed in Worms, a city in Germany, in 1526. Copies were smuggled into England hidden in shipments of goods, and the bishops (senior church leaders) burned the ones they found. Tyndale was executed near Brussels, in what is now Belgium, in 1536.',
      'Mother kneels by the fireplace and lifts the big flat stone in front of it (the hearthstone). Underneath is a secret hollow just big enough for a book. Her grandmother hid her English New Testament there during the reign of Queen Mary I (1553-1558), a Catholic queen who had about 300 Protestants burned to death, and read it secretly with the shutters closed. Mother puts the stone back and tells you to remember the hiding place.',
      'Some Protestants escaped Queen Mary by fleeing to Geneva, a city in Switzerland. There, in 1560, they finished the Geneva Bible, the same kind your family owns. It was the first English Bible with numbered verses, so ordinary people could find their place, and it had notes to help them understand it. Mother says those exiles learned that kings and bishops have to obey God\'s law just like everybody else.',
      'She tells you that every word of the Bible in English cost someone something, and some people gave their lives for it.'
    ]
  },

  c1_drill: {
    text: [
      'You skipped Mother\'s story and ran to the drill field (the place where soldiers practice). You get there out of breath, just as practice starts. Back home, the Bible sits closed on the table.',
      'You keep thinking about what Mother said: some notes in the Geneva Bible say you don\'t have to obey a king who orders you to do something God forbids. Kings don\'t like that idea.',
      'On the town green (a grassy public field), Sergeant Pryor (an invented character, a veteran soldier) trains the young men to fight with three weapons. The pike is a wooden spear sixteen feet long, used by soldiers standing close together in a block. The matchlock musket is an early gun, fired by touching a slow-burning cord called a "match" to gunpowder. The sword has a basket-shaped metal guard to protect the hand. When he was young, Pryor fought for the Dutch (the people of the Netherlands) in their war for freedom from Spain. He thinks England has forgotten how to fight and may need to learn again soon.',
      'Gideon Thorne (an invented character), the son of a tanner (a leather maker), is a loud boy two years older than you. He lights a match-cord to show off to the girls watching from the wall around the churchyard. He swings the burning cord right over an open barrel of gunpowder.',
      'Sergeant Pryor is facing the other way, far across the field. Nobody else has noticed. You have only a second or two to do something.'
    ]
  },

  c1_keg_blast: {
    text: [
      'You freeze for a moment, then yell for Sergeant Pryor. He turns and runs, but he is too far away. Your yell startles Thorne, his hand jerks, and one spark falls into the open barrel of gunpowder.',
      'The gunpowder explodes. Everything goes bright white and then quiet. You are killed instantly, without feeling anything.',
      'This is the end of your story. Pryor was too far away to help in time. Only you were close enough to stop the spark yourself. Go back and choose again.'
    ]
  },

  c1_keg: {
    text: [
      'You move fast enough. You grab the cord behind the burning end, yank it out of his hand, and stamp the burning tip out in the wet grass.',
      'You grab for the cord, but Thorne pulls away and the burning cord falls on the edge of the barrel. You brush it off with your bare hand. It works, but the sparks burn your knuckles.',
      'You grab the barrel\'s wooden lid and slam it on, so the sparks can\'t reach the gunpowder. Thorne looks foolish, and the watching girls laugh at him.',
      'Everyone goes quiet. Sergeant Pryor makes Thorne thank you, because you just saved both their lives: an exploding powder barrel would have killed people. "Bread and coffin" means soldiers can\'t fight without gunpowder, but it can also kill them. Thorne turns red. Being scolded like a child in front of everyone, including the girls watching, is more embarrassing to him than almost being blown up. He mumbles thank you without looking at you, but you can tell he is angry, not grateful.',
      'Thorne used to be the strongest boy at drill and the sergeant\'s favorite. As soon as Pryor turns away, Thorne leans close, smiling, and quietly warns you that he never forgets a "debt" and will get even when nobody is looking. Then he goes back to laughing with his friends and tells the girls you just got lucky, and that he will prove he is the better soldier. Anyone watching would think he was being friendly. He is proud, he holds grudges, and he is sneaky about it.',
      'Once things calm down, Pryor shows everyone a little book called *The Swedish Discipline* (a real book, printed in London in 1632, when you were about seven). It is about Gustavus Adolphus (a real person), the King of Sweden, who led the Protestant side in a huge European war until he was killed in battle in 1632. His army was famous for hard practice, horsemen who charged right into the enemy with swords instead of stopping to shoot, strict rules against stealing and swearing, and prayers every morning and evening. Looking at Thorne, Pryor says soldiers who pray and train together don\'t run away, and they don\'t play with fire.',
      'Pryor tells everyone to pick one weapon and practice it until their body knows it by heart. When you\'re scared, your mind stops working well, but well-trained hands still know what to do.',
      'First, though, he gives everyone a wooden staff (a long stick). He says to learn timing and distance with a stick before using a real blade, because those skills work with any weapon.',
      'Before the staff practice begins, Pryor bandages your burned hand himself. He says you were brave but too slow, because you made up your mind before your hand moved. He promises to train that out of you (that is what the staff lesson is about). The burn hurts for a week.'
    ]
  },

  c1_edmund: {
    text: [
      'Several weeks later, in the summer, you come home one evening with sore shoulders from pike practice…',
      'Several weeks later, in the summer, you come home one evening smelling like gun smoke, with your ears ringing…',
      'Several weeks later, in the summer, you come home one evening with a bruised wrist, still feeling the last sword position Sergeant Pryor taught you…',
      '…and your cousin Edmund (an invented character) is waiting. He has ridden over from his family\'s country house, Ashcombe Hall (also invented), past the nearby village of Brampton, bringing apples and wearing a new hat he is very proud of.',
      'You and Edmund grew up together. He laughs easily, forgives easily, rides better than anyone around, and loves the Church of England, the official national church, especially the Book of Common Prayer: the book of written prayers and services used in every English church.',
      'Edmund teases you: Puritans (Protestants like your family, who want to "purify" the church and make it simpler and more Bible-centered) pray long prayers as if God can\'t hear. His church uses prayers the whole country has prayed together for almost a hundred years, and he feels connected to his mother and the King when he says them.'
    ]
  },

  c1_debate1: {
    text: [
      'Edmund asks where the Bible forbids a surplice (the white robe ministers had to wear). You ask where the Bible commands one. You read him Deuteronomy 12:32 from your family\'s Geneva Bible, where God tells Israel not to add anything to His commands or take anything away. Then you list the things the bishops require that Master Hale (an invented character, the town\'s preacher) taught you to look for in the Bible and not find there: the surplice, making the sign of the cross when a baby is baptized, kneeling at the rail for communion, and bishops ruling like lords with church courts that fine and silence faithful ministers. Edmund gets angry, but you stand firm.',
      'Edmund points out that Thomas Cranmer (a real person), the Archbishop who wrote most of the Prayer Book, loved the Bible and was burned for his faith in 1556, like Tyndale. You agree Cranmer was brave. But you say no book written by people should be forced on every church by law as if it were equal to the Bible. Edmund has no answer.',
      'You avoid the argument and talk about his hat instead, and you have a pleasant afternoon.',
      'As he leaves, Edmund invites you to come ride horses with him at Ashcombe Hall this winter. He jokes that you ride like a sack of wool (floppy and clumsy).',
      'That evening Mother tells you peace is good, but not peace you get by keeping quiet about God\'s truth. The martyrs (people killed for their faith) could have had that kind of easy peace any time, just by staying silent.',
      'That night you look up a passage Master Hale (an invented character, the town\'s preacher) once showed you. Jesus is answering the Pharisees (strict Jewish religious leaders) who complained that his disciples didn\'t do the special hand-washing their tradition required.',
      'That night you look up a passage Master Hale once showed you. Jesus is answering the Pharisees (strict Jewish religious leaders) who complained that his disciples didn\'t do the special hand-washing their tradition required.'
    ],
    textAfter: [
      'You think of the surplice, the sign of the cross, the communion rail and the bishops\' courts: all "traditions of men," rules people made up and then treated as if God had commanded them. You read the verses until you know them by heart. Beside them, in your late father\'s handwriting, is a note pointing to Galatians 5:1, where Paul tells Christians to stand firm in the freedom Christ won for them and not to be loaded down again with rules.'
    ]
  },

  c1_hale: {
    text: [
      'On Sunday afternoon you go to hear Master Hale (an invented character), a "lecturer": a preacher the town pays to give extra sermons. ("Master" was a polite title, like "Mister".) He is tall and plain, with ink stains on his sleeves. He preaches without notes because he knows the Bible by heart, much of it even in Hebrew, the language the Old Testament was written in.',
      'He preaches from the book of Nehemiah. Around 450 BC the Jewish people came home to Jerusalem after being exiles in Babylon and Persia, and found the city in ruins. Ezra, a priest and teacher of God\'s law, read the Law aloud to the whole crowd for hours.'
    ],
    textAfter: [
      'Master Hale points out that Ezra\'s helpers explained the Law so people understood it. A Bible people can\'t understand is like hiding a candle under a basket (an image from Jesus\'s teaching). Everyone should be able to read and understand God\'s Word, the way the Lollards, followers of John Wycliffe, secretly taught ordinary working people, such as weavers and plowmen, to read, starting more than 200 years earlier. Then Hale points to what happened next in Nehemiah: the people cried when they heard the Law, then rejoiced, and then signed a covenant (a solemn promise) to obey God. God\'s Word changes the heart first, and then changed hearts change the city.',
      'Suddenly an "apparitor" (an officer who delivered orders from the church courts) marches into the church and reads out, in front of everyone, that Hale must appear before the archdeacon\'s court (a church court run for the bishop). His offence: before his sermon he did not first read the Prayer Book service wearing a surplice and hood, as a royal order of 1629 required of every lecturer. Hale says they can silence him but not the Bible. He points out that they insist on a robe before a man may preach God\'s Word, while the King\'s Book of Sports (a real royal order) allows people to spend Sunday afternoon dancing and playing games, which Puritans believed broke God\'s command to keep the Sabbath holy. He says the ceremonies are human traditions, not from God\'s Word, and that Jesus gave His church pastors, teachers and elders, not lords.',
      'He asks you to teach a boy named Tom Barker (an invented character), a ploughman\'s son (a farm worker who plows fields), to read. Tom is twelve and can\'t read at all, and his father thinks reading is only for rich people. It would take two evenings a week all winter.',
      'But your cousin Edmund is waiting at the churchyard gate to ask you to come riding at his family\'s house, also two evenings a week all winter.',
      null
    ]
  },

  c1_teach: {
    text: [
      'The Barker family lives in a cold, smoky one-room cottage. You teach Tom by "rushlight", the dim light of a burning reed dipped in fat (candles cost too much for poor families), using a small slate chalkboard and a borrowed "primer", a beginner\'s reading book. His father pretends not to listen while he fixes horse harness.',
      'Master Hale, the preacher, suggests a Bible verse for Tom to practice. It was first said to Joshua, Moses\'s assistant, who became the commander of Israel\'s army. Hale says it works just as well for a twelve-year-old learning to read.'
    ],
    textAfter: [
      'Tom learns slowly at first, then suddenly gets it. By Candlemas, a church holiday on February 2, he can read the whole verse by himself. When he reads the last words, "good success," he looks as proud as if he\'d been given his own farm. In the corner, Tom\'s father puts down the harness he is mending. He used to say reading was only for rich people ("gentlefolk"); now he mutters that it seems to be for farm boys too. He goes back to work, but he stops pretending he isn\'t listening.',
      'In February the snow melts fast and the river Ouse floods the low fields. One night Tom pounds on your door: his father went out to save their sheep and is now stuck on a small patch of high ground in the dark, with the water rising around him.'
    ]
  },

  c1_flood: {
    text: [
      'The freezing water is deeper than it looks, but you poke the ground ahead with a stick, step by step, and find Mr Barker holding onto a willow tree with two sheep. You lead him back the way you came, and Tom pulls you both out.',
      'Halfway there, the ground drops away and the current knocks you off your feet. It is Mr Barker who grabs you, while Tom shouts from the bank, and you struggle out together, nearly drowned.',
      'You bang on doors until a dozen neighbors come out with lanterns. Together you drag the ferryman\'s boat down the flooded lane and row out to Mr Barker, with Tom holding the light. He climbs in with a sheep under each arm.',
      'You yell to him across the water, and he yells back that he will hang on. It is a terrible, long night. At dawn the ferryman rows out and rescues him, frozen but alive. He stares at you for a long time without speaking (you waited instead of helping).',
      'Soon loaves of bread start appearing on your doorstep: Mr Barker\'s way of saying thank you. Then Tom tells you something amazing. Every night since the flood, his father has Tom read a chapter of the Bible out loud, and then his father prays, in his own simple words, for the first time in his life.',
      'You suspect the bread comes from Tom more than from his father, who is still cool toward you because you waited instead of going to help. But the Bible reading by the fire was the father\'s own idea.',
      'Master Hale explains what this means: God\'s Word went first into one boy\'s heart, and now it has spread to his whole family. That is how God changes a town, and eventually a whole country: one heart at a time, then one home at a time. People who can read God\'s law can govern themselves by it, and a town full of such people barely needs anyone to govern them.'
    ]
  },

  c1_spring: {
    text: [
      'Your chest hurts from the flood all through March, but by April you are well again.',
      'By spring, news from London has changed things for Master Hale. The church court has dropped its case against Master Hale. Parliament first met in November 1640. In December about 15,000 Londoners signed the "Root and Branch" petition (a real petition), asking Parliament to get rid of bishops completely, like pulling up a plant by its roots. That same month Parliament impeached (formally accused) William Laud (a real person), the Archbishop of Canterbury, who led the bishops\' crackdown on Puritans, and in March 1641 it locked him up in the Tower of London. Now the church officials are careful not to make trouble.',
      'On market day you walk past Gideon Thorne (an invented character), the tanner\'s son you shamed at the powder keg, outside his father\'s tannery (a workshop that turns animal skins into leather). He is bragging to a group of boys that he saved everyone from the powder keg, which is the opposite of what happened. When he sees you, he smiles and tips his cap politely, but after you pass, the boys laugh at something he says about you. He is friendly to your face and mocks you behind your back.',
      'One evening in April 1641, Sergeant Pryor leans on your gate with two wooden staffs. Everyone is talking about the Earl of Strafford (a real person), the King\'s most powerful advisor, who is on trial for his life before Parliament in London.',
      'Pryor thinks Parliament will execute Strafford, or the King will lose control of London. Either way, England will need soldiers soon. He tosses you a staff: it has been a year since the powder keg, and he wants to see if your training has worked. Time for a practice fight.'
    ]
  },

  c1_ride: {
    text: [
      'Sir Robert (an invented character), Edmund\'s father, is a knight, which is why he is called "Sir". He lends you a stubborn brown horse named Bramble, who keeps throwing you into the mud. Slowly you learn to stay on at a gallop, ride knee to knee with other riders, turn on command, and not charge off on your own. These are exactly the skills cavalry (soldiers on horseback) need.',
      'Edmund is a good teacher who teases you mercilessly, and you are very happy. His one weakness is that he\'s proud of his riding. He thinks he\'s the best rider in the county, and he almost is.',
      'In January the river freezes. Edmund\'s sister Margaret (an invented character) walks onto the ice to rescue a lost lamb, and the ice cracks under her.',
      'She has fallen into the freezing water up to her shoulders, and the ice keeps breaking when she tries to climb out. Edmund is running to the riverbank. You are holding the rope of your horse, Bramble.'
    ]
  },

  c1_ice: {
    text: [
      'You lie flat on the ice so your weight is spread out and you won\'t break through, a trick Sergeant Pryor, your drill teacher, learned on the frozen canals of the Netherlands. You slide the horse\'s rope out to her. Edmund holds your boots and pulls. Finally all three of you make it to shore, soaking wet and laughing with relief.',
      'You crawl out too quickly, the ice breaks under you, and now you are in the freezing water too. Edmund lies flat, wraps the rope around his wrist, and pulls you both out. You get a fever and spend two weeks in bed at Edmund\'s house. Edmund reads to you, making it sound bad on purpose to make you laugh.',
      'You run to the barn for a ladder. You and Edmund slide it across the ice like a bridge, which spreads the weight so the ice holds. Edmund crawls along it while you hold the end, and together you pull Margaret out. She is still holding the lamb.',
      'Margaret doesn\'t say anything to you. But the first time you are well enough to come down to dinner, she quietly sends you the best apples. (She is grateful, and maybe she likes you.)',
      'Margaret doesn\'t say anything to you. But at dinner that evening, she quietly sends you the best apples. (She is grateful, and maybe she likes you.)',
      'In the evenings, Sir Robert talks by the fire. He isn\'t a courtier (someone who hangs around the King\'s court seeking favors). He reads his Bible daily, gives to the poor people of his "parish" (his local church area), and loves the King deeply.',
      'Sir Robert says the King is like the keystone, the top center stone that holds an arch together. The King has made mistakes, but if you remove him, everything collapses, and poor people get hurt worst. This is the Royalist view: Royalists were the people who supported the King.'
    ],
    textAfter: [
      'One night, riding home, you pass the dark cottage of the Barkers, the poor farm family. Since you chose riding, someone else will have to teach their son Tom to read, or nobody will.'
    ]
  },

  c1_both: {
    text: [
      'You try to do both. Two nights a week you teach Tom Barker by the dim light of a burning reed in his family\'s smoky cottage, two nights you ride with your cousin Edmund at his family\'s house, and you barely sleep.',
      'Tom learns his verse, Joshua 1:8, and you memorize it with him. Edmund teaches you to ride well and keep your place in a line of riders.',
      'But you stop having time for your own Bible reading and prayer. You fall asleep during family prayers, and Mother notices.',
      'Mother says you are like a jug that keeps pouring water out but never gets refilled. You know she\'s right.',
      'That night you read Tom\'s verse again, and now it means something different to you:'
    ],
    textAfter: [
      'In February the snow melts fast and the river Ouse floods the low fields. Walking home from Edmund\'s late at night, you meet Tom running toward you: his father went out to save their sheep and is stuck on a small patch of high ground in the dark, with the water rising.'
    ]
  },

  c1_cambridge: {
    text: [
      'Master Hale, the preacher, gets you into Emmanuel College, part of Cambridge University (about 15 miles from Huntingdon), known for training Puritan preachers. You are a "sizar", a poor student who serves meals and runs errands to pay for school. Mother cries when you leave.',
      'Emmanuel is a plain brick college. Its chapel points north and south instead of east like most churches, as if to say it won\'t follow old customs just because they are old. Many famous preachers studied there, including Thomas Hooker and John Cotton (real people), who now preach in New England, and John Harvard (a real person), who left his books to a new college in Massachusetts, now called Harvard University.',
      'Cambridge is buzzing with politics. Parliament has been meeting for a year at Westminster, the part of London where Parliament meets. Cambridge\'s representative is Oliver Cromwell (a real person, who will become one of the most important men in English history). He grew up in your hometown, Huntingdon.',
      'Your childhood friend Will Carter (an invented character) is still celebrating the news from July: Parliament has shut down the Star Chamber, a harsh royal court that had punished Puritan writers, even by cutting off their ears. People are still talking about the execution of the Earl of Strafford, the King\'s most powerful advisor, last May, and Will has a picture of it on his wall. Will points out that the King had promised Strafford he would not be harmed, and then signed the order to execute him anyway. If the King broke his word to his own best advisor, Will asks, why should anyone else trust it? Will now works at the university\'s printing shop near Great St Mary\'s, the university church.',
      'Will whispers that during the day they print Latin schoolbooks for the university students ("gownsmen", after their black gowns), but at night a "journeyman" (a hired skilled worker) prints things in English for anyone who can read, without a "licence", the government permission needed to print. He jokes that he\'s always hungry, and invites you to come help in the evenings and learn printing, for a few pennies a night.',
      'But first, your tutor is going to test you. Poor students who fall behind get sent home. Master Hale promises to write to you every week.'
    ],
    textAfter: [
      'You passed. Your tutor writes your name down and says "You will do", which is big praise from a strict teacher. He lends you his own New Testament in Greek, the language it was first written in.',
      'You didn\'t pass this time, so your tutor gives you extra homework. Master Hale writes to cheer you up: one test doesn\'t decide your life. Keep studying and asking questions. Even Jesus\'s disciples took a long time to understand.',
      'You put the test off, so your tutor will test you another time instead. Better be ready!'
    ]
  },

  c1_press: {
    text: [
      'Will teaches you to set type: picking tiny metal letters one at a time from a box called a "case" and arranging them backwards in a hand-held tray called a "composing stick", to print a page. Eventually your fingers learn where every letter is.',
      'At night, with the windows shuttered, the hired printer secretly prints cheap single pages of Bible verses for families too poor to buy a whole Bible. Your first job is this verse:'
    ],
    textAfter: [
      'Will explains that a whole Bible is too expensive for most poor families, but a single printed page costs a penny and can reach people no preacher ever will.',
      'In January 1642, huge news arrives from London, and the printer starts printing it that night. On January 4, King Charles marched into the House of Commons (the elected part of Parliament) with armed men to arrest five members for treason. They had been warned and escaped. The King looked at the empty seats and said his birds had flown away, and the members shouted that he had broken Parliament\'s rights. Now London is in chaos, and the King has left the city.',
      'Trouble had been building for months. In November 1641 Parliament passed the "Grand Remonstrance", a long list of complaints against the King, by just eleven votes. The printer wants this "newsbook" (an early newspaper) all over Cambridge by morning. But while you are hanging the wet pages up to dry, someone pounds on the door: it is the Proctor, the university official who enforced the rules. Printing without permission is illegal. Quick, hide everything!'
    ]
  },

  c1_pamphlet: {
    text: [
      'You hid everything in time. For a week the shop prints only Latin schoolbooks, and Will jumps every time a cart stops outside.',
      'You got caught. You aren\'t allowed to leave your college for a week, and Will is working to make up the pay his boss took away.',
      'Then the printer gives you something else to print: a nasty pamphlet (a short printed booklet) attacking Archbishop William Laud (a real person), the head of the Church of England who punished Puritans, and the bishops. It is full of slanders (lies that damage someone\'s good name), crude insults and a rude picture. He says to print it because it sells well.'
    ]
  },

  c1_study: {
    text: [
      'You focus on your studies: Latin in the morning, Greek in the afternoon, and reading the New Testament in Greek (the language it was first written in) at night, one word at a time.',
      'Master Hale, the preacher back home, writes to you every week, and you keep one letter forever. He says everyone keeps quoting Romans 13 (a chapter written by the apostle Paul), which says to obey those in authority. That is God\'s Word and true. But he also points you to what the apostle Peter, one of Jesus\'s twelve disciples, said when the Jewish leaders\' council in Jerusalem ordered him to stop preaching:'
    ],
    textAfter: [
      'Hale explains that both verses are true. Paul teaches us to respect government (a "magistrate" is anyone with government authority), and Peter shows there\'s a line government must not cross. But Peter refused to obey and accepted punishment; he didn\'t start a rebellion. If Christians ever have to fight against a king, it should only be when other lawful leaders under him, like Parliament, call for it, and only after peaceful requests and protests have failed. French Protestants (called Huguenots) wrote a book in 1579, "A Defence of Liberty against Tyrants", arguing this, and the Scots agree.',
      'Hale explains "just war": the Christian teaching about when war is right. A war is just only if lawful leaders declare it, for a good reason (like defending true faith and the country\'s laws and freedoms), with the goal of a godly peace rather than stealing or getting even, and only when there is no other choice. A soldier fighting that kind of war can have a clear conscience, and then he should fight hard, well, and obey orders. But nobody can keep good order in an army unless he has first let Christ rule his own heart.',
      'In January 1642 a boy runs up Trumpington Street, a main street in Cambridge, selling a "newsbook" (an early newspaper). On January 4, King Charles marched into the House of Commons (the elected part of Parliament) with armed men to arrest five members for treason, but they had been warned and escaped. In November Parliament had passed the "Grand Remonstrance", a long list of complaints against the King, by just eleven votes. Now London is in chaos and the King has left the city. A student calls it treason, a cart driver calls it tyranny, and the two start fighting.',
      'That evening your tutor, Mr Ainsworth (an invented character), calls his students together. He is a sincere supporter of the King who has been kind to you. He wants all of them to sign a letter to the King saying they are against the riots in London. He asks you, in front of everyone, whether you think the King did wrong.'
    ]
  },

  c1_whitehorse: {
    text: [
      'Mr Ainsworth respected your honest answer and didn\'t make you sign. But since then you have wondered whether you spoke up because you believed it, or just because you were proud.',
      'Mr Ainsworth smiled and was even nicer to you afterward. But you feel ashamed, because you signed something you didn\'t believe.',
      'You were too slow to answer, so Mr Ainsworth moved on to the next student. Deep down you know you were afraid.',
      'You and Will lost a week\'s pay for refusing to print the pamphlet, and you were proud of yourself. Lately that pride bothers you more than the pamphlet did.',
      'The pamphlet sold well. You heard it read aloud in a tavern while people laughed, and you had set every letter of it. Now it makes you feel sick.',
      'One cold February evening you stand outside the White Horse, an old inn. In the 1520s students met there secretly to read the New Testament in a new edition by Erasmus, a famous Dutch scholar, and to discuss the ideas of Martin Luther, the German monk who started the Protestant Reformation. One of them, Thomas Bilney (a real person), was a priest who had tried to earn God\'s forgiveness by going without food, praying all night and paying for church services. Then he bought a forbidden New Testament, and the first words he read were these:'
    ],
    textAfter: [
      'Bilney wrote that this one sentence was the sweetest thing his soul had ever known: at last he had heard about Jesus. All his hard religious work had been running down the wrong road. Jesus saves sinners, and Bilney was one. He was burned to death for preaching this in Norwich, a city in eastern England, in 1531.',
      'Standing in the cold, you see your own heart honestly for the first time. You have argued about church robes and kings, and been proud of the verses you know and the stands you have taken. But you are a sinner just like Bilney, and all your arguing has never set you free inside.',
      'Mother wrote a verse inside the cover of your New Testament the day you left home. You never thought much about it before. Now you do.'
    ]
  },

  c1_newheart: {
    text: [
      'By the light from the inn\'s window, you read the verse Mother wrote:'
    ],
    textAfter: [
      'You don\'t hear a voice, and nothing dramatic happens. But you tell God honestly that you are a sinner, and that you will trust Jesus alone to save you, not your verses, your good deeds or your side in the argument. Something tight inside you finally relaxes. (Christians call this being "born again": Jesus makes a person\'s heart new.)',
      'You walk back feeling lighter than you have in years. Bilney\'s New Testament, the martyrs who were burned, the old Bible on Mother\'s table: you thought they were all about a book. Now you see they were about Jesus, the Savior, and the Bible was how He came into the homes of ordinary people.',
      'A letter from your cousin Edmund is waiting. His father, Sir Robert, is sick with worry. Edmund believes the King is "the Lord\'s anointed": kings were anointed with holy oil when crowned, like King David in the Bible, as a sign that God chose them. He fears Parliament\'s actions will lead to bloodshed. But he doesn\'t insult you or your side. He signs it "Your cousin always" and asks you to meet him at Easter by the river.'
    ]
  },

  c1_debate2: {
    text: [
      'You walk with your cousin Edmund by the river behind the Cambridge colleges. The willow trees are turning green, but Edmund is serious.',
      'He opens your own pocket New Testament to the verse he wants. He says Paul (the apostle who wrote the letter to the Romans) teaches this in your Bible and in his. You read the Geneva Bible and Edmund reads the King James Bible (the 1611 translation read in the churches), but both are God\'s Word in English.'
    ],
    textAfter: [
      'Edmund argues that King Charles is the authority God has put in place. Parliament has rights, and the King should listen to it, but fighting against the King is rebellion, which the Bible calls a serious sin.',
      'He also worries: if you get rid of the bishops, everyone will start their own church (he says every shoemaker will act like his own pope), with groups fighting each other. The Book of Common Prayer keeps England united. Without it, you won\'t get a godly nation ("commonwealth"); you\'ll get chaos, like the Tower of Babel in Genesis, where God confused everyone\'s languages.',
      'Edmund truly believes this. He isn\'t a courtier seeking favors, or a "papist" (an insulting word for a Roman Catholic). He is your cousin, and he\'s scared for his country.'
    ]
  },

  c1_debate2_end: {
    text: [
      'Edmund thinks for a long time. He points out that the apostle Peter disobeyed because he was forbidden to preach about Jesus, and the King isn\'t forbidding that. You answer that for years the King let his bishops silence preachers who did, fine them, cut their ears, and drive them across the ocean to New England, and only Parliament put a stop to it. Edmund has no answer.',
      'Edmund smiles crookedly. Parliament\'s side claims to fight "for King and Parliament", saying they only oppose the King\'s bad advisors. But you\'d be shooting at the King\'s own flag to "rescue" him from his friends? Who made Parliament the judge of the King? Still, he knows that many honest, sensible people agree with you.',
      'Edmund asks who will keep pastors, teachers and elders in order if there are no bishops. You answer: the Bible will, as it did in the time of the apostles, before there were any "lord bishops." Edmund disagrees, but he knows about 15,000 Londoners signed a petition asking for exactly that (the real "Root and Branch" petition of December 1640, which asked Parliament to get rid of bishops completely, like pulling up a plant by its roots).',
      'As you walk back, Edmund reminds you that the King James Bible read in the churches was requested by a Puritan, John Reynolds, at a meeting at Hampton Court, a royal palace near London, in 1604. When the Puritans asked King James for more changes, he said "No bishop, no king": without bishops, the king would lose his power too. Edmund means it as a warning. You realize it shows the bishops and the King\'s control of the church stand or fall together.'
    ]
  },

  c1_hartleys: {
    text: [
      'In June 1642, Master Hale brings two visitors with sunburned faces. Elias Hartley and his son Josiah (both invented characters) have sailed back to England from Connecticut, one of the Puritan colonies in New England, in North America. Josiah is a year or two older than you and always grinning. Elias says they prayed for England for twelve years from across the ocean, and now they have come to help.',
      'You and Josiah sit on the college wall cleaning his father\'s old bird-hunting gun ("fowling piece") while he asks question after question, because news reaches Connecticut months late. First you tell him the news of the last two years: the Scots\' Covenant and the King\'s failed wars against them, the release of the Puritan writers who lost their ears, Strafford\'s trial and execution, Archbishop Laud locked in the Tower, the Grand Remonstrance, the King\'s attempt to arrest five members of Parliament, and a Parliament that won\'t go home. Then, because Master Hale taught you to start at the beginning, you explain how it all connects: King Henry VIII split from the Pope but kept the old Catholic Mass, yet ordered an English Bible put in every church for anyone to read. Queen Elizabeth I kept the bishops and ceremonies and silenced preachers who wanted more change. Then came King James at Hampton Court, and finally Laud, who pushed the ceremonies harder than anyone. You think war will start before the end of the summer.',
      'Josiah says it is all about one Book: can an ordinary farm boy read the Bible and obey it for himself, without a bishop controlling him? Then he asks you to ask him about Connecticut.',
      'Josiah says no bishop or lord rules them. When families start a new town, they first form a church. Each person tells the others how God has worked in his heart, and then they make a solemn promise (a "covenant") together to live the way God\'s Word teaches. Nobody is forced. You join because Jesus has really changed your heart.',
      'Their towns are run the same way. In 1620 the Pilgrims, the first settlers at Plymouth, signed the "Mayflower Compact" on their ship before landing. They said they came "for the glory of God, and advancement of the Christian faith", and promised to join together as a "civil body politic" (a community with its own government) and make fair laws. Later, in Hartford, the preacher Thomas Hooker taught that rulers get their authority from the free agreement ("consent") of the people. In 1639 the men of three Connecticut towns wrote down how they would be governed (the "Fundamental Orders") and elected their own leaders. Its first lines say they joined together to protect the freedom and purity of the Gospel of Jesus. Josiah\'s father says people who don\'t let Christ rule their hearts won\'t be able to govern themselves for long.',
      'Josiah turns serious. In 1637, Pequot warriors (a Native American nation) attacked people working in the fields at Wethersfield, his town. Nine settlers were killed, and two girls, daughters of William Swaine, were kidnapped. Josiah knew them. The town prayed for them every day, and he believes God answered: Dutch traders paid to free the girls and brought them home. For the rest of that summer, every man carried a gun to the fields.',
      'Josiah adds that not all Native Americans were enemies. After the Pilgrims\' first hard winter, a man named Squanto taught them to plant corn and catch fish, and the chief Massasoit made a peace treaty with them that he has kept for twenty years. Governor William Bradford of Plymouth wrote that Squanto was "a special instrument sent of God", meaning God sent him to help them. Narragansett and Mohegan warriors (two other Native nations) also fought on the settlers\' side against the Pequots.',
      'Then Josiah grins again. He says Parliament controls London, the money and the navy. With leaders like Oliver Cromwell, he is sure they will beat the King\'s army by Christmas and England will be as free as Hartford by spring.',
      'Lots of people in Cambridge talk like that this summer. But the way he says "men like Mr Cromwell" reminds you of a verse from the Psalms:'
    ],
    textAfter: [
      'You tell Josiah that Cromwell and Parliament may be as good as he says, but they are only people. If England is set free, it will be God who does it, and it may take a lot longer than Christmas.',
      'Josiah laughs and says you sound like his father, who tells him the same thing about once a week. Then he quietly admits his father is right: they didn\'t survive that dangerous summer at Wethersfield by trusting in their guns.'
    ]
  },

  c1_standard: {
    text: [
      'All summer, the door of Great St Mary\'s church in Cambridge is covered with official announcements ("proclamations"), pasted one on top of another. Parliament\'s "Militia Ordinance" orders the "trained bands" (each county\'s part-time citizen soldiers) to obey Parliament; the King\'s "Commissions of Array", pasted over it, order the same men to obey him. People keep tearing down the other side\'s papers. Meanwhile some colleges are packing up their valuable silver dishes and cups ("plate") to send to the King, so he can melt them down to pay soldiers. Oliver Cromwell, Cambridge\'s member of Parliament, rides into town with armed men to take control of the weapons stored in Cambridge Castle and stop the silver on the roads.',
      'You see Cromwell in person: a solid man in his forties, plainly dressed, red-faced from riding. He tells the volunteers that the roads must be guarded tonight, and he wants honest men to do it. (His exact words in the game are invented.)',
      'Josiah Hartley, the young man from Connecticut, has volunteered too. He carries his father\'s old bird-hunting gun ("fowling piece") and looks as cheerful as if he were going to market.',
      'Master Hale, the preacher, has brought men from Huntingdon. Before they head out, he reads them a Bible verse.'
    ],
    textAfter: [
      'Hale tells them: you aren\'t soldiers yet, but you might be soon, so start doing it right. No stealing ("plunder"). No cruelty. No lying. And if war comes, it must be a "just war": lawful leaders must call it, for a good reason, aiming at a godly peace rather than stealing or getting even, and only after every peaceful request has failed. Then you fight, and you obey orders.',
      'There are two jobs tonight. Some men will guard the road where the silver might pass. Others are needed in town to watch the back gates of the colleges, in case someone sneaks silver out at night, a little at a time.',
      'Gideon Thorne, the jealous boy from the powder keg, has come with Master Hale\'s group. Before you can speak, he asks to command the road watch, and loudly says the "hero of the powder keg" can have it if he wants. Everyone waits for your answer.'
    ]
  },

  c1_plate: {
    text: [
      'After midnight you hear a cart creaking, with something heavy clinking under a cloth. You and seven other volunteers step into the road with lanterns.',
      'Two scared servants drive the cart. Riding beside it is a young student in a black academic gown, with a sword. When you order him to stop, he climbs down, draws his sword, and stands alone in front of the cart.',
      'He says the silver was given to his college long ago, and his college is giving it to the King. You\'ll have to get past him to take it. His voice shakes, but he holds his sword steady. He is brave, even though he is on the other side.',
      'Your men are farmers and workers carrying wooden staffs and one old, unloaded gun, and they\'re all looking at you. You only have the ash staff (a long wooden pole) you carry on guard duty. Sergeant Pryor used to say a good staff can beat a rapier (a long, thin sword for stabbing) if you keep your distance and watch the man\'s body, not his sword.',
      'As you step forward, you remember a Bible verse Master Hale had you copy:'
    ]
  },

  c1_courier: {
    text: [
      'The town is busy tonight too. Around midnight, a back gate of one of the colleges creaks open, and a servant sneaks out with a saddlebag over his shoulder. It clinks like metal as he walks: silver. Somewhere outside town, a rider is probably waiting to carry it to the King.',
      'He sees your lantern and runs. As you chase him, you remember a verse from the prophet Micah that Master Hale had you copy: God wants us "to do justly, and to love mercy" (to be fair, and to be kind).'
    ]
  },

  c1_home: {
    text: [
      'The student, Master Lacey (an invented character), walked back to his college bruised and angry but unhurt, with his money still on his belt. The silver went to Cambridge Castle. Your men started calling you "Sergeant", an army rank. You don\'t deserve the title, but you like it a little too much.',
      'Your men split up the student\'s money and laughed about it all the way back. The silver went to the castle. Master Hale, who had told them "no plunder" (no stealing from the enemy), heard about it by morning and didn\'t say a word to you, which felt worse than a scolding.',
      'While the student was fighting you, your men took the cart, so he had to walk away with only his sword. The silver went to the castle. But for weeks the men joked about the night a college boy held you off in the road.',
      'The silver went to the castle, and the student walked away with his sword. A surgeon (a doctor for wounds) stitched up your arm. He said you were lucky, because the student could have killed you but chose not to. Your arm is still stiff.',
      'At the castle, Cromwell\'s men weighed the silver cups, wrote down your name, and locked the servant up for the night. In the morning they sent him home with a warning.',
      'The boy ran off without saying thank you. At the castle, Cromwell\'s men weighed the silver cups and wrote down your name.',
      'Somewhere on the road north, a rider galloped through the night carrying a bag of college silver to the King.',
      'Thorne\'s group waited at the wrong gate all night and came back with nothing. Soon Thorne\'s friends were telling the whole town that you sent him to the wrong gate on purpose, to keep the glory for yourself. Thorne never said it himself; he just smiled at you. He let his friends spread the lie so he could not be blamed for it.',
      'Thorne\'s men stopped a silver cart on the road without a fight, and by morning Thorne was telling the story over and over, making it more exciting every time.',
      'You come home to Huntingdon. Everyone already knows the news: King Charles has raised his royal flag at Nottingham (August 22, 1642). War has begun. This is the start of the English Civil War, between the King\'s supporters (Royalists) and Parliament\'s supporters.',
      'Mother bandages your wound every morning. She doesn\'t scold you, but her hands shake.',
      'Mother can tell something has changed in you. She says it wasn\'t your studies that changed you. You tell her about the White Horse and trusting Jesus. She doesn\'t say a word; she just holds your hand, with tears in her eyes.',
      'Mother lifts the hearthstone and shows you the secret hollow where her grandmother hid an English New Testament from Queen Mary\'s searchers: the story you skipped when you ran off to the drill field. She wants you to know what the Bible cost.',
      'Mother gives you the family Geneva Bible. Your father would have wanted you to have it. Your grandfather saved for a whole year to buy it. She asks you to take good care of it.',
      'She reads you one last verse before giving it to you.'
    ],
    textAfter: [
      'Mother says the verse promises hope and strength, not safety. God doesn\'t promise nothing bad will happen. He promises to be there when you need Him.'
    ]
  },

  c1_choose: {
    text: [
      'All over the county, men are choosing sides and joining up. Oliver Cromwell, now Captain Cromwell, is forming a "troop of horse", a unit of about 60 cavalry (soldiers on horseback), and wants men who really believe in the cause. In July 1642 Parliament made the Earl of Essex (Robert Devereux, a real nobleman) "Lord General", commander of its army, and he needs thousands of infantry (foot soldiers) with pikes and muskets.',
      'Your friend Will Carter shows up with his belongings in a bundle. He has quit the print shop. He says wherever you go, he\'s going too, to keep you out of trouble.',
      'Thanks to riding at Ashcombe Hall all winter, you can ride well in formation. It\'s ironic: your Royalist cousin Edmund trained you to be a cavalry soldier for the other side.',
      'Sergeant Pryor\'s pike training would make you valuable to any infantry unit (a "regiment of foot").',
      'Sergeant Pryor\'s musket training would make you valuable to any infantry unit, especially since you can call out the loading steps.',
      'Sergeant Pryor\'s sword training would be useful whether you fight on foot or on horseback.',
      'Sergeant Pryor, your old drill teacher, stops by on his way to join the trained bands (the local militia). He explains: cavalry are the army\'s scouts and its hammer. They win charges, but lose battles if they chase the enemy too far and don\'t come back. Infantry are the anvil: slow, but the hardest part of an army to break. Choose the one you won\'t run away from. And remember the Swedish way: the King\'s rich young gentlemen ride better than you, but horsemen who stay in formation and charge together will beat better riders who each fight on their own.',
      'Pryor noticed you learned his lesson: you move your hand first when you strike. He says to keep doing it, because it will make you faster than much bigger men.'
    ]
  },

  c1_horse: {
    text: [
      'Captain Oliver Cromwell interviews every recruit himself. He asks just two questions: can you ride, and do you read your Bible? He listens carefully to your answers. He doesn\'t ask who your father was or whether your family owns land. (These words are invented for the game, but Cromwell really did want religious, committed men in his troop.)',
      'He nods and says both matter: neither one is enough without the other.',
      'You get your gear: a "buff coat" of thick leather, metal armor for your chest and back, a "lobster-tail" helmet (with overlapping metal plates protecting the neck, like a lobster\'s tail), a sword, and two pistols. Your friend Will looks like a kid wearing his dad\'s clothes, and you probably do too.',
      'Because you already know how to ride in formation, the corporal (a junior officer) asks you to help train the clumsier recruits. Your cousin Edmund, who taught you, would laugh.',
      'You fall off your horse twice the first week, and everyone laughs. By the third week, you\'ve stopped falling off.',
      'Early on, Gideon Thorne, the jealous boy from the powder keg, rides in to join the same troop. When he sees you, he looks determined: he wants everyone to see he is better than you.',
      'Your Bible travels in your saddlebag, wrapped in oilcloth (waterproof cloth).'
    ]
  },

  c1_foot: {
    text: [
      'You sign up with an infantry regiment marching to join the Earl of Essex, Parliament\'s commander. Your captain is a rich London merchant\'s son with a new uniform sash, but his experienced old sergeant does the real work.',
      'They give you a pike. The sergeant watches you use it and grunts, which, you learn later, is high praise from him.',
      'They give you a matchlock musket and a bandolier: a shoulder belt with small wooden bottles, each holding gunpowder for one shot. The sergeant hears you reciting the loading steps and makes you call them out for the whole line.',
      'They give you a musket, which you\'ve barely used, and a sword, which you know well. You have to learn the musket fast.',
      'Your friend Will joins up with you. He\'s so bad with a musket that the sergeant kindly makes him a pikeman instead.',
      'The next man to sign up is Gideon Thorne, the jealous boy from the powder keg. He signs his name with a big curly loop at the end. When he sees you, he looks determined: he wants everyone to see he is better than you.',
      'As you march out, Tom Barker, the boy you taught to read, comes running with his father\'s blessing. At fourteen he\'s too young to fight, so he becomes a drummer boy (drums were used to send orders during battle). He says you taught him to read the Bible, so he can carry a drum for it.',
      'Your Bible travels in your backpack ("knapsack"), wrapped in oilcloth (waterproof cloth).'
    ]
  },

  c1_farewell: {
    text: [
      'On your last morning, your cousin Edmund rides by from Ashcombe Hall with his father\'s servants. He is going to join the King\'s army.',
      null,
      'Neither of you speaks at first. Then Edmund takes off his signet ring, carved with his family\'s crest (a family symbol). He says you haven\'t changed each other\'s minds and probably never will. But if you are ever among the King\'s soldiers and need help, show them the ring and ask for him.',
      'Edmund says that now you\'ll both find out who was right. He tries to smile, and almost manages it.',
      'Edmund stares at you for a long time, then says "God keep you" coldly, like you\'re a stranger.'
    ]
  },

  c1_end: {
    text: [
      'By October 1642, Captain Cromwell\'s cavalry troop is riding west to join the Earl of Essex, Parliament\'s commander, who is chasing the King\'s army across the Midlands (the middle of England).',
      'By October 1642, your regiment is marching west to join the Earl of Essex, Parliament\'s commander, who is chasing the King\'s army across the Midlands (the middle of England).',
      'You carry your grandfather\'s Bible, the verses you memorized, and memories of the people you love. You don\'t know what\'s coming. Like the lantern in Psalm 119, God shows only the next step.',
      'Far away in Massachusetts and Connecticut, the Puritan colonists in America are building their new life on the same Lord and the same Bible.',
      'On the road west, you find an unsigned note hidden in your saddlebag. Someone slipped it in before you left. It says your cousin has joined the King\'s cavalry, and some people on your own side will use that against you. Someone is out to get you, and you don\'t know who. But the hooked shape of the handwriting reminds you of something, and you can\'t quite remember what.',
      'On the road west, you find an unsigned note hidden in your knapsack (a soldier\'s backpack). Someone slipped it in before you left. It says your cousin has joined the King\'s cavalry, and some people on your own side will use that against you. Someone is out to get you, and you don\'t know who. But the hooked shape of the handwriting reminds you of something, and you can\'t quite remember what.',
      'Next comes Chapter 2, "First Blood": the Battle of Edgehill, the first big battle of the English Civil War, fought on October 23, 1642.'
    ]
  }
});
