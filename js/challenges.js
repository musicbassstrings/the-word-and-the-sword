/* Challenges: hands-on HEMA practice and knowledge quizzes.
   One of each per chapter (see docs/CHALLENGES.md for the plan).

   HEMA lessons are taken from period English fight books, as collected in the
   hema-instructor library (Documents\Creating Agents\hema-instructor\sources):
   - George Silver, Paradoxes of Defence (1599) and Brief Instructions (c. 1605),
     modernised by Steve Hick: sources/quarterstaff/silver-paradoxes-and-brief-instructions.txt
   - Joseph Swetnam, The Schoole of the Noble and Worthy Science of Defence (1617):
     sources/quarterstaff/swetnam-schoole-of-defence-1617.txt
   Quotations are copied exactly from those files; line numbers are given.
   Silver line used: 399 (true fight), the lesson's one quotation.
   Lessons were reviewed by the hema-instructor agent, then rewritten for beginners by the
   educator agent (December 2026): one short quotation per lesson, no other mention of
   authors or books, and plain steps a first-timer can follow (see docs/CHALLENGES.md).

   Quiz questions are read live from the "History RPG Game Questions" Google Sheet
   (see js/sheet.js). */
(function (root) {
  'use strict';

  root.CHALLENGES = {

    /* ---------------- Chapter 1: HEMA ---------------- */

    hema_c1_true_times: {
      type: 'hema',
      chapter: 1,
      title: 'Hand first, foot last',
      master: 'English fencing of around 1600, adapted for solo practice at home',
      tradition: 'English',
      intro: 'Sergeant Pryor plants his staff on the green. "Most men step first and strike after, and they are slow," he says. "Move your hands first. Add your body, and then your feet, only when the enemy is too far to reach. Learn it on the staff and it will serve you with the pike." Now it is your turn to try his drill.',
      quotes: [
        { text: 'The true fights be these: whatsoever is done with the hand before the foot or feet is true fight.',
          who: 'George Silver, 1599', cite: 'silver-paradoxes-and-brief-instructions.txt:399',
          plain: '"The true fights" means the right ways to fight. The sentence means: any attack where your hand moves before your foot is the right way to fight. (It was written in 1599, so the English is old-fashioned.)' }
      ],
      introPlain: 'Sergeant Pryor (an invented character, who trains the town\'s part-time soldiers) says most people step forward first and attack after, and that is slow. Instead, move your hands first. Lean your body in, and then step, only if the other person is too far away to reach. A pike was a very long spear that soldiers carried in battle; the same drill works with it. Now you try his drill.',
      equipment: 'A broom handle, a length of dowel or a walking stick (this is your staff). A cushion propped up at about the height of your face, on a sofa back or a chair, as your target. A small piece of masking tape to mark the floor. A clear space about three big steps long. You practise alone; no partner is needed.',
      safety: [
        'Tell a grown-up before you start.',
        'Clear the space. Hold the stick out at arm\'s length and turn slowly in a circle: it must not touch anything. Look up too. Keep away from lamps, ceiling lights, fans, windows, people and pets.',
        'Wear shoes that grip, or go barefoot on a floor that is not slippery. Never practise in socks.',
        'Hold the stick firmly with both hands so it cannot fly out. Look behind you before every step back.',
        'Thrust only at the cushion. Touch it gently; do not hit it. Never point the stick at a person or an animal, even in fun.',
        'Go slowly. Stop if anything hurts.',
        'Never practise this against a partner. That needs a fencing teacher, masks and gloves.'
      ],
      steps: [
        { title: 'Warm up',
          text: 'Roll your shoulders backwards 10 times. Gently turn your head left and right 5 times. Do 10 slow squats.' },
        { title: 'Take the ready position', figures: ['stance_top', 'guard_side'],
          text: 'Fencers call this position a guard. Face the cushion. Put your left foot forward and your right foot back, about two of your shoe-lengths apart. Point your front toes at the cushion and turn your back foot out a little. Bend both knees slightly. Hold the back end of the stick in your right hand, beside your right hip. Hold the stick with your left hand about a shoulder-width further up. Point the tip at the middle of the cushion and look at the cushion, not at the stick. Hold still for 10 slow breaths. Done right: you can rock gently forward and back without lifting either foot. (Left-handed? Swap left and right everywhere.)' },
        { title: 'Hands only (close target)', figures: ['hands_only'],
          text: 'A thrust means pushing the tip of the stick straight forward. From the ready position, push both hands forward until your arms are nearly straight, with your elbows not locked. Move your feet until the tip just touches the cushion when your arms are out. Put the tape beside your front toe. Then pull your hands back to the ready position. Do this 10 times, slowly. Done right: the tip touches the cushion gently, and your feet and body did not move.' },
        { title: 'Hands, then body (a little farther)', figures: ['hands_body'],
          text: 'Step back one shoe-length from the tape. Push your hands forward first. Then, while your hands are still moving, lean your body forward by bending your front knee, until the tip touches. Your feet stay where they are. Come back to the ready position. Do this 10 times. Done right: your hands start before your knee bends.' },
        { title: 'Hands, body, then foot (farther still)', figures: ['full_thrust'],
          text: 'Step back one more shoe-length (two shoe-lengths from the tape). Push your hands forward, lean your body, then slide your front foot forward a short way, keeping it low, so the tip touches. Say "hand, body, foot" out loud as you go. Then slide your foot back and come back to the ready position. Moving back out of reach is always part of the move. Do this 10 times.' },
        { title: 'Wrong way, then right way', figures: ['wrong_right'],
          text: 'Do it the wrong way 3 times: step first, then push the stick. Notice that your step warns the cushion the stick is coming. Now do it the right way 10 more times at a steady speed: hand, body, foot. Done right: the tip starts moving before your front foot lifts. Ask a grown-up to watch, or film yourself on a phone and check.' }
      ],
      faults: [
        'Pulling the stick back before you thrust. It warns your opponent what you are about to do. Push straight from where your hands are.',
        'Stepping before the tip moves.',
        'Leaning so far that you wobble or cannot get back.',
        'Stamping your front foot. Slide it, low and quiet.',
        'Standing with stiff, straight knees.',
        'Looking at the stick instead of the cushion.',
        'Forgetting to come back to the ready position after each thrust.'
      ],
      principle: 'Your hands are the fastest part of you, and your feet are the slowest. If your foot moves first, your hands have to wait for it, so the whole attack is slow and easy to see. So use only as much movement as the distance needs: hands alone when the target is close, hands and body when it is a little farther, and hands, body and foot only when you must.',
      check: [
        { q: 'You are in the ready position and you see an opening. Which part of you starts moving first?',
          options: ['Your hands, pushing the tip straight forward', 'Your front foot, so the step carries the stick in', 'Your body, leaning in to put weight behind it', 'Your hands, pulling the stick back to gather power'], answer: 0,
          explain: 'The hands go first, straight from where they are, because they are the fastest part of you. Pulling back first warns him what is coming; stepping or leaning first makes you slow.' },
        { q: 'The cushion is one shoe-length beyond where your hands alone can reach. What do you do?',
          options: ['Push your hands, then bend your front knee to lean in; your feet stay put', 'Slide your front foot forward, then push your hands', 'Push your hands, lean, and step as well, to be sure', 'Lean in first, then push your hands'], answer: 0,
          explain: 'Use only as much movement as the distance needs. One shoe-length farther needs hands and body, not a step. Stepping when you do not need to makes you slower and leaves you closer to him.' },
        { q: 'The cushion is two shoe-lengths too far for your hands alone. In what order do you move?',
          options: ['Hands, then body, then front foot', 'Front foot, then body, then hands', 'Hands and front foot together, then body', 'Body, then hands, then front foot'], answer: 0,
          explain: 'Hand, body, foot: the tip is already on its way before your foot moves, so it arrives sooner and gives less warning.' },
        { q: 'Your tip has just touched the cushion. What is the next part of the move?',
          options: ['Come back out of reach to the ready position', 'Stay forward, ready to thrust again at once', 'Step in closer to make sure of it', 'Let the tip drop and rest your arms'], answer: 0,
          explain: 'Moving back out of reach is always part of the move. A man who stays forward after his thrust is standing where the other man can answer him.' }
      ],
      passMark: 3,
      onPass: { stats: { courage: 1 }, flags: ['hema_true_times', 'hema1_passed'],
        journal: [{ key: 'hema_c1', replace: true, type: 'training', title: 'Practised: hand first, foot last',
          text: 'You practised Sergeant Pryor\'s staff drill: your hands move first, and you add your body and then your feet only when the target is farther away. A thrust that starts with the hands arrives before the other man can react. The drill comes from English fencing of around 1600; practising alone against a cushion is the game\'s way of making it safe at home. (Sergeant Pryor is an invented character.)' }] },
      onFail: { flags: ['hema1_tried'],
        journal: [{ key: 'hema_c1', type: 'training', title: 'Practised: hand first, foot last',
          text: 'You practised Sergeant Pryor\'s staff drill. Remember: hands first, then body, then foot, and add body and foot only when the target is too far for your hands alone. You can try again from the Menu (Practice and quizzes).' }] },
      onSkip: {}
    },

    /* ---------------- Chapter 1: knowledge ---------------- */
    quiz_c1: {
      type: 'quiz',
      chapter: 1,
      title: 'Your tutor\'s examination',
      intro: 'Before you may keep your place at Emmanuel, your tutor examines you in Scripture and history. A sizar who cannot answer does not stay long.',
      // Five questions: one verse learned in the story, two chapter-history items
      // from js/review.js, then one from each tab of the family question sheet.
      storyVerses: 1,
      review: 2,
      tabs: ['Scripture Memory', 'History'],
      perTab: 1,
      allowMisses: 1,
      // Used only if the sheet cannot be reached and nothing is cached.
      fallback: {
        'History': [
          { question: 'In what year did William Tyndale\'s printed English New Testament appear?', answer: '1526' },
          { question: 'In what year was the Geneva Bible first published?', answer: '1560' },
          { question: 'At what 1604 conference did John Reynolds ask for a new translation of the Bible?', answer: 'The Hampton Court Conference' },
          { question: 'On what date did Charles I raise his standard at Nottingham?', answer: '22 August 1642' },
          { question: 'Which court, used to punish Puritan writers, did Parliament abolish in 1641?', answer: 'The Court of Star Chamber' },
          { question: 'Who was the chief author of the Book of Common Prayer?', answer: 'Thomas Cranmer' }
        ]
      },
      // No stat: knowledge is counted under "What you have learned", not as a virtue.
      onPass: { flags: ['passedExam1'],
        journal: [{ key: 'quiz_c1', replace: true, type: 'training', title: 'Passed your tutor\'s examination', text: 'You answered your tutor well in Scripture and history.' }] },
      onFail: { flags: ['triedExam1'],
        journal: [{ key: 'quiz_c1', type: 'training', title: 'Your tutor\'s examination', text: 'Your tutor sent you away to study harder. You may try again from the Menu (Practice and quizzes); the journal entries marked History hold the answers.' }] },
      onSkip: { flags: ['skippedExam1'] }
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
