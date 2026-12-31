/* Action scenes: bouts (trading blows) and chases (split-second choices).
   A scene names one with action: 'id'. The rules are in js/rules.js
   (resolveAction, boutExchange); the screens are drawn by js/engine.js.

   BOUTS. Each round the opponent shows a tell: how he stands or moves. The
   player reads it and answers with a cut, a thrust, a ward or by falling back.
     A big cut (wide, slow)  -> thrust in his time, before it lands
     A thrust (quick, long)  -> ward it aside, then answer from the ward (or slip back)
     He waits in his guard   -> knock his weapon aside with a short strike, or fall back and get your breath
   A double hit (both strike together) hurts both, unless the player passed the
   Chapter 1 practice "hand before foot". Honesty below 1 means he sometimes feints:
   his tell shows one thing and he does another, and a ward goes to the false stroke.
   Every ward in a row makes a feint likelier (so warding every round does not win).
   A bout's table field may override cells (a rapier lunge follows a man stepping
   back). Courage adds to the player's wind.
   The idea of striking "in his time" and from the ward follows the English
   masters used for the practice lessons (see js/challenges.js); no quotation here.
   Violence stays non-graphic: hits are raps, touches and knocks, and a bout ends
   when a man is disarmed, knocked down or yields.
   STAKES (stakes field): 'training' (default) costs only the reward. 'wound':
   if the player's wind runs out he is badly wounded (woundText, onWound, which
   should set flag 'wounded': -1 wind until a later scene unflags it), and may
   fight again or take the wound and go on. 'deadly': if his wind runs out he is
   killed (deathText) and must fight again. Losing on time, or skipping, is an
   ordinary loss (loseText, onLose), so the story always goes on.

   CHASES. A run of moments, each with a clue in its text and a few choices,
   against a countdown (it can be turned off). A good choice closes the gap; a
   poor one, or hesitating, opens it. Close it to catch him; let it grow and he
   escapes. */
