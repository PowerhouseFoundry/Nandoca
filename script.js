const sections = {
  say: {
    chip: 'What Should I Say?',
    title: 'What Should I Say?',
    intro: 'Choose professional lines to use with customers during service.',
    options: ['What do you want?', 'Hi, welcome. How can I help?', 'Sit over there.', 'I do not know.'],
    correct: 1
  },
  problems: {
    chip: 'Customer Problems',
    title: 'Customer Problems',
    intro: 'Learn calm, safe responses when customers have a problem.',
    options: ['Ignore it', 'Say it is not your fault', 'Listen, apologise, solve, tell a manager if needed', 'Walk away'],
    correct: 2
  },
  menu: {
    chip: 'Menu Knowledge',
    title: 'Menu Knowledge',
    intro: 'Practise mains, sides, drinks, spice levels and safe allergy responses.',
    options: ['Chips are a side', 'Extra hot is mild', 'Allergy checks are not important', 'A drink is a main meal'],
    correct: 0
  },
  skills: {
    chip: 'Build Your Skills',
    title: 'Build Your Skills',
    intro: 'Watch the video, practise the skill, then mark it as mastered.',
    options: ['Watch', 'Practise', 'Master'],
    correct: 0
  }
};



const sayScenarios = [
  {
    stage: 'Welcome',
    scene: 'Booking at the host desk',
    image: 'assets/say/say01-booking-welcome.png',
    customerLine: 'Hi, we have a table booked.',
    prompt: 'What should you say first?',
    bestLine: 'Welcome. What name is the booking under?',
    responses: [
      {
        text: 'Welcome. What name is the booking under?',
        tone: { friendly: true, helpful: true, professional: true, safe: true },
        feedback: 'Great choice. It is warm, professional and helps you check the booking straight away.',
        correct: true
      },
      {
        text: 'Just wait there and someone will come.',
        tone: { friendly: false, helpful: false, professional: false, safe: true },
        feedback: 'Too vague. The customer needs a proper welcome and you still need the booking name.'
      },
      {
        text: 'Go and find your own table.',
        tone: { friendly: false, helpful: false, professional: false, safe: false },
        feedback: 'Not appropriate. The host should welcome the customer and manage the seating.'
      }
    ]
  },
  {
    stage: 'Welcome',
    scene: 'Walk-in customer',
    image: 'assets/say/say02-no-booking-table.png',
    customerLine: 'We have not booked. Can we still eat here?',
    prompt: 'What should you say next?',
    bestLine: 'Of course. How many people is the table for?',
    responses: [
      {
        text: 'Of course. How many people is the table for?',
        tone: { friendly: true, helpful: true, professional: true, safe: true },
        feedback: 'Correct. You need the group size before you can offer the right table.',
        correct: true
      },
      {
        text: 'Maybe. Sit anywhere you want.',
        tone: { friendly: false, helpful: false, professional: false, safe: false },
        feedback: 'Too loose. You should still manage the table properly and check the group size first.'
      },
      {
        text: 'You should have booked online.',
        tone: { friendly: false, helpful: false, professional: false, safe: true },
        feedback: 'This sounds dismissive and is not helpful customer service.'
      }
    ]
  },
  {
    stage: 'Seating',
    scene: 'Customer is new to Nando\'s',
    image: 'assets/say/say03-new-to-nandos.png',
    customerLine: 'I have never been here before.',
    prompt: 'Choose the best reply.',
    bestLine: 'No problem. I can help with the menu and explain the spice levels.',
    responses: [
      {
        text: 'No problem. I can help with the menu and explain the spice levels.',
        tone: { friendly: true, helpful: true, professional: true, safe: true },
        feedback: 'Exactly right. New customers may need help with the menu and spice choices.',
        correct: true
      },
      {
        text: 'Everything is on the menu, just read it.',
        tone: { friendly: false, helpful: false, professional: false, safe: true },
        feedback: 'This is not very welcoming. The customer has asked for support.'
      },
      {
        text: 'You should ask another customer to explain it.',
        tone: { friendly: false, helpful: false, professional: false, safe: false },
        feedback: 'Not suitable. Supporting the customer is part of the role.'
      }
    ]
  },
  {
    stage: 'Seating',
    scene: 'Allergy support',
    image: 'assets/say/say04-allergy-support.png',
    customerLine: 'I have a nut allergy.',
    prompt: 'What should you say?',
    bestLine: 'Thank you for telling me. I will get a manager to support with your order.',
    responses: [
      {
        text: 'Thank you for telling me. I will get a manager to support with your order.',
        tone: { friendly: true, helpful: true, professional: true, safe: true },
        feedback: 'Correct. Allergy information must be taken seriously and managed safely.',
        correct: true
      },
      {
        text: 'That should be fine, most dishes are probably okay.',
        tone: { friendly: true, helpful: false, professional: false, safe: false },
        feedback: 'Unsafe. Never guess about allergies.'
      },
      {
        text: 'Order first and tell the kitchen later.',
        tone: { friendly: false, helpful: false, professional: false, safe: false },
        feedback: 'Not safe. Allergy support should happen before the order is taken.'
      }
    ]
  },
  {
    stage: 'Food order',
    scene: 'Taking the order',
    image: 'assets/say/say05-read-back-order.png',
    customerLine: 'Can I have a Chicken Butterfly with chips please?',
    prompt: 'What is the best service line?',
    bestLine: 'Thank you. Let me read that back to double check it is correct.',
    responses: [
      {
        text: 'Thank you. Let me read that back to double check it is correct.',
        tone: { friendly: true, helpful: true, professional: true, safe: true },
        feedback: 'Correct. Reading the order back helps prevent mistakes.',
        correct: true
      },
      {
        text: 'Fine. I think I heard enough.',
        tone: { friendly: false, helpful: false, professional: false, safe: false },
        feedback: 'Too casual and risky. Orders should be checked properly.'
      },
      {
        text: 'You can change it later if it is wrong.',
        tone: { friendly: false, helpful: false, professional: false, safe: false },
        feedback: 'This is poor service. It is better to check the order now.'
      }
    ]
  },
  {
    stage: 'Serve food',
    scene: 'Food arrives at the table',
    image: 'assets/say/say06-serve-food-help.png',
    customerLine: 'Thank you.',
    prompt: 'What should you say after serving the food?',
    bestLine: 'You are welcome. Is there anything else I can get for you?',
    responses: [
      {
        text: 'You are welcome. Is there anything else I can get for you?',
        tone: { friendly: true, helpful: true, professional: true, safe: true },
        feedback: 'Great. This shows attentive service and gives the customer a chance to ask for anything else.',
        correct: true
      },
      {
        text: 'That is everything, bye.',
        tone: { friendly: false, helpful: false, professional: false, safe: true },
        feedback: 'Too abrupt. The customer may still need sauces, cutlery or extra drinks.'
      },
      {
        text: 'If you need anything, wave at someone.',
        tone: { friendly: false, helpful: false, professional: false, safe: true },
        feedback: 'Not the best service line. It is better to check what they need in the moment.'
      }
    ]
  },
  {
    stage: 'Check back',
    scene: 'Checking on the meal',
    image: 'assets/say/say07-check-back.png',
    customerLine: 'We have started eating.',
    prompt: 'What should you ask after a few minutes?',
    bestLine: 'Is everything alright with your food?',
    responses: [
      {
        text: 'Is everything alright with your food?',
        tone: { friendly: true, helpful: true, professional: true, safe: true },
        feedback: 'Correct. This is the right check-back question for this stage of the journey.',
        correct: true
      },
      {
        text: 'Do you want the bill now?',
        tone: { friendly: false, helpful: false, professional: false, safe: true },
        feedback: 'Too early. The customer is still eating.'
      },
      {
        text: 'You seem fine, so I will leave you.',
        tone: { friendly: false, helpful: false, professional: false, safe: true },
        feedback: 'You still need to do the check-back and make sure the food is okay.'
      }
    ]
  },
  {
    stage: 'End of meal',
    scene: 'Feedback form',
    image: 'assets/say/say08-end-of-meal-feedback.png',
    customerLine: 'We have finished, thank you.',
    prompt: 'Choose the best next line.',
    bestLine: 'How was everything today? Here is our feedback form if you would like to share your visit.',
    responses: [
      {
        text: 'How was everything today? Here is our feedback form if you would like to share your visit.',
        tone: { friendly: true, helpful: true, professional: true, safe: true },
        feedback: 'Excellent. It checks the customer experience and introduces the feedback form clearly.',
        correct: true
      },
      {
        text: 'Leave the form on the table and walk away.',
        tone: { friendly: false, helpful: false, professional: false, safe: true },
        feedback: 'Not ideal. The feedback form should be explained politely.'
      },
      {
        text: 'If you did not like it, tell the manager yourself.',
        tone: { friendly: false, helpful: false, professional: false, safe: false },
        feedback: 'This sounds rude and unprofessional.'
      }
    ]
  }
];

const sayPhraseCards = [
  { title: 'Welcome', line: 'Welcome. What name is the booking under?' },
  { title: 'Walk-ins', line: 'Of course. How many people is the table for?' },
  { title: 'New customers', line: 'I can help with the menu and explain the spice levels.' },
  { title: 'Allergies', line: 'Thank you for telling me. I will get a manager to support with your order.' },
  { title: 'Order check', line: 'Let me read that back to double check it is correct.' },
  { title: 'Serve food', line: 'Is there anything else I can get for you?' },
  { title: 'Check back', line: 'Is everything alright with your food?' },
  { title: 'Feedback', line: 'How was everything today?' }
];


