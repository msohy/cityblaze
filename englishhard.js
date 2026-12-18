// Harder English questions (exam-style) used when a child's challenge level is above Standard.
(function (G) {
  const GR = [
    ['Neither the teacher nor the pupils ___ aware of the fire drill.', 'were', ['was', 'is', 'has been'], 'With "neither...nor", the verb agrees with the nearer subject, "pupils".'],
    ['Each of the girls ___ brought her own lunch today.', 'has', ['have', 'are', 'were'], '"Each" is singular, so "has".'],
    ['The box of crayons ___ on the shelf.', 'is', ['are', 'were', 'have'], 'The subject is "box" (one), not "crayons".'],
    ['Mathematics ___ my favourite subject.', 'is', ['are', 'were', 'have'], '"Mathematics" is one subject, so "is".'],
    ['By the time we reached the cinema, the movie ___.', 'had started', ['has started', 'starts', 'is starting'], 'The movie started before we reached, so "had started".'],
    ['Mother ___ dinner when the doorbell rang.', 'was cooking', ['cooked', 'is cooking', 'cooks'], 'An action going on when another happened: "was cooking".'],
    ['Wei Jie ___ his homework yet.', 'has not finished', ['did not finish', 'not finished', 'does not finished'], '"Yet" goes with "has not finished".'],
    ['You are coming to the party, ___?', "aren't you", ["isn't it", "don't you", 'are you'], 'A positive sentence takes a negative tag: "aren\'t you".'],
    ['She can swim very well, ___?', "can't she", ["doesn't she", "isn't she", 'can she'], '"Can" in the sentence becomes "can\'t she".'],
    ['The children did not hear the bell, ___?', 'did they', ["didn't they", 'do they', 'were they'], 'A negative sentence takes a positive tag.'],
    ['He is the boy ___ bicycle was stolen.', 'whose', ['who', 'which', 'whom'], '"Whose" shows the bicycle belongs to the boy.'],
    ['This is the book ___ I borrowed from the library.', 'which', ['who', 'whose', 'where'], 'We use "which" for things.'],
    ['___ it was raining heavily, the match went on.', 'Although', ['Because', 'Unless', 'So'], 'Two ideas that do not match: "Although".'],
    ['You will be late ___ you hurry.', 'unless', ['if', 'because', 'although'], '"Unless" means "if...not".'],
    ['The soup was ___ hot that I could not drink it.', 'so', ['too', 'very', 'such'], '"so...that" shows a result.'],
    ['The bag is too heavy for me ___.', 'to carry', ['carrying', 'carry', 'to carrying'], '"too...to" is followed by the base verb.'],
    ['I would rather walk ___ take the crowded bus.', 'than', ['then', 'to', 'from'], '"would rather...than".'],
    ['Priya is the ___ of the three sisters.', 'tallest', ['taller', 'tall', 'most tall'], 'Three or more: use "-est".'],
    ['Of the two answers, this one is ___.', 'better', ['best', 'good', 'more better'], 'Comparing two: "better".'],
    ['There are ___ people at the beach today than yesterday.', 'fewer', ['less', 'little', 'least'], 'People can be counted, so "fewer".'],
    ['The teacher, together with her pupils, ___ planting trees.', 'is', ['are', 'were', 'have'], 'The main subject is "the teacher" (one).'],
    ['Ali and his brother ___ to school every day.', 'cycle', ['cycles', 'cycling', 'is cycling'], 'Two people: "cycle".'],
    ['"I am tired," said Sam. Sam said that he ___ tired.', 'was', ['is', 'am', 'were'], 'In reported speech, "am" becomes "was".'],
    ['The thief was caught ___ the police.', 'by', ['from', 'with', 'of'], 'In a passive sentence, the doer comes after "by".'],
    ['She has lived in Singapore ___ 2019.', 'since', ['for', 'from', 'on'], '"Since" goes with a point in time.'],
    ['We have waited here ___ two hours.', 'for', ['since', 'from', 'at'], '"For" goes with a length of time.'],
    ['Not only did he win the race, ___ he also broke the record.', 'but', ['and', 'so', 'or'], '"Not only...but also".'],
    ['The cake ___ by my grandmother yesterday.', 'was baked', ['baked', 'is baked', 'has baked'], 'Passive, past: "was baked".'],
    ['If I ___ a bird, I would fly to the moon.', 'were', ['am', 'was being', 'will be'], 'For something imaginary we say "If I were".'],
    ['None of the milk ___ spilt.', 'was', ['were', 'are', 'have'], 'Milk cannot be counted, so "none of the milk was".'],
  ];
  const VOC = [
    ['reluctant', 'not wanting to do something'], ['astonished', 'very surprised'], ['cautious', 'careful to avoid danger'], ['diligent', 'hard-working'], ['eager', 'keen and excited'],
    ['vanish', 'disappear suddenly'], ['scurry', 'run with quick small steps'], ['gigantic', 'extremely large'], ['timid', 'shy and easily frightened'], ['devour', 'eat hungrily'],
    ['ancient', 'very old'], ['glance', 'take a quick look'], ['stubborn', 'refusing to change your mind'], ['triumphant', 'happy after winning'], ['peculiar', 'strange or odd'],
    ['drowsy', 'sleepy'], ['grateful', 'thankful'], ['hesitate', 'pause before doing something'], ['mischievous', 'playfully naughty'], ['plead', 'beg'],
    ['soaked', 'completely wet'], ['sprint', 'run very fast for a short distance'], ['wail', 'cry loudly'], ['frail', 'weak'], ['assist', 'help'],
  ];
  const VOCX = [
    ['The ___ boy hid behind his mother when he saw the stranger.', 'timid', ['triumphant', 'gigantic', 'diligent']],
    ['After the long walk, the hungry hikers ___ their food in minutes.', 'devoured', ['vanished', 'pleaded', 'glanced']],
    ['Raju was ___ to jump into the cold pool.', 'reluctant', ['eager', 'soaked', 'peculiar']],
    ['The magician waved his wand and the rabbit ___.', 'vanished', ['scurried', 'wailed', 'devoured']],
    ['The ___ pupil always finishes her homework before playing.', 'diligent', ['mischievous', 'drowsy', 'frail']],
    ['We were ___ to see snow in Singapore!', 'astonished', ['reluctant', 'cautious', 'grateful']],
    ['The ___ puppy chewed up Father\'s slippers.', 'mischievous', ['diligent', 'grateful', 'triumphant']],
    ['Be ___ when you cross the busy road.', 'cautious', ['stubborn', 'gigantic', 'drowsy']],
    ['The mice ___ into their hole when the cat appeared.', 'scurried', ['devoured', 'pleaded', 'hesitated']],
    ['The ___ old man needed a walking stick.', 'frail', ['gigantic', 'eager', 'triumphant']],
    ['Mei Ling ___ at her watch and realised she was late.', 'glanced', ['sprinted', 'wailed', 'vanished']],
    ['The team was ___ after winning the championship.', 'triumphant', ['timid', 'frail', 'reluctant']],
  ];
  const SYNH = [
    ['It was raining heavily.', 'We still went to the park.', 'Although', ['Although it was raining heavily, we still went to the park.', 'Although it was raining heavily, we went to the park.']],
    ['You must study hard.', 'You will not pass the test.', 'Unless', ['Unless you study hard, you will not pass the test.']],
    ['The box was very heavy.', 'Tom could not lift it.', 'too', ['The box was too heavy for Tom to lift.']],
    ['The soup was very hot.', 'I could not drink it.', 'so...that', ['The soup was so hot that I could not drink it.']],
    ['Ali did not go to the party.', 'Ben did not go to the party.', 'Neither', ['Neither Ali nor Ben went to the party.']],
    ['Sarah can sing.', 'Sarah can dance.', 'Not only', ['Not only can Sarah sing but she can also dance.', 'Not only can Sarah sing, but she can also dance.', 'Not only can Sarah sing but also dance.']],
    ['This is the house.', 'My grandmother lives in it.', 'where', ['This is the house where my grandmother lives.']],
    ['The girl is my classmate.', 'Her bag is red.', 'whose', ['The girl whose bag is red is my classmate.']],
    ['The cake was delicious.', 'Mother baked it.', 'which', ['The cake which Mother baked was delicious.']],
    ['"I am hungry," said Raju.', '(Begin: Raju said that...)', 'said that', ['Raju said that he was hungry.']],
    ['The boy broke the window.', '(Begin: The window...)', 'was', ['The window was broken by the boy.']],
    ['Daniel finished his homework.', 'Then he watched television.', 'After', ['After finishing his homework, Daniel watched television.', 'After Daniel finished his homework, he watched television.', 'After he finished his homework, Daniel watched television.']],
    ['Hui Min was ill.', 'She went to school.', 'In spite of', ['In spite of being ill, Hui Min went to school.', 'In spite of her illness, Hui Min went to school.']],
    ['The bus came.', 'We had waited for half an hour.', 'before', ['We had waited for half an hour before the bus came.']],
    ['Mr Tan is a doctor.', 'He lives next door.', 'who', ['Mr Tan, who lives next door, is a doctor.', 'Mr Tan who lives next door is a doctor.']],
    ['The puzzle was very easy.', 'A young child could solve it.', 'enough', ['The puzzle was easy enough for a young child to solve.']],
    ['You can have the red cup.', 'You can have the blue cup.', 'either', ['You can have either the red cup or the blue cup.', 'You can have either the red or the blue cup.']],
    ['Aisha was very tired.', 'She fell asleep at once.', 'so...that', ['Aisha was so tired that she fell asleep at once.']],
  ];
  const SPELLH = [
    ['necessary', 'neccessary', 'It is ___ to bring a water bottle on the trip.'], ['separate', 'seperate', 'Please keep the red and blue beads ___.'], ['restaurant', 'restaurent', 'We had dinner at a new ___.'],
    ['disappear', 'dissappear', 'The rainbow began to ___ slowly.'], ['embarrassed', 'embarassed', 'Ben felt ___ when he tripped on stage.'], ['government', 'goverment', 'The ___ built a new park in our town.'],
    ['beginning', 'begining', 'At the ___ of the story, the prince was lost.'], ['business', 'buisness', 'My uncle runs a small ___.'], ['calendar', 'calender', 'Mother marked my birthday on the ___.'],
    ['definitely', 'definately', 'I will ___ come to your party.'], ['environment', 'enviroment', 'We must take care of our ___.'], ['immediately', 'immediatly', 'The firemen came ___.'],
    ['interesting', 'intresting', 'The museum trip was very ___.'], ['knowledge', 'knowlege', 'Reading books increases your ___.'], ['neighbour', 'neighbor', 'Our ___ has a friendly dog.'],
    ['occasion', 'ocassion', 'A wedding is a special ___.'], ['probably', 'probly', 'It will ___ rain this afternoon.'], ['receive', 'recieve', 'Did you ___ my letter?'],
    ['recommend', 'reccomend', 'I ___ this book to all my friends.'], ['sincerely', 'sincerly', 'The letter ended with "Yours ___".'], ['successful', 'succesful', 'The school concert was very ___.'],
    ['temperature', 'temprature', 'The ___ dropped after the storm.'], ['vegetable', 'vegtable', 'Spinach is my favourite ___.'], ['weird', 'wierd', 'We heard a ___ sound in the attic.'],
    ['accidentally', 'accidently', 'I ___ stepped on the cat\'s tail.'], ['excitement', 'excitment', 'The children shouted with ___.'], ['tongue', 'tounge', 'The frog caught the fly with its long ___.'],
  ];
  const CLOZEH = [
    { title: 'The science fair', text: 'Ethan had been working on his volcano project for (1) weeks. On the morning of the science fair, he carefully (2) the model into the school hall. When it was his turn, he poured vinegar into the crater. To his (3), nothing happened! Ethan felt his face turn red. Then he realised he had (4) to add the baking soda. He quickly added it and the volcano erupted, (5) foam everywhere. Everyone burst out laughing and clapping.', blanks: ['three', 'carried', 'horror', 'forgotten', 'spilling'], extra: ['delight', 'remembered', 'throwing', 'dragged', 'never'] },
    { title: 'Lost in the market', text: 'The wet market was (1) with people. Siti held tightly to her mother\'s hand, but when she stopped to look at a tank of crabs, her mother (2) into the crowd. Siti looked around (3) but could not see her anywhere. She remembered what her teacher had said: stay where you are and ask a (4) adult for help. She went up to the fish seller and explained what had happened. Five minutes later, her mother came rushing back, looking very (5).', blanks: ['crowded', 'disappeared', 'anxiously', 'trustworthy', 'relieved'], extra: ['empty', 'calmly', 'stranger', 'appeared', 'annoyed'] },
    { title: 'The new pupil', text: 'On the first day of term, a new girl named Ana joined our class. She had just moved (1) Brazil and could not speak much English. During recess, she sat (2) in a corner while the rest of us played. I felt sorry for her, so I (3) her to join our game of five stones. At first she was shy, but soon she was laughing (4) us. Now she is one of my (5) friends.', blanks: ['from', 'alone', 'invited', 'with', 'closest'], extra: ['to', 'together', 'ignored', 'at', 'worst'] },
  ];
  const COMPREH = [
    { title: 'The secret garden club', text: 'Every Wednesday after school, Marcus and four of his classmates met behind the school canteen. They called themselves the Secret Garden Club, although it was not really a secret: Mr Rahman, the school gardener, had given them permission to use an empty plot of land. At first, nothing they planted would grow. The soil was hard and dry, and the hot afternoon sun scorched the young seedlings. Instead of giving up, Marcus suggested that they mix compost from the canteen\'s fruit peels into the soil and build a simple shade with old umbrellas. Within a month, tiny green shoots appeared. By the end of the year, the club had grown enough kang kong for the canteen to cook a dish for the whole school.',
      qs: [['Why was the club not really a secret?', 'Mr Rahman knew about it and gave permission', ['everyone in school was a member', 'they met in the canteen', 'they told the principal']], ['Why did the seedlings not grow at first?', 'the soil was hard and the sun was too hot', ['they forgot to water them', 'birds ate them', 'the seeds were too old']], ['What does "scorched" most likely mean?', 'burnt or dried up by heat', ['watered gently', 'covered with soil', 'eaten by insects']], ['Which word best describes Marcus?', 'resourceful', ['lazy', 'careless', 'impatient']], ['What can we learn from the story?', 'do not give up when things go wrong', ['always eat your vegetables', 'umbrellas are useful in the rain', 'gardening is easy']]] },
    { title: 'Grandpa\'s radio', text: 'When Grandpa moved in with us, he brought along an old wooden radio that crackled whenever he turned the knob. My sister and I thought it was strange that he listened to it every evening when he could simply use a phone. One night, the power went out across our whole estate. The lights, the television and the Wi-Fi all stopped working, and our phones were running low on battery. Grandpa calmly took out a few batteries, slotted them into his radio, and tuned it to the news. Within minutes, we learnt that the power would be restored in two hours. My sister and I looked at each other sheepishly. That old radio did not seem so strange anymore.',
      qs: [['What did the children think about Grandpa\'s radio at first?', 'it was strange', ['it was beautiful', 'it was expensive', 'it was broken']], ['Why could the family not use their phones to find out what happened?', 'the phones were low on battery and there was no Wi-Fi', ['the phones were lost', 'Grandpa took the phones', 'the phones were switched off']], ['How did Grandpa react to the power cut?', 'calmly', ['angrily', 'fearfully', 'excitedly']], ['Why did the children look at each other "sheepishly"?', 'they felt a little embarrassed', ['they were very angry', 'they were sleepy', 'they wanted to laugh at Grandpa']], ['What is the main idea of the story?', 'old things can still be useful', ['power cuts are dangerous', 'radios are better than phones in every way', 'Grandpa likes the news']]] },
    { title: 'The honest cashier', text: 'Mrs Lee had been a cashier at the neighbourhood supermarket for twenty years. One busy Saturday, a young man paid for his groceries with a fifty-dollar note and hurried off before she could give him his change. Mrs Lee put the $32.60 in an envelope and wrote "For the young man in the blue cap" on it. For three weeks, she kept it in her drawer. Her colleagues teased her and said he would never come back. Then one afternoon, the young man returned to buy bread. Mrs Lee waved the envelope at him. He was so touched that he wrote a letter to the newspaper, and soon the whole neighbourhood knew about the honest cashier.',
      qs: [['How much did the young man\'s groceries cost?', '$17.40', ['$32.60', '$50.00', '$82.60']], ['Why did the young man not get his change?', 'he left in a hurry', ['Mrs Lee forgot', 'he did not want it', 'the cashier ran out of money']], ['How did Mrs Lee\'s colleagues feel about her keeping the envelope?', 'they thought it was pointless', ['they were proud of her', 'they were jealous', 'they wanted the money']], ['What does "touched" mean in the story?', 'moved and grateful', ['hit lightly', 'angry', 'confused']], ['How did the neighbourhood learn about Mrs Lee?', 'the young man wrote to the newspaper', ['she told everyone', 'her colleagues told them', 'it was on the radio']]] },
  ];

  function mcq(r, q, a, w, e) { const options = r.shuffle([a, ...w]); return { kind: 'mcq', prompt: q, options, answer: options.indexOf(a), explain: e || `The answer is "${a}".` }; }
  function bank(id, r) {
    if (id === 'grammar') return GR.map(([s, a, w, e]) => mcq(r, s, a, w, e));
    if (id === 'vocab') return G.VocabSentences.hard(r);
    if (id === 'synthesis') return SYNH.map(([a, b, w, ans]) => ({ kind: 'text', long: true, prompt: `${a} ${b}`, instruction: `Rewrite as one sentence using "${w}".`, answer: ans, explain: `One good answer: ${ans[0]}` }));
    if (id === 'editing') return SPELLH.map(([right, wrong, s]) => ({ kind: 'text', prompt: s.replace('___', `[[${wrong}]]`), instruction: 'The underlined word is spelt wrongly. Write it correctly.', answer: [right], explain: `The correct spelling is "${right}".` }));
    return [];
  }
  G.EnglishHard = { bank, CLOZEH, COMPREH };
})(typeof window !== 'undefined' ? window : globalThis);