(function (root) {
  'use strict';

  // What happens in an exchange, keyed by the result from WS.boutExchange. {o} is the opponent.
  const SAY = {
    inTime: 'He winds up for a cut, and you strike in his time, before his blow can fall. A clean hit.',
    warded: 'You turn his stroke aside on your ward and strike back before he can recover.',
    double: 'You both strike at once, and both blows land.',
    doubleSaved: 'You both strike at once, but your hands led and your feet carried you straight back out. His blow finds only air.',
    short: 'You step back out of distance, and his cut falls short.',
    slipped: 'You slip back a little, and his thrust falls short.',
    chasedFalse: 'You swing your guard across to meet his stroke, but it was only a show. The real one comes in on the other side.',
    tooSlow: 'You raise your arms for a big cut, and his point arrives first.',
    follows: 'You step back, but a lunging point reaches further than you think: it follows you.',
    beat: '{o} waits in his guard, so you knock his weapon aside with a short, hard blow and touch him before he recovers.',
    answered: 'You thrust at a man who is waiting for it. {o} wards it and answers.',
    watch: 'You both hold your guard and watch each other. Nothing happens.',
    breath: 'He waits, and so do you. You step back out of distance and get your breath.'
  };

  /* Plain English for younger readers (the Explain button), one per SAY line.
     The tests check every SAY key has one. Fields in a bout or chase:
     introPlain, coachPlain (same keys as coach), endPlain {win, lose, time, wound},
     and plain on a chase step. A plain never tells the player which move a tell
     calls for: reading the tell is the game, and a feint can make it lie. */
  const SAY_PLAIN = {
    inTime: 'He started a big swing, and you hit him first, while he was still swinging.',
    warded: 'You pushed his attack aside with your own weapon, then hit him before he was ready.',
    double: 'You both hit each other at the same moment, so you both lose wind.',
    doubleSaved: 'You both attacked at once, but your hands moved first and you stepped straight back, so his blow missed you.',
    short: 'You stepped back out of reach, so his swing missed.',
    slipped: 'You stepped back a little, so his jab did not reach you.',
    chasedFalse: 'You moved to block the attack he showed you, but it was a fake. The real attack came from the other side.',
    tooSlow: 'You started a big swing, but his jab was faster and hit you first.',
    follows: 'You stepped back, but his long lunge reached you anyway. (A lunge is a long jab where the fencer leaps forward.)',
    beat: 'He was just standing ready, so you knocked his weapon aside with a quick blow and hit him before he could recover.',
    answered: 'You jabbed at him while he was ready for it. He blocked it and hit you back.',
    watch: 'You both stood still, waiting. Nobody attacked.',
    breath: 'He waited, so you stepped back out of reach and rested for a moment. You got some wind back.'
  };

  const ACTIONS = {
    /* Training, in c1_spring: every route passes through it. */
    bout_pryor: {
      type: 'bout',
      title: 'A bout with Sergeant Pryor',
      kicker: 'Training bout: ash staves',
      intro: '"Show me what you remember. Watch my body, not my staff: it will tell you what is coming. A big swing is slow, so thrust the moment he lifts. A thrust is quick, so ward it, then answer. If I wait, knock my staff aside and go in, or take your breath."',
      introPlain: 'Sergeant Pryor (an invented character, who trains the town\'s part-time soldiers) wants to see what you have learned. "Watch my body" means: look at how he stands and moves, because that shows what attack is coming. A big swing is slow, so jab straight at him (a thrust) as soon as he raises his staff. A jab is fast, so block it ("ward" it, which means push his blow aside with your own staff), then hit back. If he just stands ready, knock his staff out of the way and hit him, or step back and rest ("take your breath" means get your breath back).',
      opponent: { name: 'Sergeant Pryor', short: 'Pryor', hp: 8 },
      playerHp: 4,
      honesty: 1,
      // From round 6 the teacher stops being honest: about one stroke in four is a feint.
      lateFrom: 5,
      lateHonesty: 0.75,
      lateLine: '"You have the measure of me now," Pryor says, and his eyes narrow. "So from here on, lad, I stop being honest."',
      lateLinePlain: 'Pryor means: you have learned to read his moves, so now he will sometimes fake one attack and make another. Watch carefully.',
      // The hedge at the edge of the green: falling back is not free.
      ground: 3,
      groundNote: 'The hedge at the edge of the green is three steps behind you. Each time you fall back you give a step; each strike or thrust wins one back. With your back to the hedge, you cannot fall back.',
      corneredHint: 'Your back is to the hedge',
      mix: { cut: 0.35, thrust: 0.35, wait: 0.3 },
      maxRounds: 14,
      retry: true,
      moves: {
        cut: { label: 'Strike', hint: 'A short, hard knock. Good against a still guard, too slow against a thrust.' },
        thrust: { label: 'Thrust', hint: 'Quick, straight, long reach' },
        ward: { label: 'Ward', hint: 'Turn his blow aside, then strike back' },
        void: { label: 'Fall back', hint: 'Step out of distance' }
      },
      tells: {
        cut: ['Pryor lifts his staff high over his right shoulder.', 'Pryor draws his staff back, wide, ready to swing.'],
        thrust: ['Pryor sinks low, the end of his staff aimed at your chest.', 'Pryor\'s front hand loosens on the staff, and the point dips toward your belly.'],
        wait: ['Pryor stands still in his guard, watching your hands.', 'Pryor waits, staff across his body, giving nothing away.']
      },
      // Pryor teaches as he fights: one remark after each exchange.
      coach: {
        inTime: '"That\'s it! A wide blow is slow. Go in before it lands."',
        warded: '"Good. Ward first, then strike. Never the other way round."',
        double: '"We both got hit. In a real fight, that is two dead fools. Read me first."',
        doubleSaved: '"Hand before foot. That is why you are still standing."',
        short: '"Safe, but you gave me nothing. Next time thrust the moment I lift."',
        slipped: '"Good. Slip back, then come in after me."',
        chasedFalse: '"You only ward, so I only feint. Read my body, not my staff."',
        tooSlow: '"I was thrusting, and you swung. The point always wins that race."',
        beat: '"Yes. If a man waits, make him move."',
        answered: '"I was waiting for that. Against a ready guard, knock the staff aside first, then thrust."',
        watch: '"Don\'t stand long waiting. Make me move, or I\'ll make you."',
        breath: '"Take your breath while you can. Wise."'
      },
      coachPlain: {
        inTime: 'Pryor means: that is right. A big swing is slow, so attack before it lands.',
        warded: 'Pryor means: block first, then hit back. Not the other way round.',
        double: 'Pryor means: you both got hit. With real weapons you could both be killed. Watch what he is about to do before you attack.',
        doubleSaved: '"Hand before foot" is the drill you practised: move your hands first, then your feet. Pryor says that is why his blow missed you.',
        short: 'Pryor means: stepping back kept you safe, but it did not hurt him. Next time, jab at him as soon as he raises his staff.',
        slipped: 'Pryor means: good, you stepped back out of reach. Now step in and attack him.',
        chasedFalse: 'Pryor means: because you keep blocking, he keeps faking. Watch his body to see what he will really do.',
        tooSlow: 'Pryor means: he was jabbing and you started a big swing. A jab beats a swing every time.',
        beat: 'Pryor means: yes. If your opponent just stands and waits, make him react by knocking his weapon aside.',
        answered: 'Pryor means: he was ready for your jab. When someone is standing ready, knock his staff out of the way first, then jab.',
        watch: 'Pryor means: do not just stand there waiting. Attack, or he will.',
        breath: 'Pryor means: it was wise to rest and get your breath back while you had the chance.'
      },
      endPlain: {
        win: 'You hit Pryor\'s fingers and he stops the bout, smiling. ("Grounds his staff" means he rests its end on the ground.) He says you read his moves well, and tells you to remember it in a real fight, against someone who is not your friend.',
        lose: 'Pryor touches your chest with his staff one last time: in a real fight, you would have been killed. He jokes that you are still much better than you were a year ago, and reminds you to always watch your opponent.',
        time: 'Time ran out. You were not beaten, but Pryor scored more hits. He tells you to watch your opponent, and then attack.'
      },
      winText: 'Your staff raps Pryor\'s knuckles, and he steps back and grounds his staff, grinning. "Enough! You read me like a book. Remember it when the other man is not your friend."',
      loseText: 'Pryor\'s staff taps your chest for the last time. "Dead," he says cheerfully. "But not as dead as you\'d have been a year ago. Read the man, lad. Always read the man."',
      timeText: 'Pryor grounds his staff. "Time. You kept your skin, but I had the better of it. Read the man, lad, and then go in."',
      onWin: { flags: ['beatPryor'], stats: { courage: 1 },
        journal: [{ type: 'event', title: 'A bout with Sergeant Pryor', text: 'You beat Sergeant Pryor in a bout with ash staves, reading his body to see each blow before it came.' }] },
      onLose: { flags: ['lostPryor'] }
    },

    /* On the road route, in c1_plate. */
    bout_lacey: {
      type: 'bout',
      title: 'The scholar on the road',
      kicker: 'Fight: your staff against his rapier',
      intro: 'He comes at you with his rapier, and your men step back to give you room. Watch his body. He has been taught by a fencing master, and he may feint: show you one stroke and give you another.',
      introPlain: 'The scholar (an invented character, a Royalist student guarding the silver) attacks you with his rapier, a long, thin sword made mostly for stabbing. You only have a wooden staff. Your men step back to watch. Look at how he stands and moves to see what attack is coming. A fencing teacher has trained him, so he may "feint": pretend to make one attack, then make a different one. "His point" means the sharp tip of his sword.',
      opponent: { name: 'the scholar', short: 'The scholar', hp: 8 },
      playerHp: 4,
      honesty: 0.75,
      mix: { cut: 0.25, thrust: 0.5, wait: 0.25 },
      maxRounds: 16,
      retry: false,
      stakes: 'wound',
      // A rapier lunge outreaches a man stepping back from it (a staff thrust does not).
      table: { thrust: { void: [1, 0, 'follows'] } },
      moves: {
        cut: { label: 'Strike', hint: 'A strong blow with the staff' },
        thrust: { label: 'Thrust', hint: 'Drive the end of the staff straight in' },
        ward: { label: 'Ward', hint: 'Turn his blade aside, then strike back' },
        void: { label: 'Fall back', hint: 'Step out of distance' }
      },
      tells: {
        cut: ['He draws his blade back for a slashing cut.', 'He raises his rapier high, his arm swinging wide.'],
        thrust: ['He sinks onto his back leg, his point fixed on your chest.', 'He steps in on the balls of his feet, point first.'],
        wait: ['He keeps his point toward you, and waits.', 'He circles to your left, his point always on your face, waiting for you to move.']
      },
      winText: 'Your staff cracks across his sword hand, and the rapier spins away and rings on the road. Before he can reach for it, the end of your staff is at his chest. He looks at it, then at you, and lets his hands fall.',
      loseText: 'He beats your staff aside and is inside your point before you can bring it back. You stumble from his rush, catch your heel, and sit down hard in the ditch with his point at your chest. He lowers it. While he fought you, your men took the cart.',
      timeText: 'Neither of you can get past the other. While he holds you in the road, your men take the cart, and he can only watch.',
      woundText: 'His point slips past your staff and finds your forearm, and the staff falls from a hand that will not close. You go down on one knee in the road. He stands over you, breathing hard, and does not strike again. While he fought you, your men took the cart, and one of them binds your arm tight with his neckcloth.',
      onWin: { flags: ['beatLacey'], stats: { courage: 1, trust: 1 },
        journal: [{ type: 'event', title: 'The plate on the road', text: 'You stopped a cart of college silver bound for the King, and disarmed the young scholar who guarded it, with nothing but an ash staff against his rapier.' }] },
      onLose: { flags: ['lostToLacey'],
        journal: [{ type: 'event', title: 'The plate on the road', text: 'You fought the young scholar guarding a cart of college silver, and he got the better of you. Your men took the cart while he was busy with you.' }] },
      endPlain: {
        win: 'You hit his sword hand hard, and his rapier flies out of it and lands in the road. Before he can pick it up, your staff is pointed at his chest, and he gives up.',
        lose: 'He pushes your staff aside and gets too close for you to use it. You trip and fall into the ditch beside the road, with his sword pointed at your chest. He does not hurt you. While you were fighting, your men took the cart.',
        time: 'Neither of you could beat the other. While he was busy fighting you, your men took the cart.',
        wound: 'His sword gets past your staff and cuts your forearm, and your hand is too hurt to hold the staff. He could strike again but chooses not to. Your men took the cart, and one of them ties up your arm with his neckcloth (a cloth worn around the neck, like a scarf).'
      },
      // A wound is also a loss: onLose applies first, then this.
      onWound: { flags: ['wounded', 'laceyWound'],
        journal: [{ type: 'event', title: 'Wounded on the road', text: 'The scholar\'s rapier wounded your forearm. He could have struck again while you were down, and did not. Until the wound heals it costs you 1 wind in any fight.' }] }
    },

    /* On the press route, in c1_press: hide the night's work before the Proctor gets in.
       The chase engine with its own wording (meter): the gap is what is still on show. */
    raid_proctor: {
      type: 'chase',
      title: 'The Proctor at the door',
      kicker: 'Hide the press',
      intro: 'The door is barred, but it will not hold long, and every sheet of unlicensed work in this room could cost the journeyman his trade and you your place at college. Will is already moving. Choose fast, and think: where would a searcher look, and where would he not?',
      introPlain: 'The Proctor (a university officer who keeps order among the students) and his men are at the door. You and Will have been printing a newsbook (an early kind of newspaper) without the government\'s permission, which is against the law. If they find it, the journeyman (a trained printer who works for wages) could lose his trade, and you could be sent away from college. The door is held shut with a wooden bar, but it will not last long. Choose fast. Think about where someone searching the room would look, and where he would not.',
      seconds: 6,
      courageBonus: { need: 3, seconds: 2 },
      startGap: 3,
      loseAt: 5,
      meter: { label: 'Still on show', one: 'thing', many: 'things', end: 'the door gives at',
        start: 'Hide it all!', skip: 'Skip (open the door as you are)', goal: 'Hide everything before the door gives.',
        next: 'Next!', win: 'Open the door' },
      timeoutText: 'You hesitate, and the hammering gets louder. The bar is splitting.',
      steps: [
        { text: 'The newsbook sheets are hanging on the drying lines across the room, still wet. Wet ink smears if you crush it.',
          options: [
            { text: 'Unpeg them and lay them flat between the blank paper in the stack', ok: true, after: 'They vanish into a ream of clean sheets.' },
            { text: 'Bundle them up and stuff them in the stove', after: 'Wet paper will not burn. It smokes, and the whole room smells of it.' },
            { text: 'Leave them hanging: wet sheets look like any honest day\'s work', after: 'Until a searcher reads the first line. News printed without licence is still a crime.' }
          ] },
        { text: 'The forme, the iron frame of set type for the newsbook, is still locked on the bed of the press. Any printer can read type backwards at a glance.',
          plain: 'Type is the small metal letters a printer lines up to print a page. They are set back to front, but any printer can read them easily. The forme holds the newsbook\'s letters, still in place. The pie-box is a box of loose, mixed-up letters.',
          options: [
            { text: 'Unlock it and tip the type into the pie-box of jumbled letters', ok: true, after: 'A thousand letters rattle into the box, and the newsbook is gone for good.' },
            { text: 'Throw a cloth over the press', after: 'A cloth over a press is the first thing a searcher lifts.' }
          ] },
        { text: 'The Latin grammar the shop prints by day lies half set in the next frame.',
          options: [
            { text: 'Slide it onto the press bed in place of the newsbook', ok: true, after: 'Now the press stands ready for honest work, as it should be at any hour.' },
            { text: 'Hide it too', after: 'A printing shop with nothing on its press at midnight looks guiltier than one with something.' }
          ] },
        { text: 'The ink balls, the leather pads for inking the type, are wet and black. So are your hands.',
          plain: 'Inky hands would show you had been printing. Lye is a strong cleaning liquid that stings the skin.',
          options: [
            { text: 'Drop the balls in the soaking tub and scrub your hands in the lye', ok: true, after: 'Lye stings, but your hands come up nearly clean.' },
            { text: 'Wipe your hands on your gown', after: 'Now your scholar\'s gown is striped with fresh ink.' }
          ] },
        { text: 'The lamp. The Proctor\'s men can see light under the door, so they know someone is here.',
          options: [
            { text: 'Leave it burning, open a grammar, and sit down to read', ok: true, after: 'A sizar reading late by his friend\'s lamp. What could be more natural?' },
            { text: 'Blow it out and hide under the bench', after: 'They saw the light go out. Now they know you are hiding.' }
          ] }
      ],
      winText: 'Will lifts the bar. The Proctor and two of his men push in with lanterns and stare round the room: a press set with Latin grammar, a stack of clean paper, a sizar yawning over his grammar. The Proctor turns over a few sheets, sniffs the air, and goes away again with a warning to keep scholars\' hours. When the door shuts, Will slides down the wall and laughs until he cries.',
      loseText: 'The bar gives. The Proctor holds up a wet newsbook sheet in the lantern-light and reads the headline aloud. The journeyman is fined, Will\'s master docks his wages for a month, and you are summoned before your tutor and gated in college for a week. The press is silent for a week. Then it starts again.',
      endPlain: {
        win: 'The Proctor\'s men search the room but find only a schoolbook on the press, clean paper, and a sizar (a poor student who pays his way by serving others) yawning over his book. The Proctor warns you to keep scholars\' hours (be back in college at night, as the rules say) and leaves. Will is so relieved he laughs until he cries.',
        lose: 'The Proctor finds a wet newsbook page. The journeyman is fined, Will loses a month\'s pay, and you are "gated": not allowed to leave college for a week. A week later, the secret printing starts again.'
      },
      onWin: { flags: ['raidHidden'], stats: { courage: 1 },
        journal: [{ type: 'event', title: 'The Proctor\'s raid', text: 'When the Proctor\'s men came to Will\'s press by night, you hid the unlicensed newsbook in time.' }] },
      onLose: { flags: ['raidCaught'],
        journal: [{ type: 'event', title: 'The Proctor\'s raid', text: 'The Proctor\'s men found the unlicensed newsbook at Will\'s press. The journeyman was fined, Will\'s master docked his wages, and you were confined to college for a week.' }] }
    },

    /* On the town route, in c1_courier. */
    chase_courier: {
      type: 'chase',
      title: 'Through the lanes of Cambridge',
      kicker: 'Chase',
      intro: 'He has a start on you, and he knows these lanes. Every moment you must choose, and quickly: read what the lane tells you.',
      introPlain: 'The man you are chasing got a head start, and he knows these narrow streets ("lanes") well. Every few seconds you must choose what to do next. Look for clues in what you see and hear.',
      seconds: 7,
      courageBonus: { need: 3, seconds: 2 },
      startGap: 3,
      loseAt: 5,
      timeoutText: 'You hesitate, and he gains on you.',
      steps: [
        { text: 'He darts round the corner of the churchyard. The lane forks. On the left, a cottage door is swinging slowly shut. On the right, pigeons are still clattering up off the cobbles.',
          options: [
            { text: 'Left, after the swinging door', after: 'Only a housewife going in with her washing. She shuts the door in your face, and you double back.' },
            { text: 'Right, where the pigeons flew up', ok: true, after: 'Something sent them up in a hurry. You catch the flick of his cloak at the far end.' }
          ] },
        { text: 'Halfway down the slope he kicks over a stack of empty barrels, and they come bounding down at you along the dip in the middle of the lane, where the gutter runs.',
          options: [
            { text: 'Jump them as they come', after: 'You clear one, and the next bounces high and takes your legs from under you.' },
            { text: 'Flatten yourself against the wall', ok: true, after: 'The barrels thunder past down the gutter, and you are off again at once.' },
            { text: 'Duck into the doorway on your right', after: 'The doorway is barely a foot deep. A barrel cracks against your shin on its way past.' }
          ] },
        { text: 'He ducks into a crowded inn. Through the window you see him shouldering through the taproom toward the back. Beside the inn, a carriage arch leads into the stable yard, and beyond it you can see washing on a line, moving in the wind.',
          options: [
            { text: 'Push in after him through the taproom', after: 'A drinker spills his ale down you and wants to argue about it.' },
            { text: 'Wait at the front door in case he doubles back', after: 'He does not. Somewhere behind the inn, a door bangs.' },
            { text: 'Run through the carriage arch', ok: true, after: 'Washing moving in the wind means the yard is open at the far end. You burst out into the back lane, and he is closer than before.' }
          ] },
        { text: 'At the river he leaps into a flat-bottomed fen boat tied at the bank and pushes off. It drifts downstream toward a footbridge fifty yards away.',
          plain: 'A fen boat is a flat boat used on the shallow rivers and marshes around Cambridge. Downstream means the way the river flows.',
          options: [
            { text: 'Run for the footbridge and meet him there', ok: true, after: 'You reach the bridge before the boat does, and he has to scramble ashore below you.' },
            { text: 'Untie the boat moored beside it and pole after him', after: 'The knot is wet and tight, and by the time it gives he is well away.' },
            { text: 'Wade out and catch his boat before the current takes it', after: 'The bank drops away under you, and you are up to your waist in cold water while the boat drifts on.' }
          ] },
        { text: 'He scrambles over a college wall. There is a gate with a light in the porter\'s lodge beside it, and a stretch of wall where thick old ivy grows over stones that jut out like steps.',
          options: [
            { text: 'Shout for the porter to open the gate', after: 'The porter takes his time, and then cannot find the right key.' },
            { text: 'Climb where the ivy grows', ok: true, after: 'The old stones hold, and you drop into the garden close behind him.' },
            { text: 'Run round to the college\'s main gate', after: 'It is a long way round, and he is not waiting for you.' }
          ] },
        { text: 'The garden is dark. On your left, behind a yew hedge, something clinks once and stops. On your right, footsteps crunch slowly along the gravel path toward the chapel.',
          options: [
            { text: 'Follow the footsteps on the gravel', after: 'Only the chapel clerk, locking up for the night. He stares at you.' },
            { text: 'Stand still and listen', after: 'You hear a latch click somewhere ahead. He has moved on.' },
            { text: 'Go round the yew hedge', ok: true, after: 'A running man does not walk slowly on gravel. A man hiding with a bag of silver cannot keep it from clinking. There he is.' }
          ] },
        { text: 'He breaks from cover and runs for the river gate, keeping to the gravel path that curves round the lawn. The grass is grey with dew.',
          options: [
            { text: 'Keep to the path, where the footing is sure', after: 'You keep to his heels, but you gain nothing.' },
            { text: 'Cut straight across the lawn to head him off', ok: true, after: 'Your feet slide on the wet grass, but the straight line is shorter than his curve.' }
          ] }
      ],
      winText: 'You catch him by the collar under the lantern at the river gate. He is no older than Will, and shaking. "It\'s not mine," he gasps. "The Bursar gave it me. Four cups and a salt. I was only to take it to a man on the road."',
      loseText: 'He slips through the river gate and slams it behind him, and by the time you have it open there is nothing but the sound of hooves on the road out of town.',
      endPlain: {
        win: 'You catch him. He is only a frightened young servant. He says the silver is not his: the Bursar (the college officer in charge of its money) gave it to him to carry to a man on the road. "A salt" is a fancy silver dish for holding salt at the table.',
        lose: 'He gets through the gate by the river and shuts it behind him. By the time you open it, he has ridden away on a horse.'
      },
      onWin: { flags: ['caughtCourier'], stats: { courage: 1 } },
      onLose: { flags: ['courierEscaped'],
        journal: [{ type: 'event', title: 'The chase', text: 'You chased a college servant carrying silver through the lanes of Cambridge, but he escaped over the river.' }] }
    }
  };

  root.ACTIONS = ACTIONS;
  root.ACTION_SAY = SAY;
  root.ACTION_SAY_PLAIN = SAY_PLAIN;
})(typeof window !== 'undefined' ? window : globalThis);