const problemScenarios = [
  {
    stage: 'Food problem',
    scene: 'Cold food',
    image: 'assets/problems/problem01-cold-food.png',
    customerLine: 'Sorry, my food is cold.',
    prompt: 'What should you do?',
    bestAction: 'Apologise, take it seriously, and get the food replaced or checked by the kitchen/manager.',
    fixSteps: ['Listen', 'Apologise', 'Take action', 'Update the customer'],
    responses: [
      { text: 'I am sorry about that. I will get this sorted for you now.', correct: true, feedback: 'Correct. Stay calm, apologise, and take action straight away.' },
      { text: 'It was hot when it left the kitchen.', feedback: 'This sounds defensive. The customer needs help, not blame.' },
      { text: 'You can keep eating it if you want.', feedback: 'Not suitable. The problem needs to be fixed properly.' }
    ]
  },
  {
    stage: 'Order problem',
    scene: 'Wrong item',
    image: 'assets/problems/problem02-wrong-order.png',
    customerLine: 'This is not what I ordered.',
    prompt: 'Choose the safest action.',
    bestAction: 'Check the order calmly and get the correct item sorted.',
    fixSteps: ['Listen', 'Check order', 'Apologise', 'Fix it'],
    responses: [
      { text: 'I am sorry. Let me check the order and get this corrected for you.', correct: true, feedback: 'Correct. You are calm, helpful and ready to fix the mistake.' },
      { text: 'Are you sure you ordered something else?', feedback: 'This can sound like you are blaming the customer.' },
      { text: 'Just eat this one instead.', feedback: 'Not acceptable. The customer should receive the correct order.' }
    ]
  },
  {
    stage: 'Waiting problem',
    scene: 'Long wait',
    image: 'assets/problems/problem03-long-wait.png',
    customerLine: 'We have been waiting a long time for our food.',
    prompt: 'What should you say?',
    bestAction: 'Apologise and check the order status with the kitchen or manager.',
    fixSteps: ['Apologise', 'Check status', 'Give update', 'Keep calm'],
    responses: [
      { text: 'I am sorry for the wait. I will check what is happening with your order.', correct: true, feedback: 'Correct. Acknowledge the wait and take action.' },
      { text: 'Everyone is waiting, so you will have to be patient.', feedback: 'This is not friendly or helpful.' },
      { text: 'I do not know where your food is.', feedback: 'If you do not know, check and update the customer.' }
    ]
  },
  {
    stage: 'Safety problem',
    scene: 'Allergy concern',
    image: 'assets/problems/problem04-allergy-concern.png',
    customerLine: 'I told someone about my allergy, but I am not sure this is safe.',
    prompt: 'What should happen next?',
    bestAction: 'Stop and get a manager. Do not guess about allergies.',
    fixSteps: ['Stop', 'Reassure', 'Get manager', 'Do not guess'],
    responses: [
      { text: 'Thank you for telling me. Please do not eat it yet. I will get a manager now.', correct: true, feedback: 'Correct. Allergy concerns must be treated seriously and safely.' },
      { text: 'It should be fine, I think.', feedback: 'Unsafe. Never guess with allergies.' },
      { text: 'Try a small bit and see.', feedback: 'Dangerous. Do not ask someone to test food if they have an allergy concern.' }
    ]
  },
  {
    stage: 'Safety problem',
    scene: 'Spill on the floor',
    image: 'assets/problems/problem05-spill.png',
    customerLine: 'There is a drink spilled on the floor.',
    prompt: 'What is the right action?',
    bestAction: 'Warn people, clean it up safely, and use a wet floor sign.',
    fixSteps: ['Warn people', 'Get help', 'Clean safely', 'Use sign'],
    responses: [
      { text: 'Thank you. I will make that safe straight away.', correct: true, feedback: 'Correct. A spill is a safety risk and must be dealt with quickly.' },
      { text: 'Someone else will probably clean it later.', feedback: 'Unsafe. Spills need action straight away.' },
      { text: 'Just walk around it.', feedback: 'Not safe. Other people may slip.' }
    ]
  },
  {
    stage: 'Difficult customer',
    scene: 'Angry customer',
    image: 'assets/problems/problem06-angry-customer.png',
    customerLine: 'This is not good enough. I want to complain.',
    prompt: 'How should you respond?',
    bestAction: 'Stay calm, listen, apologise and get a manager if needed.',
    fixSteps: ['Stay calm', 'Listen', 'Apologise', 'Get manager'],
    responses: [
      { text: 'I am sorry you feel that way. I will listen and get a manager to help.', correct: true, feedback: 'Correct. Stay calm and do not argue.' },
      { text: 'There is no need to be rude.', feedback: 'This can make the situation worse.' },
      { text: 'That is not my problem.', feedback: 'Not professional. Staff should help the customer get support.' }
    ]
  },
  {
    stage: 'Table support',
    scene: 'Missing cutlery',
    image: 'assets/problems/problem07-missing-cutlery.png',
    customerLine: 'We do not have any cutlery or sauces.',
    prompt: 'What should you do?',
    bestAction: 'Tell the customer where to find them or bring them if support is needed.',
    fixSteps: ['Acknowledge', 'Explain clearly', 'Offer help', 'Check back'],
    responses: [
      { text: 'No problem. Sauces and cutlery are just over there, or I can help you get them.', correct: true, feedback: 'Correct. This is clear and helpful.' },
      { text: 'They are somewhere over there.', feedback: 'Too vague. Give clear directions or help.' },
      { text: 'You should have got them earlier.', feedback: 'This blames the customer and is not helpful.' }
    ]
  },
  {
    stage: 'Cleanliness',
    scene: 'Dirty table',
    image: 'assets/problems/problem08-dirty-table.png',
    customerLine: 'This table has not been cleaned properly.',
    prompt: 'Choose the best response.',
    bestAction: 'Apologise and clean or move the customer to a clean table.',
    fixSteps: ['Apologise', 'Clean table', 'Offer help', 'Check customer is happy'],
    responses: [
      { text: 'I am sorry about that. I will clean it now or move you to a clean table.', correct: true, feedback: 'Correct. A clean table is part of good service.' },
      { text: 'It looks clean enough to me.', feedback: 'This dismisses the customer’s concern.' },
      { text: 'You can wipe it yourself if you want.', feedback: 'Not acceptable. Staff should solve the issue.' }
    ]
  }
];

const spotQuestions = [
  {
    image: 'assets/spot/spot01-personal-space.png',
    title: 'Personal space',
    question: 'What should the waiter improve?',
    options: [
      'Stand further back and give the customer more personal space.',
      'Move the menu so the customer can read it more clearly.',
      'Write the order down after the customer has finished speaking.',
      'Stand at the end of the table instead of the side.'
    ],
    correct: 0,
    feedback: 'Correct. Give customers enough space so they feel comfortable. Stand close enough to hear, but not too close.'
  },
  {
    image: 'assets/spot/spot02-miserable.png',
    title: 'Body language',
    question: 'What is the main service problem?',
    options: [
      'The waiter looks unhappy and has closed body language while taking the order.',
      'The waiter should move the menu away from the customer.',
      'The customer should not point at the menu when ordering.',
      'The table number is too close to the sauces.'
    ],
    correct: 0,
    feedback: 'Correct. A waiter should look calm, friendly and helpful when taking an order.'
  },
  {
    image: 'assets/spot/spot03-waiting-to-order.png',
    title: 'Noticing customers',
    question: 'What should the waiter do next?',
    options: [
      'Notice the customer raising her hand and offer help.',
      'Take the empty glasses back to the kitchen first.',
      'Turn around and speak to the table behind him.',
      'Put the tray down before walking through the restaurant.'
    ],
    correct: 0,
    feedback: 'Correct. Look around the restaurant and notice when customers need help.'
  },
  {
    image: 'assets/spot/spot04-casual-uniform.png',
    title: 'Correct uniform',
    question: 'What is wrong with this service situation?',
    options: [
      'The server is not wearing clear work uniform and looks too casual.',
      'The server is placing the plate too close to the customer.',
      'The server should be carrying the plate with two hands.',
      'The server has not moved the drink before putting food down.'
    ],
    correct: 0,
    feedback: 'Correct. Staff should wear the correct work uniform so they look professional and easy to identify.'
  },
  {
    image: 'assets/spot/spot05-hair-not-tied.png',
    title: 'Hair safety',
    question: 'What is the food safety issue?',
    options: [
      'The waitress has long hair loose while serving food.',
      'The waitress is putting the food in the centre of the table.',
      'There are shared sides on the table.',
      'The waitress is smiling while serving.'
    ],
    correct: 0,
    feedback: 'Correct. Long hair should be tied back when serving food.'
  },
  {
    image: 'assets/spot/spot06-glass-rim.png',
    title: 'Serving drinks safely',
    question: 'What is the hygiene mistake?',
    options: [
      'The waiter is touching the rim of the customer’s glass.',
      'The drink has been served before the food is finished.',
      'The waiter is standing too far from the table.',
      'The drink has been placed on the wrong side of the plate.'
    ],
    correct: 0,
    feedback: 'Correct. Do not touch the rim of a customer’s glass. Hold the glass lower down or use a tray.'
  },
  {
    image: 'assets/spot/spot07-reserved-table.png',
    title: 'Reserved table',
    question: 'What should have been checked first?',
    options: [
      'The table is marked reserved, so it should not be used without checking.',
      'The waiter should serve the drinks before putting food down.',
      'The sauces should be moved away from the edge of the table.',
      'The customers should be asked to move their glasses.'
    ],
    correct: 0,
    feedback: 'Correct. Check table signs before seating or serving customers.'
  },
  {
    image: 'assets/spot/spot08-taking-plate.png',
    title: 'Clearing plates',
    question: 'What is the clearing mistake?',
    options: [
      'The waiter is taking the plate before checking the customer has finished.',
      'The waiter is standing too close to the table number.',
      'The waiter should remove the sauces before clearing plates.',
      'The customer should put the fork down before speaking.'
    ],
    correct: 0,
    feedback: 'Correct. Always ask, “Have you finished with this?” before taking a plate.'
  },
  {
    image: 'assets/spot/spot09-spill.png',
    title: 'Spill safety',
    question: 'What is the safety problem?',
    options: [
      'The spill on the floor has not been dealt with safely.',
      'The waiter is walking away from a table too quickly.',
      'The customers have left glasses on the table.',
      'The walkway is too close to the seating area.'
    ],
    correct: 0,
    feedback: 'Correct. A spill should be dealt with straight away. Warn people, clean it up and use a wet floor sign.'
  },
  {
    image: 'assets/spot/spot10-hand-near-food.png',
    title: 'Serving food safely',
    question: 'What is the serving mistake?',
    options: [
      'The waiter’s hand is too close to the food on the plate.',
      'The waiter is serving the child before the adults.',
      'The waiter is not using a tray for the plate.',
      'The plate has been placed too close to the edge of the table.'
    ],
    correct: 0,
    feedback: 'Correct. Hold plates carefully by the edge and keep fingers away from the food.'
  }
];

const journeyLearnSteps = [
  {
    short: 'Welcome',
    title: '1. Welcome',
    role: 'The Host',
    image: 'assets/journey/journey01-welcome.png',
    say: ['“Welcome to Nando\'s!”', '“Do you have a booking with us today?”'],
    actions: [
      'Welcome the customer to the restaurant and give them a warm welcome.',
      'If YES, ask for the name on the booking.',
      'If NO, ask how many people the table will be for.',
      'A waiter then comes to the host area to take them to the table.'
    ],
    remember: 'Start friendly and confidently so the customer feels looked after straight away.'
  },
  {
    short: 'Seating',
    title: '2. Seating',
    role: 'The Host',
    image: 'assets/journey/journey02-seated.png',
    say: ['“This table is ready for you.”', '“Have you been to Nando\'s before?”'],
    actions: [
      'Offer a table based on group size or let them choose if it is quiet.',
      'Offer one menu per person and ask if they are new to Nando\'s or have been before.',
      'If they are new, see if they need help with the menu and spice levels.',
      'Ask about allergies.',
      'Tell them where the sauces and cutlery are.',
      'Put the Barci stick in the table caddy and do not lean over the customer to do this.'
    ],
    remember: 'This is the stage where the Barci stick goes onto the table.'
  },
  {
    short: 'Drinks order',
    title: '3A. Take Drinks Order',
    role: 'Nandoca',
    image: 'assets/journey/journey07-drinks-station.png',
    say: ['“Can I get you any drinks?”', '“The drinks station is just over there and you can help yourselves.”'],
    actions: [
      'Take the customer\'s drinks order.',
      'Serve drinks and/or glasses if needed.',
      'Let the customer know where the drinks station is and that they can help themselves.'
    ],
    remember: 'Keep the explanation simple and make sure the customer knows where to go.'
  },
  {
    short: 'Food order',
    title: '3B. Place Food Order',
    role: 'Nandoca',
    image: 'assets/journey/journey06-take-order.png',
    say: ['“Are you ready to order?”', '“Let me read that back to double check.”'],
    actions: [
      'Take the order clearly and calmly.',
      'Read the order back to double check it is correct.',
      'Make sure any allergy information has already been dealt with properly.'
    ],
    remember: 'Double-checking the order helps avoid mistakes.'
  },
  {
    short: 'Serve food',
    title: '4A. The Good Stuff',
    role: 'Nandoca',
    image: 'assets/journey/journey09-serve-food.png',
    say: ['“Here is your food.”', '“Is there anything else I can get for you?”'],
    actions: [
      'Serve the food safely.',
      'Ask if they need anything else, such as glasses, sauce or cutlery.'
    ],
    remember: 'Food should be served safely and politely.'
  },
  {
    short: 'Food check',
    title: '4B. The Good Stuff (Food Check)',
    role: 'Nandoca',
    image: 'assets/journey/journey10-check-back.png',
    say: ['“Is everything alright with your food?”'],
    actions: [
      'After no more than 5 minutes, check that everything is alright with the food.',
      'Take the Barci stick away after this check.'
    ],
    remember: 'This is the point when the Barci stick is removed.'
  },
  {
    short: 'End of meal',
    title: '5. End of Meal',
    role: 'Nandoca',
    image: 'assets/journey/journey13-feedback.png',
    say: ['“How was everything?”', '“Here is our feedback form.”'],
    actions: [
      'Check with the customer how everything was and if you can get them anything else.',
      'Clear the table.',
      'Bring the feedback form and explain what it is.'
    ],
    remember: 'Finish the visit well and leave the customer with a positive final impression.'
  }
];

