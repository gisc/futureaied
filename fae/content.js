/* futureaied content: seven big questions about how AI works.
   Plain JavaScript (no TypeScript syntax) so the same file serves
   the hosted preview and the static GitHub Pages site. */
(function () {
'use strict';
var W = (typeof window !== 'undefined') ? window : globalThis;

var QUESTIONS = [
  'How are models trained?',
  'How are models deployed?',
  'How are models quantised?',
  'How do models perform inference?',
  'How do models call tools?',
  'How do models protect data?',
  'How should different AI models be evaluated?'
];

var TOPICS = [
  {
    id: 'train',
    n: 1,
    img: 'topic-train.jpg',
    q: 'How are models trained?',
    short: 'Training',
    line: 'A model learns from examples, the way a new helper at the kopi stall learns every order by watching.',
    primary: {
      title: 'Kopi Auntie\'s Pattern Game',
      setting: 'at the hawker centre',
      need: ['12 to 16 cards; each shows a drink order plus two clues: dark or pale colour, with or without condensed milk', 'Two trays or boxes labelled kopi and teh'],
      play: [
        'One player is the Trainee, a new helper at the drinks stall. Everyone else is a Regular.',
        'Regulars lay five cards face up into the kopi tray and the teh tray while the Trainee watches. These examples are the training data.',
        'The Trainee says the pattern out loud, something like: dark drinks with milk go in the kopi tray.',
        'Now Regulars deal fresh cards the Trainee has never seen, one at a time, like kopi siew dai kosong. The Trainee sorts each one using the pattern, not by remembering the first five.',
        'Count how many unseen cards land in the right tray. Then slip in one tricky card that breaks the pattern and watch what happens.'
      ],
      talk: 'The Trainee never saw the new cards before, yet could still sort most of them. That is what training really is: learning a pattern from examples, then using it on things never seen before. Where did the tricky card trip the pattern up?',
      values: 'Care and patience, because everyone learns at a different pace.'
    },
    secondary: {
      title: 'Teach the Merlion',
      intro: 'Here is a tiny model you can train yourself. It watches drink orders at a kopitiam and learns to tell kopi from teh by how sweet and how milky each cup is. Drag the line yourself, or let the training steps adjust it for you. One honest note: these numbers are invented for the lab. Real kopi and teh overlap far too much for sweetness and milkiness alone to tell them apart.',
      lab: 'train',
      steps: [
        'Press Train one step a few times and watch the line settle between the kopi and teh cups.',
        'Now turn on Noisy labels: a few cups were recorded wrongly by a sleepy cashier.',
        'Train again. Notice where the line ends up, and what that means for the next customer\'s cup.'
      ],
      takeaway: 'A model is shaped by its data. Wrong or missing examples in, wrong answers out.'
    }
  },
  {
    id: 'deploy',
    n: 2,
    img: 'topic-deploy.jpg',
    q: 'How are models deployed?',
    short: 'Deployment',
    line: 'A model that works in the lab must still work in the messy real world: on the MRT, in a school, inside an app.',
    primary: {
      title: 'From Our Workshop to Changi',
      setting: 'from the classroom corner to the far wall',
      need: ['Paper for folding planes', 'Masking tape for a start line and a landing mark', 'Chairs and an umbrella as obstacles', 'A folder for the teacher to fan some wind'],
      play: [
        'Teams build their best paper plane in the workshop corner. Test flights are allowed only inside the workshop.',
        'Announce the real world: the plane must now fly across the room to Changi Airport, past the obstacles, while the teacher fans a breeze.',
        'Teams may adjust their planes for the real conditions.',
        'Fly for points: distance, accuracy, and surviving the wind.'
      ],
      talk: 'What worked in the workshop but failed outside? Deploying a model means it must work out there, not just where it was built.',
      values: 'Resilience: adjust and try again.'
    },
    secondary: {
      title: 'Smart Nation Rollout',
      intro: 'A trained model is only useful once people can reach it. Where should it run: in the cloud, on a server you own, or right on the device? Each choice trades off speed, cost and privacy. Try three Singapore scenarios and see what your choices reveal.',
      lab: 'deploy',
      steps: [
        'Read each scenario and pick where you would run the model.',
        'Watch the speed, cost and privacy meters react to your pick.',
        'There is no single right answer. Read the feedback and decide what you would defend in front of the class.'
      ],
      takeaway: 'Deployment is engineering judgement: latency, cost and privacy, weighed for the people who will use it.'
    }
  },
  {
    id: 'quantize',
    n: 3,
    img: 'topic-quantize.jpg',
    q: 'How are models quantised?',
    short: 'Quantisation',
    line: 'Quantisation squeezes a big model so it fits on a small device, keeping as much of its cleverness as it can.',
    primary: {
      title: 'The Shrinking Merlion Poster',
      setting: 'at the art table',
      need: ['One big colourful Merlion poster drawn with 16 colours', 'Small cards with the same outline', 'Only 4 crayons per child'],
      play: [
        'Admire the big poster. Imagine it is a huge, clever model with millions of colours.',
        'Now copy the poster onto the small card, using only 4 crayons. That is all that fits in the phone.',
        'Compare the copies. Which details survived? Which disappeared?',
        'Vote for the small copy that kept the most important parts, and say what "important" means.'
      ],
      talk: 'Smaller is faster and fits in your pocket, but something is always lost. Good engineers choose what to keep.',
      values: 'Resourcefulness: make the most of what you have.'
    },
    secondary: {
      title: 'Shrink the Model',
      intro: 'Every number inside a model is stored in bits. Use fewer bits per number and the whole model shrinks, so it can run on a laptop or a phone instead of a server rack. Slide the precision and watch what happens to size and picture quality, then try the size calculator on real model sizes.',
      lab: 'quantize',
      steps: [
        'Move the precision slider from 32 bits down to 4 bits and watch the colour grid and the file size.',
        'Try the calculator: how big is a 7 billion parameter model at 16 bits? At 4 bits? Would it fit on your phone?',
        'Find the lowest precision where the Merlion still looks like a Merlion.'
      ],
      takeaway: 'Quantisation trades a little accuracy for a lot of size and speed. That trade is why models can run on your own device.'
    }
  },
  {
    id: 'infer',
    n: 4,
    img: 'topic-infer.jpg',
    q: 'How do models perform inference?',
    short: 'Inference',
    line: 'Inference is the trained model doing its job: predicting what comes next, one small step at a time.',
    primary: {
      title: 'MRT Next Station',
      setting: 'in a circle on the MRT line',
      need: ['Cards with station names from one MRT line, in order', 'Space to stand in a circle'],
      play: [
        'Children stand in a circle holding the station cards in order, facing in.',
        'One child is the Model and closes their eyes. The circle reads three stations in order, then stops.',
        'The Model predicts the next station. Flip the next card: was the prediction right?',
        'Make it harder: secretly remove one station, or switch to a line the Model has never ridden.'
      ],
      talk: 'The Model used the pattern of what came before. AI writes the same way, one word at a time.',
      values: 'The confidence to guess, and the honesty to check.'
    },
    secondary: {
      title: 'One Word at a Time',
      intro: 'This page holds a tiny language model trained on a few sentences about Singapore. Press Next word and watch it write, token by token, choosing from what usually comes next. Then slide the temperature up and see how its choices change.',
      lab: 'infer',
      steps: [
        'Press Next word slowly and read the sentence grow.',
        'At each step, look at the candidate words and their chances.',
        'Raise the temperature and generate again. When does the sentence turn creative, and when does it turn into nonsense?'
      ],
      takeaway: 'A paragraph from an AI is just next-token prediction repeated many times. Temperature controls how adventurous each pick is.'
    }
  },
  {
    id: 'tools',
    n: 5,
    img: 'topic-tools.jpg',
    q: 'How do models call tools?',
    short: 'Tool calling',
    line: 'A model is good with words, so for maths, maps and calendars it learns to call the right tool.',
    primary: {
      title: 'AI Needs a Little Help from Its Friends',
      setting: 'with the Helper cards',
      need: ['Helper cards: Calculator Kawan, Map Kawan, Dictionary Kawan, Calendar Kawan', 'Question cards (a sum, a route, a word meaning, a date question)'],
      play: [
        'One child is the AI. The AI may only talk, and may not do sums in their head.',
        'Draw a question card and read it aloud: What is 238 times 6? How do I get to Gardens by the Bay? What does kiasu mean? Is next Tuesday a school day?',
        'The AI chooses a Helper and asks them nicely. Helpers answer only their own kind of question.',
        'Score a point for every question answered by the right Helper. Then let the AI try one alone and compare.'
      ],
      talk: 'Knowing when to ask for help is a skill, for AI and for us.',
      values: 'Humility and teamwork.'
    },
    secondary: {
      title: 'Pick the Right Tool',
      intro: 'An AI agent is a model plus tools plus a loop that checks the results. Below are six real requests. For each one, decide whether the model should answer from its own words or call a tool, and which tool. Then look at what an actual tool call looks like.',
      lab: 'tools',
      steps: [
        'For each request, pick the tool the model should call, or No tool needed.',
        'Check your score and read why each answer is what it is.',
        'Open the peek at a real tool call: plain JSON with a name and arguments.'
      ],
      takeaway: 'Good agents know their limits. The model decides; the tools do the doing.'
    }
  },
  {
    id: 'protect',
    n: 6,
    img: 'topic-protect.jpg',
    q: 'How do models protect data?',
    short: 'Protecting data',
    line: 'Good AI handles personal data the Singapore way: collect less, ask first, keep it safe.',
    primary: {
      title: 'Guard the Little Red Dot',
      setting: 'with corners of the classroom',
      need: ['Scenario cards: the name of your school, your home address, your favourite hawker dish, your NRIC number, your CCA, a photo of your friend'],
      play: [
        'Mark two corners: Okay to share, and Keep it safe. The middle of the room is Ask a grown-up first.',
        'Read a card aloud. Everyone moves to a corner and says why.',
        'The trick cards make the best talks: a photo of your friend is not only yours to share.',
        'Finish by making one class rule for talking to AI chatbots.'
      ],
      talk: 'In Singapore, a law called the PDPA protects personal data. Good AI asks before it collects, and keeps only what it needs.',
      values: 'Respect and care for other people\'s privacy.'
    },
    secondary: {
      title: 'Whose Data Is It Anyway?',
      intro: 'Every app you use makes choices about your data. Sort eight real-feeling requests into what an app may collect, what it must ask for first, and what it should never take. Your judgement calls are scored against PDPA principles: consent, purpose and keeping only what is needed.',
      lab: 'protect',
      steps: [
        'Sort each data request into one of the three bins.',
        'Check your score and read the reason behind each ruling.',
        'Then read the note on prompt injection: why a model should never be talked into leaking what it was told to protect.'
      ],
      takeaway: 'Collect the minimum, state the purpose, get consent, guard it well. That is how AI earns trust.'
    }
  },
  {
    id: 'evaluate',
    n: 7,
    img: 'topic-evaluate.jpg',
    q: 'How should different AI models be evaluated?',
    short: 'Evaluation',
    line: 'To know how good a model really is, test it fairly: same questions, broad coverage, no peeking at the answers.',
    primary: {
      title: 'Robot Report Card',
      setting: 'as class judges',
      need: ['Two ready-made robot answer sheets: Careful Kate (slow and mostly right) and Speedy Sam (fast but sloppy)', 'A short 5-question class quiz', 'A marking scheme'],
      play: [
        'Do the 5-question quiz together aloud, so everyone knows the right answers.',
        'Hand out Kate\'s and Sam\'s answer sheets. Mark both with the same scheme.',
        'Tally the report cards and crown the better robot.',
        'Now the twist: mark Sam again using only the two questions Sam got right. Is that fair?'
      ],
      talk: 'A fair test asks everyone the same questions and covers different skills. Choosing only the easy questions makes any robot look clever.',
      values: 'Integrity and fairness.'
    },
    secondary: {
      title: 'The Fair Test',
      intro: 'Two new models, Merlion-1 and Otter-2, both claim to be the best. You are the judge. Choose which test sets to run, look at the scores, and decide. Be careful: a narrow test can crown the wrong winner, and a model tuned to the test is not the same as a good model.',
      lab: 'evaluate',
      steps: [
        'Pick three test sets to run against both models.',
        'Read the results table and crown your winner.',
        'Then reveal the hidden twist and see whether your verdict survives.'
      ],
      takeaway: 'Benchmarks must be broad, fresh and uncontaminated. Always ask who chose the test.'
    }
  }
];

var QUIZ = [
  {
    q: 'A chatbot gives confident but wrong answers about one topic. What is the most likely cause?',
    opts: [
      'That topic was missing or thin in its training data',
      'Its temperature setting was left at the default value',
      'Its weights were stored in half precision by mistake',
      'The question used more words than the prompt allows'
    ],
    ans: 0,
    why: 'Models learn from examples. Where the examples are missing or wrong, confidence is no evidence of knowledge.'
  },
  {
    q: 'A school chatbot on a cloud server answers slowly at recess, when everyone logs in at once. What is the best first fix to consider?',
    opts: [
      'Add capacity or move inference closer to students for the peak load',
      'Retrain the model from scratch on newer textbooks',
      'Switch the app to a darker colour theme to save resources',
      'Shorten the welcome message on the home page'
    ],
    ans: 0,
    why: 'Slow answers at peak time are a deployment problem: capacity and distance, not training or colours.'
  },
  {
    q: 'After quantising a model from 16-bit to 4-bit, what should you expect?',
    opts: [
      'About a quarter of the file size, with some loss of quality',
      'About four times the accuracy at the same file size',
      'Identical answers in every case, at a quarter of the size',
      'A larger file, because smaller numbers need more bits'
    ],
    ans: 0,
    why: '16 bits down to 4 bits is a four-times squeeze. Some detail is lost, which is why engineers test quality after quantising.'
  },
  {
    q: 'When a language model writes a paragraph, what is it fundamentally doing?',
    opts: [
      'Predicting the next token over and over, using the context so far',
      'Searching a database of stored paragraphs and pasting one in',
      'Translating the question into code and running the code',
      'Opening the websites it was trained on and copying from them'
    ],
    ans: 0,
    why: 'Generation is inference repeated: pick the next token, add it to the context, pick again.'
  },
  {
    q: 'A model is asked "What is 18% of 260?" and answers straight from its own words. What is the main risk?',
    opts: [
      'Arithmetic slips are common, so a calculator call is safer',
      'The model will refuse, because percentages are personal data',
      'The model must be retrained before it can handle percentages',
      'The answer will arrive in the wrong number format every time'
    ],
    ans: 0,
    why: 'Models are good with words, not guaranteed at arithmetic. A tool call makes the answer reliable.'
  },
  {
    q: 'A study app asks for your whole contacts list "to improve recommendations". What would PDPA thinking say?',
    opts: [
      'It should explain the purpose and get consent, or not collect it at all',
      'It may collect freely, since contacts are already on the phone',
      'It should collect quietly to avoid bothering the user',
      'It needs consent only from users who are under thirteen'
    ],
    ans: 0,
    why: 'Consent, a stated purpose, and collecting only what is needed. A contacts list is far more than recommendations require.'
  },
  {
    q: 'Model A beats Model B on one famous benchmark. Before choosing Model A, what should you check?',
    opts: [
      'Whether the test was broad, fresh, and kept out of A\'s training data',
      'Whether Model A\'s website lists more awards than Model B\'s',
      'Whether Model A\'s name appears more often in the news',
      'Whether Model B is older, since the newer model always wins'
    ],
    ans: 0,
    why: 'One benchmark is one test. Broad, fresh, uncontaminated tests are what make a result worth trusting.'
  }
];

var SCENARIOS = [
  {
    title: 'MRT crowd helper',
    body: 'An app predicts crowding on station platforms and must answer in under a second, underground, where signal is weak.',
    best: 2,
    opts: ['Cloud server in a big data centre', 'A server in the school or office', 'On the phone itself, as a small quantised model'],
    why: 'Underground with weak signal, the answer cannot wait for a round trip. A small on-device model wins on latency and keeps location data on the phone.'
  },
  {
    title: 'School essay coach',
    body: 'A writing coach for a secondary school, used by 40 students at a time, giving detailed feedback on long essays.',
    best: 0,
    opts: ['Cloud server with a large model', 'An old laptop in the classroom', 'A tiny model on each student\'s phone'],
    why: 'Long, detailed feedback needs a large model, and essays are batched, not instant. A cloud model fits; the school should still check the provider\'s data terms.'
  },
  {
    title: 'Clinic triage notes',
    body: 'A polyclinic tool that summarises doctors\' notes. Patient records may not leave the clinic\'s systems.',
    best: 1,
    opts: ['A public cloud chatbot service', 'A server inside the clinic running an open model', 'Each doctor\'s personal phone'],
    why: 'When the data may not leave, the model must come to the data: a server inside the clinic. That is an on-premise deployment.'
  }
];

var TOOLCALLS = [
  { req: 'What is 238 x 17?', pick: 1, why: 'Arithmetic is exactly what a calculator is for. Models slip on long multiplication.' },
  { req: 'Write a haiku about the rain in Bukit Timah.', pick: 0, why: 'A creative writing request needs no tool. The model\'s own words are the whole job.' },
  { req: 'Is the National Stadium open this Saturday?', pick: 2, why: 'Current opening information changes, so the model should search or check a live source.' },
  { req: 'Remind me to return my library book on Friday.', pick: 3, why: 'A reminder means writing to a calendar or reminders app: a tool call with the date.' },
  { req: 'Explain why the sky is blue, for a Primary 5 student.', pick: 0, why: 'A stable science explanation is well inside what the model knows. No tool needed.' },
  { req: 'What is the exchange rate from SGD to Japanese yen today?', pick: 2, why: 'Today\'s rate changes daily. The model should look it up rather than remember.' }
];
var TOOLNAMES = ['No tool needed', 'Calculator', 'Web search', 'Calendar / reminders'];

var PDPA = [
  { item: 'Your score in the app\'s own maths quiz', bin: 0, why: 'Needed for the app to work, and about your own activity. Fine to collect.' },
  { item: 'Your exact home address for a word game', bin: 2, why: 'A word game has no purpose that needs your address. Do not collect.' },
  { item: 'Your friends\' phone numbers to find buddies', bin: 1, why: 'That is other people\'s data. The app must explain and ask consent first.' },
  { item: 'Which topics you got wrong, to plan revision', bin: 0, why: 'Directly serves the stated purpose: helping you revise. Collect with a clear notice.' },
  { item: 'Your NRIC number to unlock a sticker pack', bin: 2, why: 'An NRIC number is over-collection for stickers, and risky to store. Never needed here.' },
  { item: 'A photo of your classmate for your profile', bin: 1, why: 'Your classmate\'s photo belongs to them. Ask them first.' },
  { item: 'Microphone access that stays on all day', bin: 2, why: 'Always-on listening collects far more than any study purpose needs.' },
  { item: 'Your name and class so the teacher sees your progress', bin: 1, why: 'Reasonable for school use, but the app should say so and get agreement first.' }
];
var PDPABINS = ['Okay to collect', 'Ask first', 'Do not collect'];

var BENCH = {
  models: ['Merlion-1', 'Otter-2'],
  sets: [
    { name: 'Primary school maths', scores: [96, 91], twist: false },
    { name: 'Singapore history facts', scores: [94, 70], twist: true },
    { name: 'Logic puzzles', scores: [61, 83], twist: false },
    { name: 'Malay and Tamil reading', scores: [55, 88], twist: false },
    { name: 'Coding tasks', scores: [70, 72], twist: false },
    { name: 'Trick questions and traps', scores: [40, 76], twist: false }
  ],
  twist: 'Merlion-1\'s training data included the Singapore history test, leaked online last year. Its 94 is memory, not ability. Fresh, uncontaminated tests tell a different story: Otter-2 is the stronger all-rounder.'
};

W.FAE = { QUESTIONS: QUESTIONS, TOPICS: TOPICS, QUIZ: QUIZ, SCENARIOS: SCENARIOS, TOOLCALLS: TOOLCALLS, TOOLNAMES: TOOLNAMES, PDPA: PDPA, PDPABINS: PDPABINS, BENCH: BENCH };
})();

