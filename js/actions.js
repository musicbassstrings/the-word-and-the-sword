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

  const ACTIONS = {
    /* Training, in c1_spring: every route passes through it. */
    bout_pryor: {
      type: 'bout',
      title: 'A bout with Sergeant Pryor',
      kicker: 'Training bout: ash staves',
      intro: '"Show me what you remember. Watch my body, not my staff: it will tell you what is coming. A big swing is slow, so thrust the moment he lifts. A thrust is quick, so ward it, then answer. If I wait, knock my staff aside and go in, or take your breath."',
      opponent: { name: 'Sergeant Pryor', short: 'Pryor', hp: 8 },
      playerHp: 4,
      honesty: 1,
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
            { text: 'Leave them: they are only news', after: 'News printed without licence is still a crime.' }
          ] },
        { text: 'The forme, the iron frame of set type for the newsbook, is still locked on the bed of the press. Any printer can read type backwards at a glance.',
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
      seconds: 7,
      courageBonus: { need: 3, seconds: 2 },
      startGap: 3,
      loseAt: 5,
      timeoutText: 'You hesitate, and he gains on you.',
      steps: [
        { text: 'He darts round the corner of the churchyard. The lane forks: to the left, boots slap on the cobbles; to the right there is only silence.',
          options: [
            { text: 'Go left', ok: true, after: 'You follow the sound of his boots.' },
            { text: 'Go right', after: 'Silence, and a dead end. You double back.' }
          ] },
        { text: 'Halfway down the slope he kicks over a stack of empty barrels, and they come bounding down at you.',
          options: [
            { text: 'Flatten yourself against the wall', ok: true, after: 'The barrels thunder past, and you are off again at once.' },
            { text: 'Jump over them', after: 'You clear one, and the next takes your legs from under you.' },
            { text: 'Stop and wait', after: 'You wait for the last barrel to go by. So does he: from the far end of the lane.' }
          ] },
        { text: 'He ducks into the door of a crowded inn. A moment later you hear the back door bang. Beside the inn, an open yard runs straight through to the back lane.',
          options: [
            { text: 'Run through the open yard', ok: true, after: 'You burst out of the yard into the back lane, and he is closer than before.' },
            { text: 'Push through the crowded taproom', after: 'A drinker spills his ale down you and wants to argue about it.' }
          ] },
        { text: 'At the river he leaps into a flat-bottomed fen boat tied at the bank and pushes off. It drifts downstream toward a footbridge fifty yards away.',
          options: [
            { text: 'Run for the footbridge and meet him there', ok: true, after: 'You reach the bridge before the boat does, and he has to scramble ashore below you.' },
            { text: 'Untie another boat', after: 'The knot is wet and tight, and by the time it gives he is well away.' },
            { text: 'Jump for his boat', after: 'You land in the river. It is cold, and not deep, and a bargeman on the bank laughs till he has to sit down.' }
          ] },
        { text: 'He scrambles over a college wall. There is a locked gate, and a stretch of wall where old ivy hides stones jutting out like steps.',
          options: [
            { text: 'Climb where the ivy grows', ok: true, after: 'The old stones hold, and you drop into the garden close behind him.' },
            { text: 'Rattle the gate and shout for the porter', after: 'Nobody comes.' }
          ] },
        { text: 'The garden is dark. On your left, behind a yew hedge, something clinks like silver in a bag. On your right a cat streaks across the lawn.',
          options: [
            { text: 'The yew hedge', ok: true, after: 'You go round the hedge, and there he is.' },
            { text: 'Follow the cat', after: 'The cat is innocent.' }
          ] },
        { text: 'He breaks from cover and runs for the river gate. It is low, and the arch is hung with a lantern.',
          options: [
            { text: 'Cut across the lawn to head him off', ok: true, after: 'You go straight across the grass while he runs round by the path.' },
            { text: 'Follow him round the path', after: 'You keep to his heels, but you gain nothing.' }
          ] }
      ],
      winText: 'You catch him by the collar under the lantern at the river gate. He is no older than Will, and shaking. "It\'s not mine," he gasps. "The Bursar gave it me. Four cups and a salt. I was only to take it to a man on the road."',
      loseText: 'He slips through the river gate and slams it behind him, and by the time you have it open there is nothing but the sound of hooves on the road out of town.',
      onWin: { flags: ['caughtCourier'], stats: { courage: 1 } },
      onLose: { flags: ['courierEscaped'],
        journal: [{ type: 'event', title: 'The chase', text: 'You chased a college servant carrying silver through the lanes of Cambridge, but he escaped over the river.' }] }
    }
  };

  root.ACTIONS = ACTIONS;
  root.ACTION_SAY = SAY;
})(typeof window !== 'undefined' ? window : globalThis);