const journeyOrderCards = journeyLearnSteps.map((step) => step.short);

const homeView = document.getElementById('homeView');
const sectionView = document.getElementById('sectionView');
const sectionChip = document.getElementById('sectionChip');
const sectionTitle = document.getElementById('sectionTitle');
const sectionIntro = document.getElementById('sectionIntro');
const sectionDemo = document.getElementById('sectionDemo');
const backButton = document.getElementById('backButton');
const appShell = document.getElementById('appShell');
const signinView = document.getElementById('signinView');
const signInButton = document.getElementById('signInButton');
const heroHomeButton = document.getElementById('heroHomeButton');

let currentSpotIndex = 0;
let currentSpotScore = 0;
let currentSayIndex = 0;
let currentSayScore = 0;
let sayLocked = false;
let currentProblemIndex = 0;
let currentProblemScore = 0;
let problemLocked = false;
let answerLocked = false;
let orderProgress = 0;
let orderAttempts = 0;
let currentJourneyDetailIndex = 0;
let menuSprintMode = 'practice';
let menuSprintRounds = [];
let currentMenuRound = 0;
let menuSprintScore = 0;
let menuSprintStreak = 0;
let menuSprintMistakes = 0;
let menuSprintTimeLeft = 0;
let menuSprintTimer = null;
let menuAnswerRevealed = false;
let menuRoundMarked = false;

function shuffleArray(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function shuffleOptions(question) {
  return shuffleArray(question.options.map((text, index) => ({ text, originalIndex: index })));
}

function speakText(text) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = 0.9;
  utterance.pitch = 1;
  window.speechSynthesis.speak(utterance);
}

function showSignIn() {
  signinView.classList.add('active-view');
  signinView.classList.remove('hidden');
  appShell.classList.add('hidden');
  window.scrollTo({ top: 0, behavior: 'auto' });
}

function signIn() {
  signinView.classList.remove('active-view');
  signinView.classList.add('hidden');
  appShell.classList.remove('hidden');
  showHome();
}

function showPanel() {
  appShell.classList.add('activity-open');
  homeView.classList.remove('active-view');
  sectionView.classList.add('active-view');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}


function ensureFloatingProgressButton() {
  let button = document.getElementById('floatingProgressButton');
  const home = document.getElementById('homeView');
  if (!home) return;
  if (!button) {
    button = document.createElement('button');
    button.id = 'floatingProgressButton';
    button.className = 'floating-progress-button';
    button.type = 'button';
    button.innerHTML = '<span>Progress</span>';
    button.addEventListener('click', openProgress);
    home.prepend(button);
  }
}

