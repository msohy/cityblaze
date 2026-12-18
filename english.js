// English components for Primary 2 and 3: built-in question banks, plus fresh sets from Claude when available.
(function (G) {
  const NAMES = ['Ali', 'Mei Ling', 'Raju', 'Sarah', 'Wei Jie', 'Aisha', 'Ben', 'Priya', 'Hui Min', 'Daniel', 'Nurul', 'Ethan'];

  const COMPONENTS = [
    { id: 'grammar', name: 'Grammar', blurb: 'Pick the right word to finish each sentence.' },
    { id: 'vocab', name: 'Vocabulary', blurb: 'Choose the best word to complete each sentence.' },
    { id: 'cloze', name: 'Comprehension cloze', blurb: 'Read the story and fill in each blank.' },
    { id: 'synthesis', name: 'Synthesis', blurb: 'Join two sentences into one, using the word given.' },
    { id: 'editing', name: 'Editing', blurb: 'Find the spelling mistake and write the word correctly.' },
    { id: 'compre', name: 'Reading comprehension', blurb: 'Read the passage and answer the questions.' },
  ];

  // ---------- Grammar ----------
  const VERBS = [
    ['go', 'went', 'going', 'goes', 'to the market'], ['eat', 'ate', 'eating', 'eats', 'a sandwich'], ['see', 'saw', 'seeing', 'sees', 'a rainbow'],
    ['run', 'ran', 'running', 'runs', 'to the bus stop'], ['swim', 'swam', 'swimming', 'swims', 'in the pool'], ['buy', 'bought', 'buying', 'buys', 'a new bag'],
    ['write', 'wrote', 'writing', 'writes', 'a letter'], ['drink', 'drank', 'drinking', 'drinks', 'some milk'], ['sing', 'sang', 'singing', 'sings', 'a song'],
    ['draw', 'drew', 'drawing', 'draws', 'a cat'], ['bring', 'brought', 'bringing', 'brings', 'an umbrella'], ['catch', 'caught', 'catching', 'catches', 'the ball'],
    ['fly', 'flew', 'flying', 'flies', 'a kite'], ['make', 'made', 'making', 'makes', 'a card'], ['take', 'took', 'taking', 'takes', 'a photo'],
    ['ride', 'rode', 'riding', 'rides', 'a bicycle'], ['build', 'built', 'building', 'builds', 'a sandcastle'], ['find', 'found', 'finding', 'finds', 'a shiny shell'],
    ['wear', 'wore', 'wearing', 'wears', 'a red cap'], ['sit', 'sat', 'sitting', 'sits', 'on the bench'], ['throw', 'threw', 'throwing', 'throws', 'the rubbish away'],
    ['carry', 'carried', 'carrying', 'carries', 'a heavy box'], ['cry', 'cried', 'crying', 'cries', 'loudly'], ['jump', 'jumped', 'jumping', 'jumps', 'over the drain'],
    ['bake', 'baked', 'baking', 'bakes', 'a cake'], ['wash', 'washed', 'washing', 'washes', 'the dishes'], ['feed', 'fed', 'feeding', 'feeds', 'the fish'],
  ];
  const NOUNS = [
    ['box', 'boxes'], ['baby', 'babies'], ['knife', 'knives'], ['child', 'children'], ['mouse', 'mice'], ['tooth', 'teeth'], ['leaf', 'leaves'], ['bus', 'buses'],
    ['dish', 'dishes'], ['story', 'stories'], ['foot', 'feet'], ['man', 'men'], ['potato', 'potatoes'], ['sheep', 'sheep'], ['glass', 'glasses'], ['toy', 'toys'],
    ['key', 'keys'], ['wolf', 'wolves'], ['goose', 'geese'], ['woman', 'women'], ['cherry', 'cherries'], ['watch', 'watches'], ['tomato', 'tomatoes'], ['monkey', 'monkeys'],
  ];
  function wrongPlurals(sing, pl) {
    const c = [sing + 's', sing + 'es', sing.replace(/y$/, 'ies'), sing.replace(/f(e)?$/, 'ves'), pl + 's', sing];
    return c.filter((x) => x !== pl);
  }
  const GRAMMAR_FIXED = [
    ['The children ___ playing in the field.', 'are', ['is', 'was', 'be'], '"Children" is more than one, so we use "are".'],
    ['My sister ___ a pet rabbit.', 'has', ['have', 'having', 'had been'], 'One person (my sister) goes with "has".'],
    ['There ___ many birds in the tree.', 'are', ['is', 'was', 'be'], '"Many birds" is more than one, so we use "are".'],
    ['Each of the boys ___ a ball.', 'has', ['have', 'are having', 'were'], '"Each" means one at a time, so we use "has".'],
    ['Neither Tom nor his friends ___ late.', 'were', ['was', 'is', 'has'], 'The verb agrees with "friends", which is more than one.'],
    ['Mother gave ___ a big hug.', 'me', ['I', 'my', 'mine'], 'After "gave", we use "me".'],
    ['This pencil case is ___.', 'mine', ['my', 'me', 'I'], '"Mine" stands alone at the end of a sentence.'],
    ['Sam and ___ went to the zoo.', 'I', ['me', 'my', 'mine'], 'Take away "Sam and": "I went to the zoo."'],
    ['The dog wagged ___ tail happily.', 'its', ["it's", 'his', 'their'], '"Its" shows something belongs to the dog. "It\'s" means "it is".'],
    ['The twins forgot ___ homework.', 'their', ['there', "they're", 'them'], '"Their" shows something belongs to them.'],
    ['The cat is hiding ___ the table.', 'under', ['on', 'at', 'with'], 'The cat is below the table, so "under".'],
    ['We have lessons ___ Monday.', 'on', ['in', 'at', 'by'], 'We use "on" with days.'],
    ['My birthday is ___ June.', 'in', ['on', 'at', 'by'], 'We use "in" with months.'],
    ['School starts ___ 7.30 a.m.', 'at', ['in', 'on', 'by'], 'We use "at" with clock times.'],
    ['The ball rolled ___ the two cars.', 'between', ['among', 'into', 'over'], '"Between" is for two things.'],
    ['I wanted to play outside ___ it was raining.', 'but', ['and', 'so', 'because'], 'The two ideas are opposite, so we use "but".'],
    ['She was hungry, ___ she ate a sandwich.', 'so', ['but', 'or', 'because'], 'Eating is the result of being hungry, so "so".'],
    ['He stayed at home ___ he was sick.', 'because', ['so', 'but', 'or'], 'Being sick is the reason, so "because".'],
    ['Would you like tea ___ coffee?', 'or', ['and', 'but', 'so'], 'We use "or" when there is a choice.'],
    ['___ is your birthday?', 'When', ['Who', 'Where', 'Which'], 'We ask "when" about time.'],
    ['___ is your school bag? It is in the car.', 'Where', ['When', 'Who', 'What'], 'We ask "where" about places.'],
    ['___ book is this? It is Ali\'s.', 'Whose', ['Who', 'Which', 'What'], 'We ask "whose" about who owns something.'],
    ['Tom is ___ than his brother.', 'taller', ['tall', 'tallest', 'more tall'], 'Comparing two people uses "-er": taller.'],
    ['This is the ___ cake I have ever eaten!', 'best', ['good', 'better', 'goodest'], '"Best" is the top of good, better, best.'],
    ['An elephant is ___ than a horse.', 'heavier', ['heavy', 'heaviest', 'more heavy'], 'Two things compared: "heavier".'],
    ['Mount Everest is the ___ mountain in the world.', 'highest', ['high', 'higher', 'most high'], 'The top of all: "highest".'],
    ['I saw ___ owl in the tree last night.', 'an', ['a', 'two', 'some'], '"Owl" begins with a vowel sound, so "an".'],
    ['She bought ___ umbrella yesterday.', 'an', ['a', 'many', 'few'], '"Umbrella" begins with a vowel sound, so "an".'],
    ['He waited for ___ hour.', 'an', ['a', 'many', 'two'], '"Hour" begins with a vowel sound (the h is silent).'],
    ['There is ___ milk left in the bottle.', 'a little', ['a few', 'many', 'several'], 'Milk cannot be counted, so "a little".'],
    ['There are ___ apples in the basket.', 'a few', ['a little', 'much', 'any'], 'Apples can be counted, so "a few".'],
    ['How ___ water do you drink each day?', 'much', ['many', 'few', 'lot'], 'Water cannot be counted, so "much".'],
    ['The boy ran ___ to catch the bus.', 'quickly', ['quick', 'quicker', 'quickest'], '"Quickly" tells us how he ran.'],
    ['She sang ___ at the concert.', 'beautifully', ['beautiful', 'beauty', 'beautify'], '"Beautifully" tells us how she sang.'],
    ['If it rains, we ___ stay indoors.', 'will', ['would', 'was', 'did'], '"If it rains..." talks about the future, so "will".'],
  ];

  function grammarBank(r) {
    const out = GRAMMAR_FIXED.map(([s, a, w, e]) => ({ kind: 'mcq', prompt: s, options: r.shuffle([a, ...w]), correct: a, explain: e }));
    for (const v of VERBS) {
      const n = r.pick(NAMES);
      out.push({ kind: 'mcq', prompt: `Yesterday, ${n} ___ ${v[4]}.`, options: r.shuffle([v[1], v[0], v[2], v[3]]), correct: v[1], explain: `"Yesterday" means the past, so we use "${v[1]}".` });
      out.push({ kind: 'mcq', prompt: `Look! ${n} is ___ ${v[4]}.`, options: r.shuffle([v[2], v[0], v[1], v[3]]), correct: v[2], explain: `After "is", we use the -ing word: "${v[2]}".` });
      out.push({ kind: 'mcq', prompt: `${n} ___ ${v[4]} every Saturday.`, options: r.shuffle([v[3], v[0], v[1], v[2]]), correct: v[3], explain: `One person doing something often: "${v[3]}".` });
    }
    for (const [s, p] of NOUNS) {
      const n = r.int(2, 9);
      const w = r.sample([...new Set(wrongPlurals(s, p))], 3);
      out.push({ kind: 'mcq', prompt: `There are ${['two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'][n - 2]} ___ in the picture.`, options: r.shuffle([p, ...w]), correct: p, explain: `The plural of "${s}" is "${p}".` });
    }
    return out.map((q) => Object.assign(q, { answer: q.options.indexOf(q.correct) }));
  }

  // ---------- Vocabulary ----------
  const MEANINGS = [
    ['enormous', 'very big'], ['tiny', 'very small'], ['furious', 'very angry'], ['delighted', 'very happy'], ['exhausted', 'very tired'], ['terrified', 'very scared'],
    ['ancient', 'very old'], ['brave', 'not afraid'], ['curious', 'wanting to know more'], ['generous', 'happy to share'], ['gloomy', 'dark and sad'], ['hurry', 'move quickly'],
    ['whisper', 'speak very softly'], ['giggle', 'laugh in a silly way'], ['peek', 'look quickly'], ['munch', 'chew noisily'], ['shiver', 'shake with cold'], ['stroll', 'walk slowly'],
    ['damp', 'a little wet'], ['fragile', 'easy to break'], ['polite', 'having good manners'], ['clumsy', 'often dropping or bumping things'], ['enjoy', 'like doing something'], ['gather', 'come together'],
    ['grab', 'take quickly'], ['nervous', 'worried and jumpy'], ['scold', 'speak angrily to someone'], ['sparkle', 'shine brightly'], ['wander', 'walk around with no plan'], ['weep', 'cry'],
    ['spotless', 'very clean'], ['crowded', 'full of people'], ['sturdy', 'strong and not easily broken'], ['mend', 'repair'], ['gobble', 'eat quickly'], ['soar', 'fly high'],
    ['patient', 'able to wait calmly'], ['puzzled', 'confused'], ['rush', 'go very fast'], ['silent', 'with no sound'],
  ];
  const OPPOSITES = [
    ['early', 'late'], ['heavy', 'light'], ['shallow', 'deep'], ['noisy', 'quiet'], ['rough', 'smooth'], ['empty', 'full'], ['cheap', 'expensive'], ['narrow', 'wide'],
    ['arrive', 'leave'], ['remember', 'forget'], ['borrow', 'lend'], ['push', 'pull'], ['float', 'sink'], ['tidy', 'messy'], ['strong', 'weak'], ['loose', 'tight'],
    ['awake', 'asleep'], ['entrance', 'exit'], ['victory', 'defeat'], ['ancient', 'modern'], ['generous', 'selfish'], ['brave', 'cowardly'], ['laugh', 'cry'], ['sharp', 'blunt'],
  ];
  const CONTEXT = [
    ['The puppy was so ___ that it fitted in my palm.', 'tiny', ['enormous', 'noisy', 'ancient']],
    ['Please ___ in the library so you do not disturb others.', 'whisper', ['shout', 'giggle', 'munch']],
    ['After the long race, Raju felt ___.', 'exhausted', ['delighted', 'fragile', 'spotless']],
    ['Handle the glass vase carefully because it is ___.', 'fragile', ['sturdy', 'damp', 'gloomy']],
    ['The bus was so ___ that we had to stand.', 'crowded', ['empty', 'silent', 'shallow']],
    ['Grandpa sat on the porch to ___ the cool breeze.', 'enjoy', ['scold', 'mend', 'grab']],
    ['The ___ girl wanted to know how rainbows are formed.', 'curious', ['clumsy', 'furious', 'tiny']],
    ['Mother asked me to ___ my torn shirt with a needle and thread.', 'mend', ['soar', 'stroll', 'weep']],
    ['The eagle spread its wings and began to ___ above the trees.', 'soar', ['sink', 'crawl', 'munch']],
    ['The ___ boy knocked over the jug of water again.', 'clumsy', ['patient', 'polite', 'brave']],
    ['It is ___ to say "thank you" when someone helps you.', 'polite', ['rude', 'gloomy', 'fragile']],
    ['The children ___ around the teacher to listen to the story.', 'gathered', ['scolded', 'wandered', 'shivered']],
    ['We ___ in the cold rain while waiting for the bus.', 'shivered', ['giggled', 'sparkled', 'gobbled']],
    ['The stars ___ in the night sky.', 'sparkled', ['munched', 'whispered', 'hurried']],
    ['Wei Jie was ___ when he could not find his way home.', 'terrified', ['delighted', 'generous', 'polite']],
    ['The hungry boy ___ his lunch in two minutes.', 'gobbled', ['peeked', 'mended', 'soared']],
    ['The firefighter was ___ and ran into the burning house to save the cat.', 'brave', ['clumsy', 'puzzled', 'nervous']],
    ['Aisha was ___ by the tricky riddle.', 'puzzled', ['spotless', 'sturdy', 'shallow']],
    ['The kitchen was ___ after we cleaned it.', 'spotless', ['crowded', 'damp', 'messy']],
    ['Mr Tan built a ___ table that will last for many years.', 'sturdy', ['fragile', 'tiny', 'gloomy']],
    ['The towel is still ___ because it did not dry completely.', 'damp', ['spotless', 'ancient', 'enormous']],
    ['Our class went to the museum to see ___ coins from long ago.', 'ancient', ['modern', 'damp', 'curious']],
    ['Please be ___ and wait for your turn.', 'patient', ['furious', 'clumsy', 'crowded']],
    ['Priya felt ___ before her piano exam.', 'nervous', ['spotless', 'sturdy', 'ancient']],
  ];
  function vocabBank(r) { return G.VocabSentences.normal(r); }

  // ---------- Comprehension cloze (passage with 5 blanks and a word box) ----------
  const CLOZE = [
    { title: 'A rainy day', text: 'It was a rainy Saturday. Mei Ling could not go (1) to play. She sat by the window and (2) at the raindrops. Then she had an idea. She took out her (3) and began to paint a rainbow. When her mother saw the painting, she (4) and said it was beautiful. Mei Ling was so (5) that she forgot all about the rain.', blanks: ['outside', 'looked', 'paints', 'smiled', 'happy'], extra: ['inside', 'cried', 'angry', 'shoes'] },
    { title: 'The lost puppy', text: 'On his way home, Raju heard a soft (1) under a car. He bent down and saw a small, wet puppy. It was (2) with cold. Raju gently picked it up and (3) it in his jacket. He brought it home and gave it some warm (4). The next day, Raju put up posters and soon the puppy\'s owner came to (5) it home.', blanks: ['bark', 'shivering', 'wrapped', 'milk', 'take'], extra: ['laughing', 'threw', 'sand', 'shout'] },
    { title: 'Sports Day', text: 'Today was Sports Day. Sarah was taking part in the 100-metre (1). When the whistle blew, she ran as (2) as she could. Halfway through, she tripped and (3). Her knee hurt, but she got up and kept running. She did not win, but everyone (4) loudly for her. Her teacher said she was very (5).', blanks: ['race', 'fast', 'fell', 'cheered', 'brave'], extra: ['slowly', 'swam', 'lazy', 'song'] },
    { title: 'Baking cookies', text: 'Ben and his grandmother decided to (1) some cookies. First, they mixed flour, sugar and (2) in a big bowl. Ben used a spoon to (3) the mixture. Grandmother put the cookies into the (4). Soon, the whole kitchen (5) wonderful. Ben could not wait to taste them.', blanks: ['bake', 'butter', 'stir', 'oven', 'smelled'], extra: ['fridge', 'paint', 'sounded', 'water'] },
    { title: 'At the zoo', text: 'Our class went to the zoo last Friday. First, we (1) the elephants. They were spraying water with their long (2). Next, we saw the monkeys (3) from branch to branch. Hui Min laughed when a monkey made a funny (4). At the end of the day, we were tired but (5).', blanks: ['visited', 'trunks', 'swinging', 'face', 'happy'], extra: ['tails', 'sleeping', 'angry', 'cooked'] },
    { title: 'The broken vase', text: 'Daniel was playing with a ball in the living room. Mother had told him (1) times not to do so. Suddenly, the ball hit a vase and it (2) into pieces. Daniel felt (3). He knew he had to tell the (4). When Mother came home, he said sorry. Mother was glad that he was (5).', blanks: ['many', 'broke', 'scared', 'truth', 'honest'], extra: ['few', 'flew', 'proud', 'lie'] },
    { title: 'Planting a seed', text: 'Aisha planted a bean seed in a small (1). She watered it every (2). After a few days, a tiny green shoot (3) out of the soil. Aisha placed the pot near the window so that it could get enough (4). Two weeks later, the plant had grown many leaves. Aisha was (5) of her plant.', blanks: ['pot', 'morning', 'popped', 'sunlight', 'proud'], extra: ['plate', 'night', 'sad', 'sank'] },
    { title: 'A trip to the library', text: 'Every Saturday, Ethan goes to the library with his father. He likes to (1) books about space. Last week, he borrowed a book about the (2). He learnt that it goes around the Earth. Ethan has to (3) the books in two weeks. He always keeps them (4) so that other children can enjoy them (5).', blanks: ['read', 'Moon', 'return', 'clean', 'too'], extra: ['eat', 'Sun', 'dirty', 'buy'] },
    { title: 'Helping Grandma', text: 'Grandma was carrying two (1) bags of groceries up the stairs. Wei Jie saw her and (2) to help. He took one bag from her. "Thank you, dear," Grandma said with a (3). When they reached home, Grandma gave him a (4) of sweets. Wei Jie felt good because he had done a (5) deed.', blanks: ['heavy', 'rushed', 'smile', 'packet', 'kind'], extra: ['light', 'frown', 'walked', 'rude'] },
    { title: 'The birthday party', text: 'It was Nurul\'s eighth birthday. Her friends came to her house (1) the afternoon. They played games and sang songs. Then Mother brought out a big chocolate (2) with eight candles. Nurul made a wish and (3) out the candles. Everyone clapped. Nurul (4) her friends for the presents. It was the (5) day ever!', blanks: ['in', 'cake', 'blew', 'thanked', 'best'], extra: ['on', 'worst', 'lit', 'pie'] },
  ];

  // ---------- Synthesis ----------
  const SYN = [
    ['Mei Ling likes apples.', 'She likes oranges too.', 'and', ['Mei Ling likes apples and oranges.', 'Mei Ling likes apples and she likes oranges too.', 'Mei Ling likes apples and oranges too.']],
    ['Tom was tired.', 'He went to bed early.', 'so', ['Tom was tired so he went to bed early.']],
    ['I wanted to go swimming.', 'It was raining.', 'but', ['I wanted to go swimming but it was raining.']],
    ['Raju was late for school.', 'He missed the bus.', 'because', ['Raju was late for school because he missed the bus.']],
    ['The boy is my cousin.', 'He is wearing a red cap.', 'who', ['The boy who is wearing a red cap is my cousin.']],
    ['Sarah washed her hands.', 'She ate her lunch.', 'before', ['Sarah washed her hands before she ate her lunch.', 'Sarah washed her hands before eating her lunch.']],
    ['Ben finished his homework.', 'He played computer games.', 'after', ['Ben played computer games after he finished his homework.', 'After Ben finished his homework, he played computer games.', 'Ben played computer games after finishing his homework.']],
    ['The cake was delicious.', 'The cake was too sweet.', 'but', ['The cake was delicious but it was too sweet.', 'The cake was delicious but too sweet.']],
    ['Aisha was hungry.', 'She made a sandwich.', 'so', ['Aisha was hungry so she made a sandwich.']],
    ['We stayed indoors.', 'It was very hot outside.', 'because', ['We stayed indoors because it was very hot outside.']],
    ['The girl won the race.', 'She is my sister.', 'who', ['The girl who won the race is my sister.']],
    ['Daniel can sing.', 'He can dance.', 'and', ['Daniel can sing and dance.', 'Daniel can sing and he can dance.']],
    ['The shop was closed.', 'We went home.', 'so', ['The shop was closed so we went home.']],
    ['Hui Min studied hard.', 'She did not pass the test.', 'but', ['Hui Min studied hard but she did not pass the test.', 'Hui Min studied hard but did not pass the test.']],
    ['The baby cried.', 'She was hungry.', 'because', ['The baby cried because she was hungry.']],
    ['The man helped us.', 'He lives next door.', 'who', ['The man who lives next door helped us.', 'The man who helped us lives next door.']],
    ['Ethan brushed his teeth.', 'He went to bed.', 'before', ['Ethan brushed his teeth before he went to bed.', 'Ethan brushed his teeth before going to bed.']],
    ['The children cheered.', 'Their team scored a goal.', 'when', ['The children cheered when their team scored a goal.', 'When their team scored a goal, the children cheered.']],
    ['Nurul has a cat.', 'She has a dog.', 'and', ['Nurul has a cat and a dog.', 'Nurul has a cat and she has a dog.']],
    ['Father bought a newspaper.', 'He read it on the train.', 'and', ['Father bought a newspaper and read it on the train.', 'Father bought a newspaper and he read it on the train.']],
    ['The lights went out.', 'We were watching television.', 'while', ['The lights went out while we were watching television.', 'While we were watching television, the lights went out.']],
    ['Wei Jie did not go to school.', 'He was sick.', 'because', ['Wei Jie did not go to school because he was sick.']],
    ['The bag is heavy.', 'I can carry it.', 'but', ['The bag is heavy but I can carry it.']],
    ['It started to rain.', 'We opened our umbrellas.', 'so', ['It started to rain so we opened our umbrellas.']],
    ['The teacher is kind.', 'She teaches us Maths.', 'who', ['The teacher who teaches us Maths is kind.']],
    ['Mother cooked dinner.', 'Father came home.', 'before', ['Mother cooked dinner before Father came home.']],
    ['Priya was reading a book.', 'The phone rang.', 'when', ['Priya was reading a book when the phone rang.', 'When the phone rang, Priya was reading a book.']],
  ];
  function synthesisBank() {
    return SYN.map(([a, b, w, ans]) => ({ kind: 'text', prompt: `${a} ${b}`, instruction: `Join the two sentences using "${w}".`, answer: ans, explain: `One good answer: ${ans[0]}`, long: true }));
  }

  // ---------- Editing (spelling) ----------
  const SPELL = [
    ['beautiful', 'beautifull', 'The garden is full of {} flowers.'], ['because', 'becuase', 'I stayed home {} I was sick.'], ['friend', 'freind', 'My best {} lives next door.'],
    ['different', 'diffrent', 'The twins wore {} shirts.'], ['school', 'scool', 'We walk to {} every morning.'], ['tomorrow', 'tommorow', 'We will go to the beach {}.'],
    ['favourite', 'favourit', 'Blue is my {} colour.'], ['library', 'libary', 'I borrowed three books from the {}.'], ['February', 'Febuary', 'My birthday is in {}.'],
    ['Wednesday', 'Wensday', 'We have art lessons on {}.'], ['which', 'wich', '{} of these bags is yours?'], ['their', 'thier', 'The children packed {} bags.'],
    ['believe', 'beleive', 'I {} that you can do it.'], ['caught', 'cought', 'The goalkeeper {} the ball.'], ['answer', 'anser', 'Raise your hand to {} the question.'],
    ['heard', 'herd', 'I {} a strange noise last night.'], ['animals', 'animels', 'We saw many {} at the zoo.'], ['surprise', 'suprise', 'We planned a {} party for Mother.'],
    ['quickly', 'quikly', 'The rabbit hopped away {}.'], ['family', 'famly', 'My {} went to Malaysia for the holidays.'], ['exercise', 'excercise', 'We do {} every morning.'],
    ['pencil', 'pensil', 'May I borrow your {}?'], ['brought', 'brougth', 'She {} her lunch to school.'], ['thought', 'thougt', 'I {} it would rain today.'],
    ['until', 'untill', 'Please wait here {} I come back.'], ['always', 'allways', 'He {} brushes his teeth before bed.'], ['know', 'no', 'I {} the answer to the riddle.'],
    ['careful', 'carefull', 'Be {} when you cross the road.'], ['minute', 'minit', 'Please wait for a {}.'], ['people', 'peaple', 'Many {} came to the concert.'],
    ['children', 'childen', 'The {} played in the park.'], ['whole', 'hole', 'He ate the {} pizza by himself!'], ['busy', 'bizzy', 'Mother is very {} today.'],
    ['easily', 'easyly', 'She solved the puzzle {}.'], ['early', 'erly', 'We woke up {} to catch the plane.'], ['enough', 'enuff', 'Do we have {} chairs for everyone?'],
    ['island', 'iland', 'Sentosa is an {} in Singapore.'], ['science', 'sience', 'We learnt about plants in {}.'], ['clothes', 'cloths', 'Fold your {} neatly.'],
    ['happened', 'happend', 'What {} to your knee?'], ['stopped', 'stoped', 'The bus {} at the traffic light.'], ['swimming', 'swiming', 'We went {} at the pool.'],
  ];
  function editingBank() {
    return SPELL.map(([right, wrong, s]) => ({ kind: 'text', prompt: s.replace('{}', `[[${wrong}]]`), instruction: 'The underlined word is spelt wrongly. Write it correctly.', answer: [right], explain: `The correct spelling is "${right}".` }));
  }

  // ---------- Reading comprehension ----------
  const COMPRE = [
    { title: 'Kai\'s first fish', text: 'Kai had always wanted a pet. On his eighth birthday, his parents gave him a small goldfish in a round bowl. Kai named it Bubbles. Every morning before school, he fed Bubbles a pinch of fish food. On Saturdays, he helped his father clean the bowl. One day, Kai noticed that Bubbles was not swimming much. He told his father, who found that the water was too cold. They moved the bowl away from the window. By the next day, Bubbles was swimming happily again.',
      qs: [['What pet did Kai get?', 'a goldfish', ['a puppy', 'a kitten', 'a turtle']], ['When did Kai feed Bubbles?', 'every morning before school', ['every night', 'on Saturdays only', 'after dinner']], ['What did Kai do on Saturdays?', 'helped clean the bowl', ['bought fish food', 'went swimming', 'played with friends']], ['Why was Bubbles not swimming much?', 'the water was too cold', ['it was hungry', 'it was sleepy', 'the bowl was too small']], ['Which word best describes Kai?', 'caring', ['lazy', 'selfish', 'careless']]] },
    { title: 'The school garden', text: 'The pupils of Class 3B started a garden behind their school. Their teacher, Mrs Lim, gave each group a small patch of soil. Group One planted chilli, Group Two planted spinach and Group Three planted sunflowers. The pupils took turns to water the plants during recess. After six weeks, the spinach was ready to be picked. The canteen auntie cooked it for the class. The sunflowers grew taller than the pupils! Mrs Lim said that the garden taught them to be patient and responsible.',
      qs: [['Who gave each group a patch of soil?', 'Mrs Lim', ['the canteen auntie', 'the principal', 'Group One']], ['What did Group Two plant?', 'spinach', ['chilli', 'sunflowers', 'tomatoes']], ['When did the pupils water the plants?', 'during recess', ['after school', 'before school', 'on weekends']], ['What happened to the spinach?', 'it was cooked for the class', ['it was sold', 'it was eaten by birds', 'it died']], ['What did the garden teach the pupils?', 'to be patient and responsible', ['to cook', 'to draw', 'to run fast']]] },
    { title: 'A day at the beach', text: 'Last Sunday, Priya\'s family went to East Coast Park. Her father set up a mat under a big tree so they would have some shade. Priya and her brother built a sandcastle with a tall tower. Suddenly, a big wave rushed in and washed half of it away. Her brother was upset, but Priya laughed and said they could build an even bigger one. In the evening, they cycled along the park and watched the sun set over the sea. Priya thought it was a perfect day.',
      qs: [['Where did Priya\'s family go?', 'East Coast Park', ['the zoo', 'a shopping centre', 'the library']], ['Why did Father set up the mat under a tree?', 'to have some shade', ['to stay dry', 'to hide from birds', 'to be near the sea']], ['What happened to the sandcastle?', 'a wave washed half of it away', ['a dog stepped on it', 'it fell over in the wind', 'it was finished']], ['How did Priya feel when the sandcastle was washed away?', 'she did not mind', ['she was very angry', 'she cried', 'she wanted to go home']], ['What did the family do in the evening?', 'cycled and watched the sunset', ['went swimming', 'had a barbecue', 'flew kites']]] },
    { title: 'Grandpa\'s old bicycle', text: 'In the storeroom, Wei Jie found an old blue bicycle covered with dust. "That was mine when I was a boy," said Grandpa. The tyres were flat and the chain was rusty. Together, Wei Jie and Grandpa cleaned the bicycle, pumped the tyres and oiled the chain. It took them the whole afternoon. When they were done, the bicycle looked almost new. Grandpa rode it around the void deck while Wei Jie clapped. Then Grandpa taught Wei Jie how to ride it too.',
      qs: [['Where did Wei Jie find the bicycle?', 'in the storeroom', ['at the void deck', 'in a shop', 'in the park']], ['What colour was the bicycle?', 'blue', ['red', 'green', 'black']], ['What was wrong with the chain?', 'it was rusty', ['it was broken', 'it was missing', 'it was too long']], ['How long did they take to fix the bicycle?', 'the whole afternoon', ['ten minutes', 'one week', 'the whole morning']], ['Who first owned the bicycle?', 'Grandpa', ['Wei Jie', 'Father', 'a neighbour']]] },
    { title: 'The kind stranger', text: 'Aisha was on the bus when she realised she had left her water bottle on the seat at the bus stop. She felt sad because it was a present from her aunt. The next morning, she went back to the bus stop. To her surprise, a lady was sitting there holding the bottle. "I saw a name sticker on it and waited here, hoping you would come back," said the lady. Aisha thanked her many times. She decided that she would also help others whenever she could.',
      qs: [['What did Aisha leave behind?', 'her water bottle', ['her school bag', 'her umbrella', 'her purse']], ['Why was the bottle special?', 'it was a present from her aunt', ['it was very expensive', 'it was new', 'it was her favourite colour']], ['How did the lady know the bottle was Aisha\'s?', 'there was a name sticker on it', ['Aisha told her', 'the bus driver told her', 'she saw Aisha leave it']], ['How did Aisha feel when she saw the lady?', 'surprised', ['angry', 'bored', 'scared']], ['What did Aisha decide to do?', 'help others whenever she could', ['never take the bus again', 'buy a new bottle', 'stay at home']]] },
    { title: 'The class pet', text: 'Class 2A has a pet hamster called Peanut. Every week, a different pupil takes care of Peanut. This week, it is Daniel\'s turn. He gives Peanut fresh water and some seeds every day. Peanut likes to run on its wheel, especially at night. Daniel also cleans the cage on Friday. On Friday afternoon, he passes the job to Siti. Daniel will miss Peanut, but he knows he will get another turn soon.',
      qs: [['What is the class pet?', 'a hamster', ['a rabbit', 'a fish', 'a bird']], ['Whose turn is it this week?', 'Daniel\'s', ['Siti\'s', 'the teacher\'s', 'Peanut\'s']], ['When does Peanut like to run on its wheel?', 'at night', ['in the morning', 'during lessons', 'at recess']], ['What does Daniel do on Friday?', 'cleans the cage', ['takes Peanut home', 'buys seeds', 'gives Peanut a bath']], ['Who takes care of Peanut next?', 'Siti', ['Daniel', 'the teacher', 'the whole class']]] },
  ];

  function mcqFrom(r, q, a, w, explain) {
    const options = r.shuffle([a, ...w]);
    return { kind: 'mcq', prompt: q, options, answer: options.indexOf(a), explain: explain || `The answer is "${a}".` };
  }

  // A fixed order per child so school days walk through the banks without repeats.
  function pickFromBank(bank, seed, date, n) {
    const order = U.rng('order|' + seed).shuffle(bank.map((_, i) => i));
    const start = (U.dayIndex(date) * n) % bank.length;
    return Array.from({ length: n }, (_, i) => bank[order[(start + i) % bank.length]]);
  }

  function builtinSection(id, seed, date, challenge) {
    challenge = challenge || 2;
    const r = U.rng(id + '|' + seed + '|' + date);
    const EH = G.EnglishHard;
    const nHard = { 1: 0, 2: 3, 3: 5 }[challenge];
    const mix = (normal, key) => {
      const hard = EH ? EH.bank(id, U.rng('hb|' + id + seed)) : [];
      const k = hard.length ? nHard : 0;
      const qs = (k ? pickFromBank(hard, seed + key + 'h', date, k) : []).concat(k < 5 ? pickFromBank(normal, seed + key, date, 5 - k) : []);
      return { questions: challenge === 1 ? qs : qs };
    };
    if (id === 'grammar') return mix(grammarBank(U.rng('gb|' + seed)), 'g');
    if (id === 'vocab') return mix(vocabBank(U.rng('vb|' + seed)), 'v');
    if (id === 'synthesis') return mix(synthesisBank(), 's');
    if (id === 'editing') return mix(editingBank(), 'e');
    const hardDay = EH && (challenge === 3 || (challenge === 2 && U.dayIndex(date) % 2 === 0));
    if (id === 'cloze') {
      const p = pickFromBank(hardDay ? EH.CLOZEH : CLOZE, seed + 'c', date, 1)[0];
      const box = r.shuffle([...p.blanks, ...p.extra]);
      return {
        title: p.title, passage: p.text, wordbox: box,
        questions: p.blanks.map((a, i) => mcqFrom(r, `Blank (${i + 1})`, a, r.sample(box.filter((x) => x !== a), 3), `"${a}" fits blank (${i + 1}).`)),
      };
    }
    if (id === 'compre') {
      const p = pickFromBank(hardDay ? EH.COMPREH : COMPRE, seed + 'r', date, 1)[0];
      return { title: p.title, passage: p.text, questions: p.qs.map(([q, a, w]) => mcqFrom(r, q, a, w)) };
    }
  }

  // ---------- Fresh questions from Claude ----------
  function claudePrompt(level, date, avoid, challenge) {
    const yr = 'Primary 3 (age 9)';
    return `You write English practice questions for a ${yr} pupil in Singapore, following the MOE English syllabus style. Today is ${date}. Make every question new and different from common textbook examples. Use British spelling and Singapore names and places.\nDifficulty: ${challenge === 1 ? 'standard school level.' : challenge === 3 ? 'advanced: as hard as the top questions in Singapore school exams and GEP-style practice for this age. Use tricky distractors, less common vocabulary, inference questions, and harder structures (neither...nor, although, unless, too...to, so...that, whose, reported speech, passive voice).' : 'challenging: like the harder half of a Singapore school exam paper for this age, with tricky distractors, some less common words and some inference questions.'}
${avoid ? 'Do not reuse these recent topics: ' + avoid + '\n' : ''}
Return ONLY a JSON object with exactly these keys:
{
 "grammar": [5 items {"q": sentence with ___ for the blank, "options": [4 short options], "answer": exact text of the correct option, "explain": one short child-friendly sentence}],
 "vocab": [5 items in the same shape as grammar; each "q" is a full sentence with ___ where one word is missing, and the 4 options are single words of the same word class, only one of which fits the meaning of the sentence. Do NOT ask for word meanings or opposites],
 "cloze": {"title": short title, "passage": a story of 80-120 words with five blanks written as (1) (2) (3) (4) (5) in order, "blanks": [5 correct words in order], "extra": [3 wrong but plausible words]},
 "synthesis": [5 items {"s1": sentence, "s2": sentence, "word": the joining word or phrase to use (for harder levels use although, unless, neither...nor, too...to, so...that, whose, which, in spite of), "answers": [1-3 fully correct joined sentences]}],
 "editing": [5 items {"sentence": a sentence where exactly one word is misspelt, "wrong": the misspelt word exactly as it appears, "answer": the correct spelling}],
 "compre": {"title": short title, "passage": a story of 120-160 words, "questions": [5 items {"q": question, "options": [4 options], "answer": exact text of the correct option}]}
}
Each MCQ must have exactly one correct option. Keep every option short.`;
  }

  function validMcq(x) {
    return x && typeof x.q === 'string' && Array.isArray(x.options) && x.options.length >= 3 && x.options.length <= 5 && x.options.every((o) => typeof o === 'string') && x.options.includes(x.answer) && new Set(x.options).size === x.options.length;
  }
  function fromClaude(json, seed, date) {
    const r = U.rng('cl|' + seed + date);
    const out = {};
    const mk = (x, instr) => { const options = r.shuffle(x.options.map(String)); return { kind: 'mcq', instruction: instr, prompt: String(x.q), options, answer: options.indexOf(String(x.answer)), explain: x.explain ? String(x.explain) : `The answer is "${x.answer}".` }; };
    try { if (Array.isArray(json.grammar) && json.grammar.length >= 5 && json.grammar.slice(0, 5).every(validMcq)) out.grammar = { questions: json.grammar.slice(0, 5).map((x) => mk(x)), ai: true }; } catch (e) { }
    try { if (Array.isArray(json.vocab) && json.vocab.length >= 5 && json.vocab.slice(0, 5).every(validMcq)) out.vocab = { questions: json.vocab.slice(0, 5).map((x) => mk(x, 'Choose the word that best completes the sentence.')), ai: true }; } catch (e) { }
    try {
      const c = json.cloze;
      if (c && typeof c.passage === 'string' && Array.isArray(c.blanks) && c.blanks.length === 5 && Array.isArray(c.extra) && [1, 2, 3, 4, 5].every((i) => c.passage.includes('(' + i + ')'))) {
        const blanks = c.blanks.map(String), box = r.shuffle([...blanks, ...c.extra.map(String)]);
        if (new Set(box).size === box.length) out.cloze = { title: String(c.title || 'Story'), passage: c.passage, wordbox: box, ai: true, questions: blanks.map((a, i) => mcqFrom(r, `Blank (${i + 1})`, a, r.sample(box.filter((x) => x !== a), 3), `"${a}" fits blank (${i + 1}).`)) };
      }
    } catch (e) { }
    try {
      const s = json.synthesis;
      if (Array.isArray(s) && s.length >= 5 && s.slice(0, 5).every((x) => x && x.s1 && x.s2 && x.word && Array.isArray(x.answers) && x.answers.length)) {
        out.synthesis = { ai: true, questions: s.slice(0, 5).map((x) => ({ kind: 'text', long: true, prompt: `${x.s1} ${x.s2}`, instruction: `Rewrite as one sentence using "${x.word}".`, answer: x.answers.map(String), explain: `One good answer: ${x.answers[0]}` })) };
      }
    } catch (e) { }
    try {
      const e2 = json.editing;
      if (Array.isArray(e2) && e2.length >= 5 && e2.slice(0, 5).every((x) => x && typeof x.sentence === 'string' && x.wrong && x.answer && x.sentence.includes(x.wrong) && U.norm(x.wrong) !== U.norm(x.answer))) {
        out.editing = { ai: true, questions: e2.slice(0, 5).map((x) => ({ kind: 'text', prompt: x.sentence.replace(x.wrong, `[[${x.wrong}]]`), instruction: 'The underlined word is spelt wrongly. Write it correctly.', answer: [String(x.answer)], explain: `The correct spelling is "${x.answer}".` })) };
      }
    } catch (e) { }
    try {
      const c = json.compre;
      if (c && typeof c.passage === 'string' && Array.isArray(c.questions) && c.questions.length >= 5 && c.questions.slice(0, 5).every(validMcq)) {
        out.compre = { ai: true, title: String(c.title || 'Story'), passage: c.passage, questions: c.questions.slice(0, 5).map((x) => mk(x)) };
      }
    } catch (e) { }
    return out;
  }

  async function generateWithClaude(level, date, avoid, challenge) {
    if (!G.claude || !G.claude.use) return null;
    const sample = await Promise.race([G.claude.use('sample'), U.sleep(8000).then(() => null)]);
    if (!sample || !sample.json) return null;
    return await sample.json(claudePrompt(level, date, avoid, challenge || 2), { modelTier: 'default' });
  }

  G.English = { COMPONENTS, builtinSection, fromClaude, generateWithClaude };
})(typeof window !== 'undefined' ? window : globalThis);