function showHome() {
  sectionView.classList.remove('spot-page');
  appShell.classList.remove('activity-open');
  sectionView.classList.remove('active-view');
  homeView.classList.add('active-view');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function openSection(key) {
  sectionView.classList.remove('spot-page');
  if (key === 'spot') {
    startSpotActivity();
    return;
  }
  if (key === 'journey') {
    openJourneyMenu();
    return;
  }
  if (key === 'say') {
    openSayHub();
    return;
  }
  if (key === 'problems') {
    openProblemHub();
    return;
  }
  if (key === 'progress') {
    openProgress();
    return;
  }
  if (key === 'skills') {
    openSkillsHub();
    return;
  }
  if (key === 'menu') {
    openMenuSprintHub();
    return;
  }

  const section = sections[key];
  if (!section) return;

  sectionChip.textContent = section.chip;
  sectionTitle.textContent = section.title;
  sectionIntro.textContent = section.intro;
  sectionDemo.innerHTML = section.options.map((option, index) => {
    const correctClass = index === section.correct ? ' correct' : '';
    return `<button class="demo-option${correctClass}" type="button">${option}</button>`;
  }).join('') + '<p class="coming-soon">This section will be developed next.</p>';

  showPanel();
}

function startSpotActivity() {
  sectionView.classList.add('spot-page');
  currentSpotIndex = 0;
  currentSpotScore = 0;
  answerLocked = false;
  sectionChip.textContent = 'Activity 1';
  renderSpotQuestion();
  showPanel();
}

function renderSpotQuestion() {
  const question = spotQuestions[currentSpotIndex];
  const progressText = `Question ${currentSpotIndex + 1} of ${spotQuestions.length}`;
  const percent = Math.round((currentSpotIndex / spotQuestions.length) * 100);
  const choices = shuffleOptions(question);
  answerLocked = false;

  sectionTitle.textContent = 'Spot the Mistake';
  sectionIntro.textContent = 'Look at the scene and choose the best answer.';
  sectionDemo.innerHTML = `
    <div class="quiz-card spot-redesign-card">
      <div class="spot-topbar">
        <div>
          <span class="spot-eyebrow">Spot the Mistake</span>
          <h3>Look carefully</h3>
        </div>
        <div class="spot-stat-row">
          <span class="spot-stat"><small>Question</small><strong>${currentSpotIndex + 1}/${spotQuestions.length}</strong></span>
          <span class="spot-stat dark"><small>Score</small><strong>${currentSpotScore}</strong></span>
        </div>
      </div>

      <div class="spot-progress-dots" aria-label="Question progress">
        ${spotQuestions.map((_, index) => `<span class="${index < currentSpotIndex ? 'done' : index === currentSpotIndex ? 'active' : ''}"></span>`).join('')}
      </div>

      <div class="spot-photo-frame">
        <img class="spot-image" src="${question.image}" alt="Spot the mistake picture: ${question.title}">
      </div>

      <div class="spot-question-ribbon">${question.question}</div>

      <div class="answer-list spot-answer-list">
        ${choices.map((choice, index) => `
          <button class="answer-button spot-answer-button" type="button" data-original-index="${choice.originalIndex}">
            <span class="answer-letter">${String.fromCharCode(65 + index)}</span>
            <span>${choice.text}</span>
          </button>
        `).join('')}
      </div>

      <div class="spot-hint-card">
        <strong>Think carefully</strong>
        <span>Choose the answer that best matches the service mistake.</span>
      </div>

      <div class="feedback-box" id="feedbackBox" aria-live="polite"></div>
      <button class="next-question hidden" id="nextQuestionButton" type="button">Next question</button>
    </div>
  `;

  sectionDemo.querySelectorAll('.answer-button').forEach((button) => {
    button.addEventListener('click', () => chooseSpotAnswer(button));
  });
}

function chooseSpotAnswer(button) {
  if (answerLocked) return;
  answerLocked = true;

  const question = spotQuestions[currentSpotIndex];
  const selected = Number(button.dataset.originalIndex);
  const isCorrect = selected === question.correct;
  const feedbackBox = document.getElementById('feedbackBox');

  if (isCorrect) currentSpotScore += 1;

  sectionDemo.querySelectorAll('.answer-button').forEach((answer) => {
    answer.disabled = true;
    const answerIndex = Number(answer.dataset.originalIndex);
    if (answerIndex === question.correct) answer.classList.add('is-correct');
    if (answer === button && !isCorrect) answer.classList.add('is-wrong');
  });

  feedbackBox.className = `feedback-box ${isCorrect ? 'good' : 'try-again'}`;
  feedbackBox.innerHTML = `
    <strong>${isCorrect ? 'Correct' : 'Not quite'}</strong>
    <p>${isCorrect ? question.feedback : `The answer is: ${question.options[question.correct]} ${question.feedback}`}</p>
  `;

  const nextButton = document.getElementById('nextQuestionButton');
  nextButton.textContent = currentSpotIndex === spotQuestions.length - 1 ? 'See my score ›' : 'Next question ›';
  nextButton.classList.remove('hidden');
  nextButton.addEventListener('click', nextSpotQuestion, { once: true });
}

function nextSpotQuestion() {
  currentSpotIndex += 1;
  if (currentSpotIndex >= spotQuestions.length) {
    showSpotResults();
    return;
  }
  renderSpotQuestion();
}

function showSpotResults() {
  const score = currentSpotScore;
  const total = spotQuestions.length;
  const passed = score >= 8;
  localStorage.setItem('spotMistakeBestScore', String(Math.max(score, Number(localStorage.getItem('spotMistakeBestScore') || 0))));
  localStorage.setItem('spotMistakeLastScore', String(score));

  sectionChip.textContent = 'Complete';
  sectionTitle.textContent = 'Activity Complete';
  sectionIntro.textContent = 'Well done. You have finished Spot the Mistake.';
  sectionDemo.innerHTML = `
    <div class="result-card">
      <div class="result-score">${score}/${total}</div>
      <h3>${passed ? 'Ready for role-play' : 'Good effort'}</h3>
      <p>${passed ? 'You spotted most of the waiter mistakes. Keep using these skills on the restaurant floor.' : 'Try the activity again to build confidence spotting waiter mistakes.'}</p>
      <button class="primary-action" type="button" id="tryAgainButton">Try again</button>
      <button class="secondary-action" type="button" id="homeButton">Back to home</button>
    </div>
  `;
  document.getElementById('tryAgainButton').addEventListener('click', startSpotActivity);
  document.getElementById('homeButton').addEventListener('click', showHome);
}

function openJourneyMenu() {
  sectionChip.textContent = 'Activity 2';
  sectionTitle.textContent = 'Customer Journey';
  sectionIntro.textContent = '';

  sectionDemo.innerHTML = `
    <div class="journey-menu journey-menu-redesign">
      <section class="journey-redesign-hero">
        <div class="journey-redesign-copy">
          <span class="journey-redesign-kicker">Nandoca training</span>
          <h3>Learn the journey</h3>
          <p>Tap the map, learn each step, then practise putting the service journey in order.</p>
        </div>

        <div class="journey-redesign-preview">
          <img src="assets/journey/journey-reference-map.png" alt="Customer journey reference map">
        </div>
      </section>

      <button class="journey-main-action" type="button" id="openJourneyMapButton">
        <span class="journey-action-icon">⌁</span>
        <span>Open visual map</span>
      </button>

      <button class="journey-secondary-action" type="button" id="startOrderChallenge">
        <span class="journey-action-icon">1</span>
        <span>Practise the order</span>
      </button>

      <section class="journey-why-card">
        <div class="journey-flame-dot">🔥</div>
        <div>
          <h4>Why it matters</h4>
          <p>Great service feels calm, friendly and organised when every step happens in the right order.</p>
        </div>
      </section>
    </div>
  `;

  showPanel();
  document.getElementById('openJourneyMapButton').addEventListener('click', openJourneyMap);
  document.getElementById('startOrderChallenge').addEventListener('click', startJourneyOrderChallenge);
}

function openJourneyMap() {
  sectionChip.textContent = 'Learn';
  sectionTitle.textContent = 'Customer Journey Map';
  sectionIntro.textContent = 'Tap the numbered hotspots on the map to zoom in to each step.';

  const hotspotPositions = [
    { left: 14, top: 16 },
    { left: 77, top: 31 },
    { left: 13, top: 46 },
    { left: 77, top: 60 },
    { left: 14, top: 74 },
    { left: 77, top: 84 },
    { left: 13, top: 95 }
  ];

  const hotspotButtons = journeyLearnSteps.map((step, index) => `
    <button
      class="map-hotspot hotspot-${index + 1}"
      type="button"
      data-step-index="${index}"
      style="left:${hotspotPositions[index].left}%; top:${hotspotPositions[index].top}%;"
      aria-label="Open ${step.short}"
      title="${step.short}"
    >
      <span>${index + 1}</span>
    </button>
  `).join('');

  sectionDemo.innerHTML = `
    <div class="journey-map-screen">
      <div class="mini-flow map-flow-scroll">
        ${journeyLearnSteps.map((step) => `<span>${step.short}</span>`).join('')}
      </div>
      <div class="journey-image-map-card">
        <div class="journey-image-map">
          <img src="assets/journey/journey-visual-map.png" alt="Illustrated customer journey map showing the order of service">
          ${hotspotButtons}
        </div>
      </div>
      <div class="map-tip">Tap the numbered circles to open each step.</div>
      <div class="map-control-row">
        <button class="secondary-action" type="button" id="viewReferenceButton">View original journey</button>
        <button class="primary-action" type="button" id="goToOrderPracticeButton">Practise the order</button>
      </div>
    </div>
  `;

  sectionDemo.querySelectorAll('.map-hotspot').forEach((button) => {
    button.addEventListener('click', () => openJourneyDetail(Number(button.dataset.stepIndex)));
  });
  document.getElementById('viewReferenceButton').addEventListener('click', openJourneyReference);
  document.getElementById('goToOrderPracticeButton').addEventListener('click', startJourneyOrderChallenge);
  showPanel();
}

function openJourneyReference() {
  sectionChip.textContent = 'Reference';
  sectionTitle.textContent = 'Original Customer Journey';
  sectionIntro.textContent = 'Use this as the source information for the training section.';
  sectionDemo.innerHTML = `
    <div class="journey-detail-card reference-card">
      <img class="journey-detail-image reference-image" src="assets/journey/journey-reference-map.png" alt="Original customer journey map">
      <div class="map-control-row single">
        <button class="secondary-action" type="button" id="backToJourneyMap">Back to visual map</button>
      </div>
    </div>
  `;
  document.getElementById('backToJourneyMap').addEventListener('click', openJourneyMap);
}

const journeyBriefSteps = [
  {
    role: 'The host',
    title: 'Welcome',
    actions: ['Give a warm welcome.', 'Ask for the booking name.', 'Ask how many people are dining.', 'A waiter takes them to the table.'],
    say: ['Welcome to Nando\'s!', 'Do you have a booking with us today?'],
    remember: 'Start friendly and confident.'
  },
  {
    role: 'The host',
    title: 'Seating',
    actions: ['Choose the right table.', 'Give one menu per person.', 'Check if they need help.', 'Ask about allergies.', 'Place the Barci stick in the caddy.'],
    say: ['Have you been to Nando\'s before?', 'Do you have any allergies?'],
    remember: 'Put the Barci stick on the table when customers sit down.'
  },
  {
    role: 'Nandoca',
    title: 'Drinks order',
    actions: ['Take the drinks order.', 'Serve glasses if needed.', 'Show the drinks station.'],
    say: ['Can I get you any drinks?', 'The drinks station is over there.'],
    remember: 'Make it clear where customers can help themselves.'
  },
  {
    role: 'Nandoca',
    title: 'Food order',
    actions: ['Take the order calmly.', 'Read it back.', 'Check allergies are dealt with.'],
    say: ['Are you ready to order?', 'Let me read that back.'],
    remember: 'Reading back the order prevents mistakes.'
  },
  {
    role: 'Nandoca',
    title: 'Serve food',
    actions: ['Serve food safely.', 'Check if anything else is needed.'],
    say: ['Here is your food.', 'Is there anything else I can get for you?'],
    remember: 'Serve carefully and keep fingers away from food.'
  },
  {
    role: 'Nandoca',
    title: 'Check back',
    actions: ['Check after no more than 5 minutes.', 'Ask if the food is alright.', 'Take the Barci stick away.'],
    say: ['Is everything alright with your food?'],
    remember: 'Remove the Barci stick after the check-back.'
  },
  {
    role: 'Nandoca',
    title: 'End of meal',
    actions: ['Ask how everything was.', 'Clear the table.', 'Bring the feedback form.'],
    say: ['How was everything?', 'This is a quick feedback form.'],
    remember: 'Finish the visit with good service.'
  }
];

function openJourneyDetail(index) {
  currentJourneyDetailIndex = index;
  const step = journeyLearnSteps[index];
  const brief = journeyBriefSteps[index] || step;
  localStorage.setItem(`journeyStepViewed${index}`, 'yes');

  sectionChip.textContent = 'Learn';
  sectionTitle.textContent = 'Customer Journey';
  sectionIntro.textContent = '';
  sectionDemo.innerHTML = `
    <div class="journey-premium-screen">
      <div class="journey-tab-row">
        ${journeyLearnSteps.map((item, stepIndex) => `
          <button class="journey-tab ${stepIndex === index ? 'active' : ''}" type="button" data-step-index="${stepIndex}">
            <span>${stepIndex + 1}</span>${item.short}
          </button>
        `).join('')}
      </div>

      <article class="journey-premium-card">
        <img class="journey-premium-image" src="${step.image}" alt="${brief.title}">
        <div class="journey-premium-content">
          <span class="journey-role-pill">${brief.role}</span>
          <h3>${brief.title}</h3>
          <div class="journey-title-mark"></div>

          <div class="journey-info-block">
            <h4>What to do</h4>
            <div class="journey-action-list">
              ${brief.actions.map((item, actionIndex) => `
                <div class="journey-action-item">
                  <span>${actionIndex + 1}</span>
                  <p>${item}</p>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="journey-info-block journey-say-block">
            <h4>What to say</h4>
            <div class="journey-line-list">
              ${brief.say.map((line) => `<button type="button" class="journey-line">${line}<span>›</span></button>`).join('')}
            </div>
          </div>

          <div class="journey-reminder-card">
            <strong>Remember</strong>
            <span>${brief.remember}</span>
          </div>

          <div class="journey-button-row">
            <button class="secondary-action" type="button" id="journeyBackToMap">Back to map</button>
            ${index < journeyLearnSteps.length - 1 ? '<button class="primary-action" type="button" id="journeyNextStep">Next step</button>' : '<button class="primary-action" type="button" id="journeyFinishLearn">Practise order</button>'}
          </div>
        </div>
      </article>
    </div>
  `;

  sectionDemo.querySelectorAll('.journey-tab').forEach((button) => {
    button.addEventListener('click', () => openJourneyDetail(Number(button.dataset.stepIndex)));
  });
  document.getElementById('journeyBackToMap').addEventListener('click', openJourneyMap);
  const next = document.getElementById('journeyNextStep');
  const finish = document.getElementById('journeyFinishLearn');
  if (next) next.addEventListener('click', () => openJourneyDetail(index + 1));
  if (finish) finish.addEventListener('click', startJourneyOrderChallenge);
}

function startJourneyOrderChallenge() {
  orderProgress = 0;
  orderAttempts = 0;
  sectionChip.textContent = 'Practise';
  renderOrderChallenge();
  showPanel();
}

function renderOrderChallenge(message = '') {
  const remaining = journeyOrderCards
    .map((label, index) => ({ label, index }))
    .filter((item) => item.index >= orderProgress);

  const shuffled = shuffleArray(remaining).slice(0, 4);
  const correctItem = remaining[0];
  if (!shuffled.some((item) => item.index === correctItem.index)) {
    shuffled[Math.floor(Math.random() * shuffled.length)] = correctItem;
  }

  sectionTitle.textContent = 'Build the Journey';
  sectionIntro.textContent = 'Tap the next step in the correct order.';
  sectionDemo.innerHTML = `
    <div class="order-challenge-card">
      <div class="quiz-progress-row">
        <span class="quiz-pill">Step ${orderProgress + 1} of ${journeyOrderCards.length}</span>
        <span class="quiz-score">Mistakes: ${orderAttempts}</span>
      </div>
      <div class="progress-track" aria-hidden="true"><span style="width:${Math.round((orderProgress / journeyOrderCards.length) * 100)}%"></span></div>
      <img class="journey-image compact" src="${journeyLearnSteps[Math.min(orderProgress, journeyLearnSteps.length - 1)].image}" alt="Customer journey visual">
      <h3>What comes next?</h3>
      <div class="chosen-steps">
        ${journeyOrderCards.slice(0, orderProgress).map((label) => `<span>${label}</span>`).join('') || '<em>No steps chosen yet.</em>'}
      </div>
      <div class="order-card-grid">
        ${shuffled.map((item) => `<button class="order-card" type="button" data-order-index="${item.index}">${item.label}</button>`).join('')}
      </div>
      <div class="order-message ${message ? 'show' : ''}">${message}</div>
      <div class="map-control-row single">
        <button class="secondary-action" type="button" id="backJourneyMenuButton">Back to Customer Journey</button>
      </div>
    </div>
  `;
  sectionDemo.querySelectorAll('.order-card').forEach((button) => {
    button.addEventListener('click', () => chooseOrderStep(button));
  });
  document.getElementById('backJourneyMenuButton').addEventListener('click', openJourneyMenu);
}

function chooseOrderStep(button) {
  const selectedIndex = Number(button.dataset.orderIndex);
  if (selectedIndex === orderProgress) {
    orderProgress += 1;
    if (orderProgress >= journeyOrderCards.length) {
      showOrderResults();
      return;
    }
    renderOrderChallenge('Correct. Now choose the next step.');
  } else {
    orderAttempts += 1;
    renderOrderChallenge('Not quite. Think about what should happen before that step.');
  }
}

function showOrderResults() {
  const score = Math.max(0, journeyOrderCards.length - orderAttempts);
  localStorage.setItem('journeyOrderComplete', 'yes');
  localStorage.setItem('journeyOrderScore', String(score));
  sectionChip.textContent = 'Complete';
  sectionTitle.textContent = 'Journey Complete';
  sectionIntro.textContent = 'You have built the customer journey in order.';
  sectionDemo.innerHTML = `
    <div class="result-card">
      <div class="result-score">${score}/${journeyOrderCards.length}</div>
      <h3>Journey built</h3>
      <p>You put the steps in order, including placing the Barci stick at seating and removing it after the food check.</p>
      <button class="primary-action" type="button" id="orderAgainButton">Try again</button>
      <button class="secondary-action" type="button" id="journeyMapButton">Visual map</button>
      <button class="secondary-action" type="button" id="homeButton">Back to home</button>
    </div>
  `;
  document.getElementById('orderAgainButton').addEventListener('click', startJourneyOrderChallenge);
  document.getElementById('journeyMapButton').addEventListener('click', openJourneyMap);
  document.getElementById('homeButton').addEventListener('click', showHome);
}




function openSayHub() {
  sectionChip.textContent = 'Activity 3';
  sectionTitle.textContent = 'What Should I Say?';
  sectionIntro.textContent = 'Practise real customer lines and choose the most professional response.';
  sectionDemo.innerHTML = `
    <div class="say-hub-screen">
      <article class="say-hero-card">
        <div class="say-hero-copy">
          <span class="say-kicker">Conversation trainer</span>
          <h3>Build confident customer language</h3>
          <p>See the customer moment, choose the best line, and then practise saying it out loud.</p>
          <div class="say-chip-row">
            <span>8 customer moments</span>
            <span>Instant feedback</span>
            <span>Say it out loud</span>
          </div>
        </div>
        <img src="assets/say/say03-new-to-nandos.png" alt="Customer service training scene">
      </article>

      <div class="say-hub-actions">
        <button class="primary-action" type="button" id="startSayTrainerButton">Start conversation trainer</button>
        <button class="secondary-action" type="button" id="openSayPhraseBankButton">Key phrases</button>
      </div>
    </div>
  `;
  showPanel();
  document.getElementById('startSayTrainerButton').addEventListener('click', startSayTrainer);
  document.getElementById('openSayPhraseBankButton').addEventListener('click', openSayPhraseBank);
}

function openSayPhraseBank() {
  sectionChip.textContent = 'Learn';
  sectionTitle.textContent = 'Key phrases';
  sectionIntro.textContent = 'Tap a phrase to hear it out loud.';
  sectionDemo.innerHTML = `
    <div class="say-phrase-screen">
      <div class="say-phrase-grid">
        ${sayPhraseCards.map((item, index) => `
          <button class="say-phrase-card" type="button" data-say-phrase="${item.line.replace(/"/g, '&quot;')}">
            <span class="say-phrase-count">${index + 1}</span>
            <strong>${item.title}</strong>
            <p>${item.line}</p>
            <span class="say-phrase-listen">Tap to listen</span>
          </button>
        `).join('')}
      </div>
      <div class="map-control-row single">
        <button class="secondary-action" type="button" id="backToSayHubButton">Back</button>
      </div>
    </div>
  `;
  showPanel();
  sectionDemo.querySelectorAll('.say-phrase-card').forEach((button) => {
    button.addEventListener('click', () => speakText(button.dataset.sayPhrase));
  });
  document.getElementById('backToSayHubButton').addEventListener('click', openSayHub);
}

function startSayTrainer() {
  currentSayIndex = 0;
  currentSayScore = 0;
  sayLocked = false;
  renderSayScenario();
  showPanel();
}

function renderSayScenario() {
  const scenario = sayScenarios[currentSayIndex];
  const choices = shuffleArray(scenario.responses.map((response, index) => ({ ...response, originalIndex: index })));
  sayLocked = false;
  sectionChip.textContent = 'Activity 3';
  sectionTitle.textContent = 'What Should I Say?';
  sectionIntro.textContent = 'Choose the best reply for the customer moment.';
  sectionDemo.innerHTML = `
    <div class="say-trainer-screen">
      <div class="say-topbar">
        <div>
          <span class="spot-eyebrow">${scenario.stage}</span>
          <h3>${scenario.scene}</h3>
        </div>
        <div class="spot-stat-row">
          <span class="spot-stat"><small>Scenario</small><strong>${currentSayIndex + 1}/${sayScenarios.length}</strong></span>
          <span class="spot-stat dark"><small>Score</small><strong>${currentSayScore}</strong></span>
        </div>
      </div>

      <div class="spot-progress-dots say-progress-dots" aria-hidden="true">
        ${sayScenarios.map((_, index) => `<span class="${index < currentSayIndex ? 'done' : index === currentSayIndex ? 'active' : ''}"></span>`).join('')}
      </div>

      <div class="say-scene-card">
        <img class="say-scene-image" src="${scenario.image}" alt="${scenario.scene}">
        <div class="say-scene-copy">
          <span class="say-scene-pill">Customer says</span>
          <div class="say-bubble customer">${scenario.customerLine}</div>
          <p class="say-prompt">${scenario.prompt}</p>
        </div>
      </div>

      <div class="say-response-list">
        ${choices.map((choice, index) => `
          <button class="say-response-button" type="button" data-original-index="${choice.originalIndex}">
            <span class="say-response-letter">${String.fromCharCode(65 + index)}</span>
            <span class="say-response-text">${choice.text}</span>
          </button>
        `).join('')}
      </div>

      <div class="feedback-box say-feedback-box" id="sayFeedbackBox" aria-live="polite"></div>
      <div class="say-practice-box hidden" id="sayPracticeBox">
        <div class="say-practice-header">
          <span>Now say it out loud</span>
          <strong>Best line</strong>
        </div>
        <div class="say-bubble best" id="sayBestLine">${scenario.bestLine}</div>
        <div class="say-tone-grid" id="sayToneGrid"></div>
        <div class="say-practice-actions">
          <button class="secondary-action" type="button" id="sayListenButton">Listen</button>
          <button class="primary-action" type="button" id="sayNextButton">${currentSayIndex === sayScenarios.length - 1 ? 'See my score' : 'Next scenario'}</button>
        </div>
      </div>
    </div>
  `;

  sectionDemo.querySelectorAll('.say-response-button').forEach((button) => {
    button.addEventListener('click', () => chooseSayResponse(button));
  });
}

function renderToneGrid(tone) {
  const labels = [
    ['friendly', 'Friendly'],
    ['helpful', 'Helpful'],
    ['professional', 'Professional'],
    ['safe', 'Safe']
  ];
  return labels.map(([key, label]) => `
    <div class="say-tone-item ${tone[key] ? 'good' : 'bad'}">
      <strong>${label}</strong>
      <span>${tone[key] ? 'Yes' : 'Needs work'}</span>
    </div>
  `).join('');
}

function chooseSayResponse(button) {
  if (sayLocked) return;
  sayLocked = true;
  const scenario = sayScenarios[currentSayIndex];
  const selectedIndex = Number(button.dataset.originalIndex);
  const selectedResponse = scenario.responses[selectedIndex];
  const correctResponse = scenario.responses.find((item) => item.correct);
  const isCorrect = !!selectedResponse.correct;
  if (isCorrect) currentSayScore += 1;

  sectionDemo.querySelectorAll('.say-response-button').forEach((answer) => {
    answer.disabled = true;
    const originalIndex = Number(answer.dataset.originalIndex);
    const response = scenario.responses[originalIndex];
    if (response.correct) answer.classList.add('is-correct');
    if (answer === button && !isCorrect) answer.classList.add('is-wrong');
  });

  const feedbackBox = document.getElementById('sayFeedbackBox');
  feedbackBox.className = `feedback-box say-feedback-box ${isCorrect ? 'good' : 'try-again'}`;
  feedbackBox.innerHTML = `
    <strong>${isCorrect ? 'Great choice' : 'Better line available'}</strong>
    <p>${selectedResponse.feedback}</p>
  `;

  const practiceBox = document.getElementById('sayPracticeBox');
  const bestLine = document.getElementById('sayBestLine');
  const toneGrid = document.getElementById('sayToneGrid');
  practiceBox.classList.remove('hidden');
  bestLine.textContent = correctResponse.text;
  toneGrid.innerHTML = renderToneGrid(selectedResponse.tone || correctResponse.tone);

  document.getElementById('sayListenButton').addEventListener('click', () => speakText(correctResponse.text));
  document.getElementById('sayNextButton').addEventListener('click', nextSayScenario, { once: true });
}

function nextSayScenario() {
  currentSayIndex += 1;
  if (currentSayIndex >= sayScenarios.length) {
    showSayResults();
    return;
  }
  renderSayScenario();
}

function showSayResults() {
  const total = sayScenarios.length;
  const score = currentSayScore;
  localStorage.setItem('sayTrainerBestScore', String(Math.max(score, Number(localStorage.getItem('sayTrainerBestScore') || 0))));
  localStorage.setItem('sayTrainerLastScore', String(score));
  sectionChip.textContent = 'Complete';
  sectionTitle.textContent = 'Conversation trainer complete';
  sectionIntro.textContent = 'You have finished What Should I Say?';
  sectionDemo.innerHTML = `
    <div class="result-card">
      <div class="result-score">${score}/${total}</div>
      <h3>${score >= total - 1 ? 'Great customer language' : 'Good effort'}</h3>
      <p>${score >= total - 1 ? 'You chose professional customer lines and showed strong service language.' : 'Try the conversation trainer again to build even more confidence with customer language.'}</p>
      <button class="primary-action" type="button" id="sayTryAgainButton">Try again</button>
      <button class="secondary-action" type="button" id="sayKeyPhrasesButton">Key phrases</button>
      <button class="secondary-action" type="button" id="sayHomeButton">Back to home</button>
    </div>
  `;
  document.getElementById('sayTryAgainButton').addEventListener('click', startSayTrainer);
  document.getElementById('sayKeyPhrasesButton').addEventListener('click', openSayPhraseBank);
  document.getElementById('sayHomeButton').addEventListener('click', showHome);
}


function openProblemHub() {
  sectionChip.textContent = 'Activity 4';
  sectionTitle.textContent = 'Customer Problems';
  sectionIntro.textContent = 'Practise what to do when something goes wrong.';
  sectionDemo.innerHTML = `
    <div class="problem-hub-screen">
      <article class="problem-hero-card">
        <img src="assets/problems/problem01-cold-food.png" alt="Customer problem training scene">
        <div class="problem-hero-copy">
          <span class="say-kicker">Fix the problem</span>
          <h3>Listen. Apologise. Act.</h3>
          <p>Choose the safest and most professional response to common restaurant problems.</p>
        </div>
      </article>
      <div class="problem-rule-grid">
        <div><strong>1</strong><span>Listen carefully</span></div>
        <div><strong>2</strong><span>Say sorry</span></div>
        <div><strong>3</strong><span>Fix or get help</span></div>
      </div>
      <button class="primary-action" type="button" id="startProblemButton">Start problem solver</button>
    </div>
  `;
  showPanel();
  document.getElementById('startProblemButton').addEventListener('click', startProblemTrainer);
}

function startProblemTrainer() {
  currentProblemIndex = 0;
  currentProblemScore = 0;
  problemLocked = false;
  renderProblemScenario();
  showPanel();
}

function renderProblemScenario() {
  const scenario = problemScenarios[currentProblemIndex];
  const choices = shuffleArray(scenario.responses.map((response, index) => ({ ...response, originalIndex: index })));
  problemLocked = false;
  sectionChip.textContent = 'Activity 4';
  sectionTitle.textContent = 'Customer Problems';
  sectionIntro.textContent = 'Choose the best action and learn the fix steps.';
  sectionDemo.innerHTML = `
    <div class="problem-trainer-screen">
      <div class="say-topbar">
        <div>
          <span class="spot-eyebrow">${scenario.stage}</span>
          <h3>${scenario.scene}</h3>
        </div>
        <div class="spot-stat-row">
          <span class="spot-stat"><small>Problem</small><strong>${currentProblemIndex + 1}/${problemScenarios.length}</strong></span>
          <span class="spot-stat dark"><small>Score</small><strong>${currentProblemScore}</strong></span>
        </div>
      </div>

      <div class="spot-progress-dots say-progress-dots" aria-hidden="true">
        ${problemScenarios.map((_, index) => `<span class="${index < currentProblemIndex ? 'done' : index === currentProblemIndex ? 'active' : ''}"></span>`).join('')}
      </div>

      <div class="problem-scene-card">
        <img class="say-scene-image" src="${scenario.image}" alt="${scenario.scene}">
        <div class="say-scene-copy">
          <span class="say-scene-pill">Customer problem</span>
          <div class="say-bubble customer">${scenario.customerLine}</div>
          <p class="say-prompt">${scenario.prompt}</p>
        </div>
      </div>

      <div class="say-response-list">
        ${choices.map((choice, index) => `
          <button class="say-response-button problem-response-button" type="button" data-original-index="${choice.originalIndex}">
            <span class="say-response-letter">${String.fromCharCode(65 + index)}</span>
            <span class="say-response-text">${choice.text}</span>
          </button>
        `).join('')}
      </div>

      <div class="feedback-box say-feedback-box" id="problemFeedbackBox" aria-live="polite"></div>
      <div class="problem-fix-box hidden" id="problemFixBox">
        <div class="say-practice-header">
          <span>Best action</span>
          <strong>Fix steps</strong>
        </div>
        <div class="say-bubble best" id="problemBestAction">${scenario.bestAction}</div>
        <div class="problem-step-row">
          ${scenario.fixSteps.map((step, index) => `<div class="problem-step"><strong>${index + 1}</strong><span>${step}</span></div>`).join('')}
        </div>
        <div class="say-practice-actions">
          <button class="secondary-action" type="button" id="problemListenButton">Listen</button>
          <button class="primary-action" type="button" id="problemNextButton">${currentProblemIndex === problemScenarios.length - 1 ? 'See my score' : 'Next problem'}</button>
        </div>
      </div>
    </div>
  `;
  sectionDemo.querySelectorAll('.problem-response-button').forEach((button) => {
    button.addEventListener('click', () => chooseProblemResponse(button));
  });
}

function chooseProblemResponse(button) {
  if (problemLocked) return;
  problemLocked = true;
  const scenario = problemScenarios[currentProblemIndex];
  const selectedIndex = Number(button.dataset.originalIndex);
  const selectedResponse = scenario.responses[selectedIndex];
  const correctResponse = scenario.responses.find((item) => item.correct);
  const isCorrect = !!selectedResponse.correct;
  if (isCorrect) currentProblemScore += 1;

  sectionDemo.querySelectorAll('.problem-response-button').forEach((answer) => {
    answer.disabled = true;
    const originalIndex = Number(answer.dataset.originalIndex);
    const response = scenario.responses[originalIndex];
    if (response.correct) answer.classList.add('is-correct');
    if (answer === button && !isCorrect) answer.classList.add('is-wrong');
  });

  const feedbackBox = document.getElementById('problemFeedbackBox');
  feedbackBox.className = `feedback-box say-feedback-box ${isCorrect ? 'good' : 'try-again'}`;
  feedbackBox.innerHTML = `
    <strong>${isCorrect ? 'Good problem solving' : 'Try a safer response'}</strong>
    <p>${selectedResponse.feedback}</p>
  `;

  const fixBox = document.getElementById('problemFixBox');
  fixBox.classList.remove('hidden');
  document.getElementById('problemBestAction').textContent = correctResponse.text;
  document.getElementById('problemListenButton').addEventListener('click', () => speakText(correctResponse.text));
  document.getElementById('problemNextButton').addEventListener('click', nextProblemScenario, { once: true });
}

function nextProblemScenario() {
  currentProblemIndex += 1;
  if (currentProblemIndex >= problemScenarios.length) {
    showProblemResults();
    return;
  }
  renderProblemScenario();
}

function showProblemResults() {
  const total = problemScenarios.length;
  const score = currentProblemScore;
  localStorage.setItem('problemBestScore', String(Math.max(score, Number(localStorage.getItem('problemBestScore') || 0))));
  localStorage.setItem('problemLastScore', String(score));
  sectionChip.textContent = 'Complete';
  sectionTitle.textContent = 'Problem solver complete';
  sectionIntro.textContent = 'You have finished Customer Problems.';
  sectionDemo.innerHTML = `
    <div class="result-card">
      <div class="result-score">${score}/${total}</div>
      <h3>${score >= total - 1 ? 'Strong problem solver' : 'Good effort'}</h3>
      <p>${score >= total - 1 ? 'You chose safe, professional responses to customer problems.' : 'Try again to build confidence dealing with customer problems.'}</p>
      <button class="primary-action" type="button" id="problemTryAgainButton">Try again</button>
      <button class="secondary-action" type="button" id="problemHomeButton">Back to home</button>
    </div>
  `;
  document.getElementById('problemTryAgainButton').addEventListener('click', startProblemTrainer);
  document.getElementById('problemHomeButton').addEventListener('click', showHome);
}

const menuChallenges = [
  {
    level: 'Easy find',
    speech: 'Hi, can I have Halloumi Sticks and Dip please?',
    hint: 'A starter order.',
    time: 40,
    targets: ['Halloumi Sticks and Dip']
  },
  {
    level: 'Main plus spice',
    speech: 'Can I have 3 Chicken Wings, Lemon and Herb please?',
    hint: 'One chicken item and one spice level.',
    time: 45,
    targets: ['3 Chicken Wings', 'Lemon and Herb']
  },
  {
    level: 'Burger order',
    speech: 'Can I have a Sunset Burger, Medium please?',
    hint: 'A burger and a spice level.',
    time: 45,
    targets: ['Sunset Burger', 'Medium']
  },
  {
    level: 'Sides too',
    speech: 'Can I have a Chicken Butterfly, Medium, with Chips and Garlic Bread please?',
    hint: 'A main, a spice and two sides.',
    time: 55,
    targets: ['Chicken Butterfly', 'Medium', 'Chips', 'Garlic Bread']
  },
  {
    level: 'Pitta meal',
    speech: 'Can I have a Fino Pitta, Lemon and Herb, with Spicy Rice and Coleslaw please?',
    hint: 'Watch out for the two different sides.',
    time: 55,
    targets: ['Fino Pitta', 'Lemon and Herb', 'Spicy Rice', 'Coleslaw']
  },
  {
    level: 'Add an extra',
    speech: 'Can I have a Double Chicken, Hot, with Chips and Spicy Rice, and add Grilled Halloumi Cheese please?',
    hint: 'There is an extra add-on in this order.',
    time: 60,
    targets: ['Double Chicken', 'Hot', 'Chips', 'Spicy Rice', 'Grilled Halloumi Cheese']
  },
  {
    level: 'Salad build',
    speech: 'Can I have a Mediterranean Salad with Grilled Halloumi Cheese and half Avocado please?',
    hint: 'A salad plus two extras.',
    time: 50,
    targets: ['Mediterranean Salad', 'Grilled Halloumi Cheese', 'Half Avocado']
  },
  {
    level: 'Drinks order',
    speech: 'Can I have one Sagres and one Cloudy Lemonade please?',
    hint: 'Two drinks together.',
    time: 40,
    targets: ['Sagres', 'Cloudy Lemonade']
  }
];


const menuChallengeVideos = [
  {
    title: 'Challenge Order 1',
    video: 'assets/videos/order1-placeholder.mp4',
    fallbackOrder: 'Customer order video 1',
    targets: [
      '5 Chicken Wings',
      'Double Chicken Wrap',
      'Spicy Rice',
      'Medium spice'
    ]
  },
  {
    title: 'Challenge Order 2',
    video: 'assets/videos/order2-placeholder.mp4',
    fallbackOrder: 'Customer order video 2',
    targets: [
      'Full Platter',
      '2 Large Sides',
      'Salted Chips',
      'Mac & Cheese',
      'Extra Hot spice'
    ]
  },
  {
    title: 'Challenge Order 3',
    video: 'assets/videos/order3-placeholder.mp4',
    fallbackOrder: 'Customer order video 3',
    targets: [
      'Grilled Chicken Pitta',
      'Charred Corn',
      'Coleslaw',
      'Medium spice'
    ]
  },
  {
    title: 'Challenge Order 4',
    video: 'assets/videos/order4-placeholder.mp4',
    fallbackOrder: 'Customer order video 4',
    targets: [
      'Butterfly Chicken',
      'Summer Grains',
      'Garlic Bread',
      'Extra Beanie Patty',
      'Medium spice'
    ]
  },
  {
    title: 'Challenge Order 5',
    video: 'assets/videos/order5-placeholder.mp4',
    fallbackOrder: 'Customer order video 5',
    targets: [
      'Sunset Burger',
      'Extra Hot spice',
      'Charred Corn',
      'Tenderstem Broccoli',
      'Grilled Pineapple'
    ]
  }
];


const skillVideos = [
  {
    key: 'plates',
    title: 'Stack 3 plates',
    shortTitle: '3 plates',
    video: 'assets/videos/skill-stack-3-plates-placeholder.mp4',
    intro: 'Watch how to stack and carry three plates safely.',
    steps: ['Watch the video', 'Practise with empty plates', 'Try with staff checking', 'Mark as mastered']
  },
  {
    key: 'tray',
    title: 'Balance a tray',
    shortTitle: 'Tray',
    video: 'assets/videos/skill-balance-tray-placeholder.mp4',
    intro: 'Watch how to balance a tray before moving around the restaurant.',
    steps: ['Watch the video', 'Practise standing still', 'Practise walking slowly', 'Mark as mastered']
  },
  {
    key: 'clear',
    title: 'Clear plates',
    shortTitle: 'Clear plates',
    video: 'assets/videos/skill-clear-plates-placeholder.mp4',
    intro: 'Watch how to clear plates carefully and keep the table tidy.',
    steps: ['Watch the video', 'Practise clearing one setting', 'Practise a full table', 'Mark as mastered']
  }
];

let currentSkillIndex = 0;


function getCurrentMenuChallenge() {
  return menuSprintRounds[currentMenuRound];
}

function clearMenuTimer() {
  if (menuSprintTimer) {
    clearInterval(menuSprintTimer);
    menuSprintTimer = null;
  }
}

function updateMenuTimerText() {
  const timerText = document.getElementById('menuTimerText');
  if (timerText) {
    timerText.textContent = menuSprintMode === 'challenge' ? `${menuSprintTimeLeft}s` : 'Off';
  }
}

function startMenuRoundTimer() {
  clearMenuTimer();
  const challenge = getCurrentMenuChallenge();
  menuSprintTimeLeft = menuSprintMode === 'challenge' ? (challenge.time || 45) : 0;
  updateMenuTimerText();
  if (menuSprintMode !== 'challenge') return;

  menuSprintTimer = setInterval(() => {
    menuSprintTimeLeft -= 1;
    updateMenuTimerText();
    if (menuSprintTimeLeft <= 0) {
      clearMenuTimer();
      if (!menuAnswerRevealed) {
        menuAnswerRevealed = true;
        renderMenuSprint('Time is up. Use the answer below to self-check what you found on the iPad menu.', 'warn');
      }
    }
  }, 1000);
}


function openMenuSprintHub() {
  clearMenuTimer();
  sectionChip.textContent = 'Activity 5';
  sectionTitle.textContent = 'Menu Sprint';
  sectionIntro.textContent = 'Use the iPad menu, listen to the customer order, then check the answer.';

  sectionDemo.innerHTML = `
    <div class="menu-sprint-page-v20">
      <section class="menu-sprint-hero-v20">
        <div class="menu-sprint-hero-copy-v20">
          <span class="menu-sprint-label-v20">Nandoca training</span>
          <h3>Find it on the iPad</h3>
          <p>When the order plays, the learner opens the menu on the iPad, finds the items, then comes back here to check the answer.</p>
        </div>
        <div class="menu-sprint-device-wrap-v20" aria-hidden="true">
          <img src="assets/menu-ipad-visual.png" alt="">
        </div>
      </section>

      <section class="menu-sprint-steps-v20">
        <article class="menu-sprint-step-v20">
          <span class="menu-step-icon-v20">1</span>
          <div>
            <h4>Open the iPad menu</h4>
            <p>Use your separate menu app on the iPad.</p>
          </div>
        </article>
        <article class="menu-sprint-step-v20">
          <span class="menu-step-icon-v20">2</span>
          <div>
            <h4>Listen to the order</h4>
            <p>Tap listen again as many times as needed.</p>
          </div>
        </article>
        <article class="menu-sprint-step-v20">
          <span class="menu-step-icon-v20">3</span>
          <div>
            <h4>Find the items</h4>
            <p>Search the menu quickly and carefully.</p>
          </div>
        </article>
        <article class="menu-sprint-step-v20">
          <span class="menu-step-icon-v20">4</span>
          <div>
            <h4>Self-check</h4>
            <p>Reveal the answer and mark whether you got it right.</p>
          </div>
        </article>
      </section>

      <section class="menu-sprint-qr-panel-v20">
        <div>
          <span class="menu-sprint-label-v20 dark">Menu QR</span>
          <h4>Scan for the menu</h4>
          <p>Use this QR code to open the iPad menu.</p>
        </div>
        <img src="assets/menu-qr-code.png" alt="QR code for the menu">
      </section>

      <div class="menu-sprint-actions-v20">
        <button class="primary-action" type="button" id="menuPracticeButton">Practice mode</button>
        <button class="secondary-action" type="button" id="menuChallengeButton">Challenge mode</button>
      </div>
    </div>
  `;

  showPanel();
  document.getElementById('menuPracticeButton').addEventListener('click', () => startMenuSprint('practice'));
  document.getElementById('menuChallengeButton').addEventListener('click', () => startMenuSprint('challenge'));
}

function startMenuSprint(mode = 'practice') {
  menuSprintMode = mode;
  if (mode === 'challenge') {
    menuSprintRounds = menuChallengeVideos.map((item, index) => ({
      level: `Video ${index + 1}`,
      speech: item.fallbackOrder,
      hint: 'Watch the customer video.',
      time: 0,
      targets: item.targets,
      video: item.video,
      title: item.title,
      isVideo: true
    }));
  } else {
    menuSprintRounds = shuffleArray(menuChallenges).slice(0, 6);
  }
  currentMenuRound = 0;
  menuSprintScore = 0;
  menuSprintStreak = 0;
  menuSprintMistakes = 0;
  menuAnswerRevealed = false;
  menuRoundMarked = false;
  startMenuRoundTimer();
  renderMenuSprint();
  showPanel();
}

function renderMenuSprint(message = '', tone = 'warn') {
  const challenge = getCurrentMenuChallenge();
  if (!challenge) {
    showMenuSprintResults();
    return;
  }

  const totalRounds = menuSprintRounds.length || (menuSprintMode === 'challenge' ? 5 : 6);
  const progressPercent = Math.round(((currentMenuRound + 1) / totalRounds) * 100);
  const isVideoMode = menuSprintMode === 'challenge';

  sectionChip.textContent = 'Activity 5';
  sectionTitle.textContent = isVideoMode ? 'Video Challenge' : 'Menu Sprint';
  sectionIntro.textContent = '';
  sectionDemo.innerHTML = `
    <div class="menu-play-screen-v23 ${isVideoMode ? 'video-mode' : 'practice-mode'}">
      <section class="menu-play-hero-v23">
        <div>
          <span>Nandoca training</span>
          <h3>${isVideoMode ? 'Video Challenge' : 'Menu Sprint'}</h3>
          <p>${isVideoMode ? 'Watch the customer. Find the order.' : 'Say it out loud. Find it fast.'}</p>
        </div>
        <strong>${isVideoMode ? 'Challenge mode' : 'Practice mode'}</strong>
      </section>

      <section class="menu-play-stats-v23">
        <div><span>Round</span><strong>${currentMenuRound + 1}/${totalRounds}</strong></div>
        <div><span>Score</span><strong>${menuSprintScore}</strong></div>
        <div><span>Streak</span><strong>${menuSprintStreak}</strong></div>
      </section>

      <div class="menu-play-progress-v23"><span style="width:${progressPercent}%"></span></div>

${isVideoMode ? `
  <section class="menu-video-card-v23">
    <div class="menu-video-frame-v23">
      <video id="menuChallengeVideo" controls playsinline preload="metadata" poster="assets/menu-sprint-hero-bg-placeholder.png">
        <source src="${challenge.video}" type="video/mp4">
        This video is a placeholder. Replace it in the assets/videos folder.
      </video>
    </div>

    <div class="menu-video-buttons-v23">
      <button class="dark-btn fullscreen-video-btn" type="button" id="menuFullscreenButton">Fullscreen</button>
      <button class="outline-btn fullscreen-video-btn" type="button" id="menuRevealButton">
        ${menuAnswerRevealed ? 'Answer revealed' : 'Reveal answer'}
      </button>
    </div>
  </section>
` : `
        <section class="menu-customer-card-v23">
          <div class="menu-customer-top-v23">
            <span class="quiz-pill">${challenge.level}</span>
            <small>${challenge.hint}</small>
          </div>

          <p class="menu-customer-label-v23">Customer order</p>

          <div class="menu-order-bubble-v23">
            <span class="quote-left-v23">“</span>
            <strong>${challenge.speech.replace(/^Hi, /i, '')}</strong>
            <span class="quote-right-v23">”</span>
          </div>

          <p class="say-out-loud-v23">Say the order out loud while you find it.</p>

          <div class="menu-play-actions-v23">
            <button class="dark-btn" type="button" id="menuListenButton">Listen again</button>
            <button class="outline-btn" type="button" id="menuRevealButton">${menuAnswerRevealed ? 'Answer revealed' : 'Reveal answer'}</button>
          </div>
        </section>
      `}


      <section class="menu-answer-card-v23 ${menuAnswerRevealed ? 'revealed' : ''}">
        <div class="menu-answer-title-v23">
          <span>${menuAnswerRevealed ? '✓' : '?'}</span>
          <h3>Answer</h3>
        </div>
        ${menuAnswerRevealed ? `
          <div class="target-tray menu-target-tray-v23">
            ${challenge.targets.map((item) => `<span class="target-chip found">${item}</span>`).join('')}
          </div>
        ` : `<p class="menu-hidden-answer-v23">Hidden until you reveal.</p>`}
      </section>

      ${menuAnswerRevealed ? `
        <section class="menu-check-actions-v23">
          <button class="primary-action ${menuRoundMarked ? 'hidden' : ''}" type="button" id="menuCorrectButton">Got it right</button>
          <button class="secondary-action ${menuRoundMarked ? 'hidden' : ''}" type="button" id="menuWrongButton">Need practice</button>
          <button class="yellow-btn ${menuRoundMarked ? '' : 'hidden'}" type="button" id="menuNextButton">Next</button>
        </section>
      ` : ''}

      <div class="menu-message ${message ? `show ${tone}` : ''}">${message}</div>

      <button class="secondary-action menu-back-v23" type="button" id="menuBackButton">Back</button>
    </div>
  `;

  const listenButton = document.getElementById('menuListenButton');
  if (listenButton) listenButton.addEventListener('click', () => speakText(challenge.speech));
  document.getElementById('menuRevealButton').addEventListener('click', revealMenuAnswer);
  document.getElementById('menuBackButton').addEventListener('click', openMenuSprintHub);

  const fullscreenButton = document.getElementById('menuFullscreenButton');
  if (fullscreenButton) {
    fullscreenButton.addEventListener('click', () => {
      const video = document.getElementById('menuChallengeVideo');
      if (!video) return;
      if (video.requestFullscreen) video.requestFullscreen();
      else if (video.webkitEnterFullscreen) video.webkitEnterFullscreen();
      if (screen.orientation && screen.orientation.lock) {
        screen.orientation.lock('landscape').catch(() => {});
      }
      video.play().catch(() => {});
    });
  }

  const correctButton = document.getElementById('menuCorrectButton');
  const wrongButton = document.getElementById('menuWrongButton');
  const nextButton = document.getElementById('menuNextButton');
  if (correctButton) correctButton.addEventListener('click', () => markMenuRound(true));
  if (wrongButton) wrongButton.addEventListener('click', () => markMenuRound(false));
  if (nextButton) nextButton.addEventListener('click', nextMenuRound);
}

function revealMenuAnswer() {
  if (menuAnswerRevealed) return;
  clearMenuTimer();
  menuAnswerRevealed = true;
  renderMenuSprint('Now self-check the order and mark how you did.', 'good');
}

function markMenuRound(correct) {
  if (menuRoundMarked) return;
  menuRoundMarked = true;
  clearMenuTimer();
  if (correct) {
    menuSprintScore += 1;
    menuSprintStreak += 1;
    renderMenuSprint('Great work. Move on to the next customer.', 'good');
  } else {
    menuSprintMistakes += 1;
    menuSprintStreak = 0;
    renderMenuSprint('Good effort. Study the answer and try the next one.', 'warn');
  }
}

function nextMenuRound() {
  clearMenuTimer();
  currentMenuRound += 1;
  if (currentMenuRound >= menuSprintRounds.length) {
    showMenuSprintResults();
    return;
  }
  menuAnswerRevealed = false;
  menuRoundMarked = false;
  startMenuRoundTimer();
  renderMenuSprint();
}

function showMenuSprintResults() {
  clearMenuTimer();
  const total = menuSprintRounds.length || 6;
  const best = Math.max(menuSprintScore, Number(localStorage.getItem('menuSprintBestScore') || 0));
  localStorage.setItem('menuSprintBestScore', String(best));
  localStorage.setItem('menuSprintLastScore', String(menuSprintScore));
  localStorage.setItem('menuSprintLastMode', menuSprintMode);

  sectionChip.textContent = 'Complete';
  sectionTitle.textContent = 'Menu Sprint Complete';
  sectionIntro.textContent = 'You finished the menu-finding activity.';
  sectionDemo.innerHTML = `
    <div class="result-card">
      <div class="result-score">${menuSprintScore}/${total}</div>
      <h3>${menuSprintScore >= total - 1 ? 'Fast finder' : 'Good effort'}</h3>
      <p>You completed the Menu Sprint activity. Use the iPad menu again to keep building speed and confidence with mains, sides, spice levels and drinks.</p>
      <button class="primary-action" type="button" id="menuPlayAgainButton">Play again</button>
      <button class="secondary-action" type="button" id="menuHomeReturnButton">Back to home</button>
    </div>
  `;
  document.getElementById('menuPlayAgainButton').addEventListener('click', () => startMenuSprint(menuSprintMode));
  document.getElementById('menuHomeReturnButton').addEventListener('click', showHome);
}


function openSkillsHub() {
  currentSkillIndex = 0;
  renderSkillsHub();
}

function renderSkillsHub() {
  sectionChip.textContent = 'Activity 6';
  sectionTitle.textContent = 'Build Your Skills';
  sectionIntro.textContent = 'Watch. Practise. Master.';
  sectionDemo.innerHTML = `
    <div class="skills-screen-v23">
      <section class="skills-hero-v23">
        <span>Nandoca skills</span>
        <h3>Build Your Skills</h3>
        <p>Choose a skill video, practise it, then mark it as mastered.</p>
      </section>

      <div class="skills-grid-v23">
        ${skillVideos.map((skill, index) => `
          <button class="skill-card-v23 ${localStorage.getItem(`skillMastered-${skill.key}`) === 'yes' ? 'mastered' : ''}" type="button" data-skill-index="${index}">
            <span>${index + 1}</span>
            <strong>${skill.title}</strong>
            <small>${localStorage.getItem(`skillMastered-${skill.key}`) === 'yes' ? 'Mastered' : 'Watch and practise'}</small>
          </button>
        `).join('')}
      </div>
    </div>
  `;
  showPanel();
  sectionDemo.querySelectorAll('.skill-card-v23').forEach((button) => {
    button.addEventListener('click', () => {
      currentSkillIndex = Number(button.dataset.skillIndex);
      renderSkillVideo();
    });
  });
}

function renderSkillVideo() {
  const skill = skillVideos[currentSkillIndex];
  const mastered = localStorage.getItem(`skillMastered-${skill.key}`) === 'yes';

  sectionChip.textContent = 'Skill Practice';
  sectionTitle.textContent = skill.shortTitle;
  sectionIntro.textContent = skill.intro;
  sectionDemo.innerHTML = `
    <div class="skill-video-screen-v23">
      <section class="skill-video-card-v23">
        <div class="skill-video-frame-v23">
          <video id="skillVideoPlayer" controls playsinline preload="metadata" poster="assets/menu-sprint-hero-bg-placeholder.png">
            <source src="${skill.video}" type="video/mp4">
            This video is a placeholder. Replace it in the assets/videos folder.
          </video>
        </div>
        <button class="dark-btn fullscreen-video-btn" type="button" id="skillFullscreenButton">Fullscreen</button>
      </section>

      <section class="skill-practice-card-v23">
        <h3>Practise until mastered</h3>
        <div class="skill-step-list-v23">
          ${skill.steps.map((step, index) => `<span>${index + 1}. ${step}</span>`).join('')}
        </div>
        <button class="primary-action" type="button" id="masterSkillButton">${mastered ? 'Mastered ✓' : 'Mark as mastered'}</button>
        <button class="secondary-action" type="button" id="backSkillsButton">Back to skills</button>
      </section>
    </div>
  `;
  showPanel();

  document.getElementById('skillFullscreenButton').addEventListener('click', () => {
    const video = document.getElementById('skillVideoPlayer');
    if (!video) return;
    if (video.requestFullscreen) video.requestFullscreen();
    else if (video.webkitEnterFullscreen) video.webkitEnterFullscreen();
    if (screen.orientation && screen.orientation.lock) {
      screen.orientation.lock('landscape').catch(() => {});
    }
    video.play().catch(() => {});
  });

  document.getElementById('masterSkillButton').addEventListener('click', () => {
    localStorage.setItem(`skillMastered-${skill.key}`, 'yes');
    renderSkillVideo();
  });

  document.getElementById('backSkillsButton').addEventListener('click', renderSkillsHub);
}


function openProgress() {
  const best = Number(localStorage.getItem('spotMistakeBestScore') || 0);
  const last = localStorage.getItem('spotMistakeLastScore');

  const journeyOrderDone = localStorage.getItem('journeyOrderComplete') === 'yes';
  const journeyOrderScore = localStorage.getItem('journeyOrderScore');
  const viewedCount = journeyLearnSteps.filter((_, index) => localStorage.getItem(`journeyStepViewed${index}`) === 'yes').length;

  const menuBest = Number(localStorage.getItem('menuSprintBestScore') || 0);
  const menuLast = localStorage.getItem('menuSprintLastScore');

  const sayBest = Number(localStorage.getItem('sayTrainerBestScore') || 0);
  const sayLast = localStorage.getItem('sayTrainerLastScore');

  const problemBest = Number(localStorage.getItem('problemBestScore') || 0);
  const problemLast = localStorage.getItem('problemLastScore');

  const skillsMastered = skillVideos.filter((skill) => localStorage.getItem(`skillMastered-${skill.key}`) === 'yes').length;

  const progressItems = [
    {
      title: 'Spot the Mistake',
      score: best,
      total: 10,
      subtitle: last === null ? 'Not started' : `Last try: ${last}/10`,
      icon: 'assets/icons/icon-spot-mistake.png'
    },
    {
      title: 'Customer Journey',
      score: viewedCount,
      total: journeyLearnSteps.length,
      subtitle: journeyOrderDone ? `Order practice: ${journeyOrderScore}/${journeyOrderCards.length}` : 'Order practice: Not started',
      icon: 'assets/icons/icon-customer-journey.png'
    },
    {
      title: 'Menu Sprint',
      score: menuBest,
      total: 6,
      subtitle: menuLast === null ? 'Not started' : `Last try: ${menuLast}/6`,
      icon: 'assets/icons/icon-menu-sprint.png'
    },
    {
      title: 'What Should I Say?',
      score: sayBest,
      total: sayScenarios.length,
      subtitle: sayLast === null ? 'Not started' : `Last try: ${sayLast}/${sayScenarios.length}`,
      icon: 'assets/icons/icon-what-to-say.png'
    },
    {
      title: 'Customer Problems',
      score: problemBest,
      total: problemScenarios.length,
      subtitle: problemLast === null ? 'Not started' : `Last try: ${problemLast}/${problemScenarios.length}`,
      icon: 'assets/icons/icon-customer-problems.png'
    },
    {
      title: 'Build Your Skills',
      score: skillsMastered,
      total: skillVideos.length,
      subtitle: skillsMastered === skillVideos.length ? 'All skills mastered' : 'Keep practising',
      icon: 'assets/icons/icon-build-skills.png'
    }
  ];

  const overallScore = progressItems.reduce((sum, item) => {
    if (!item.total) return sum;
    return sum + Math.min(item.score / item.total, 1);
  }, 0);

  const overallPercent = Math.round((overallScore / progressItems.length) * 100);
  const completeCount = progressItems.filter((item) => item.total && item.score >= item.total).length;

  sectionChip.textContent = 'Progress';
  sectionTitle.textContent = 'My Progress';
  sectionIntro.textContent = '';

  sectionDemo.innerHTML = `
    <div class="progress-dashboard-v25">
      <section class="progress-power-card-v25">
        <div class="progress-power-top-v25">
          <div>
            <span class="progress-kicker-v25">Nandoca training</span>
            <h3>Overall progress</h3>
          </div>
          <button class="progress-badge-button-v25" type="button" id="openBadgesButton">
            View badges
          </button>
        </div>

        <div class="progress-big-percent-v25">${overallPercent}%</div>
        <p>${completeCount}/${progressItems.length} activities complete</p>

        <div class="progress-power-track-v25">
          <span style="width:${overallPercent}%"></span>
        </div>

        <div class="progress-power-labels-v25">
          <small>Starting</small>
          <small>Building</small>
          <small>Confident</small>
        </div>
      </section>

      <section class="progress-list-v25">
        ${progressItems.map((item) => renderProgressItem(item)).join('')}
      </section>
    </div>
  `;

  showPanel();

  const openBadgesButton = document.getElementById('openBadgesButton');
  if (openBadgesButton) openBadgesButton.addEventListener('click', openBadgesPage);
}

function renderProgressItem(item) {
  const safePercent = item.total ? Math.max(0, Math.min(100, Math.round((item.score / item.total) * 100))) : 0;

  return `
    <article class="progress-item-v25">
      <div class="progress-icon-wrap-v25">
        <img src="${item.icon}" alt="${item.title} icon">
      </div>

      <div class="progress-item-main-v25">
        <div class="progress-item-top-v25">
          <h4>${item.title}</h4>
          <strong>${item.score}/${item.total}</strong>
        </div>

        <div class="progress-mini-track-v25">
          <span style="width:${safePercent}%"></span>
        </div>

        <p>${item.subtitle}</p>
      </div>
    </article>
  `;
}

function openBadgesPage() {
  const best = Number(localStorage.getItem('spotMistakeBestScore') || 0);
  const journeyOrderDone = localStorage.getItem('journeyOrderComplete') === 'yes';
  const viewedCount = journeyLearnSteps.filter((_, index) => localStorage.getItem(`journeyStepViewed${index}`) === 'yes').length;
  const menuBest = Number(localStorage.getItem('menuSprintBestScore') || 0);
  const sayBest = Number(localStorage.getItem('sayTrainerBestScore') || 0);
  const skillsMastered = skillVideos.filter((skill) => localStorage.getItem(`skillMastered-${skill.key}`) === 'yes').length;
  const problemBest = Number(localStorage.getItem('problemBestScore') || 0);

  const badges = [
    {
      name: 'Safe Server',
      desc: 'Score 8 or more in Spot the Mistake.',
      earned: best >= 8,
      img: 'assets/badges/badge-safe-server.png'
    },
    {
      name: 'Perfect Spotter',
      desc: 'Get full marks in Spot the Mistake.',
      earned: best === 10,
      img: 'assets/badges/badge-perfect-spotter.png'
    },
    {
      name: 'Journey Learner',
      desc: 'View every customer journey step.',
      earned: viewedCount === journeyLearnSteps.length,
      img: 'assets/badges/badge-journey-learner.png'
    },
    {
      name: 'Journey Builder',
      desc: 'Complete the journey order practice.',
      earned: journeyOrderDone,
      img: 'assets/badges/badge-journey-builder.png'
    },
    {
      name: 'Menu Finder',
      desc: 'Score 4 or more in Menu Sprint.',
      earned: menuBest >= 4,
      img: 'assets/badges/badge-menu-finder.png'
    },
    {
      name: 'PERi Pro',
      desc: 'Get full marks in Menu Sprint.',
      earned: menuBest === 6,
      img: 'assets/badges/badge-peri-pro.png'
    },
    {
      name: 'Customer Talker',
      desc: 'Score 6 or more in What Should I Say?',
      earned: sayBest >= 6,
      img: 'assets/badges/badge-customer-talker.png'
    },
    {
      name: 'Phrase Perfect',
      desc: 'Get full marks in What Should I Say?',
      earned: sayBest === sayScenarios.length,
      img: 'assets/badges/badge-phrase-perfect.png'
    },
    {
      name: 'Skill Builder',
      desc: 'Master at least one practical skill.',
      earned: skillsMastered >= 1,
      img: 'assets/badges/badge-skill-builder.png'
    },
    {
      name: 'Skills Mastered',
      desc: 'Master all Build Your Skills videos.',
      earned: skillsMastered === skillVideos.length,
      img: 'assets/badges/badge-skills-mastered.png'
    },
    {
      name: 'Problem Solver',
      desc: 'Score 6 or more in Customer Problems.',
      earned: problemBest >= 6,
      img: 'assets/badges/badge-problem-solver.png'
    },
    {
      name: 'Calm Under Pressure',
      desc: 'Get full marks in Customer Problems.',
      earned: problemBest === problemScenarios.length,
      img: 'assets/badges/badge-calm-under-pressure.png'
    }
  ];

  const earnedCount = badges.filter((badge) => badge.earned).length;
  const earnedPercent = Math.round((earnedCount / badges.length) * 100);

  sectionChip.textContent = 'Badges';
  sectionTitle.textContent = 'My Badges';
  sectionIntro.textContent = '';

  sectionDemo.innerHTML = `
    <div class="badges-dashboard-v25">
      <section class="badges-hero-v25">
        <div>
          <span class="badges-kicker-v25">Nandoca training</span>
          <h3>My Badges</h3>
          <p>${earnedCount}/${badges.length} badges earned</p>
        </div>

        <div class="badges-hero-track-v25">
          <span style="width:${earnedPercent}%"></span>
        </div>
      </section>

      <section class="badges-grid-v25">
        ${badges.map((badge) => `
          <article class="badge-card-v25 ${badge.earned ? 'earned' : 'locked'}">
            <div class="badge-image-wrap-v25">
              <img src="${badge.img}" alt="${badge.name} badge">
            </div>

            <div class="badge-copy-v25">
              <h4>${badge.name}</h4>
              <p>${badge.desc}</p>
              <span>${badge.earned ? 'Unlocked' : 'Locked'}</span>
            </div>
          </article>
        `).join('')}
      </section>

      <button class="secondary-action badge-back-v25" type="button" id="backToProgressButton">
        Back to progress
      </button>
    </div>
  `;

  showPanel();

  const backToProgressButton = document.getElementById('backToProgressButton');
  if (backToProgressButton) backToProgressButton.addEventListener('click', openProgress);
}
document.querySelectorAll('.training-card').forEach((card) => {
  card.addEventListener('click', () => openSection(card.dataset.section));
});

backButton.addEventListener('click', showHome);
if (signInButton) signInButton.addEventListener('click', signIn);
if (heroHomeButton) heroHomeButton.addEventListener('click', showHome);

document.querySelectorAll('.nav-item').forEach((item) => {
  item.addEventListener('click', () => {
    document.querySelectorAll('.nav-item').forEach((nav) => nav.classList.remove('active'));
    item.classList.add('active');
    if (item.dataset.nav === 'home') showHome();
if (item.dataset.nav === 'badges') openBadgesPage();
if (item.dataset.nav === 'progress') openProgress();

  });
});

showSignIn();
