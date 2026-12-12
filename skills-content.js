/* WordBloom Skills Studio: activity content.
   Three school bands: k13 (Klasa 1-3, Pre-A1/A1), k46 (Klasa 4-6, A1-A2), k78 (Klasa 7-8, A2-B1, E8),
   plus one adult band: adult (Dorośli, A2-B2, everyday English, work and travel).
   Each skill has 5 activities of different types. The FIRST activity in every skill is a free sample.
   To add an activity: copy one block of the same "type" and change the text. */
window.WB_SKILLS = {
bands: {
  k13: { name: 'A1', en: 'Starter', level: 'Początkujący', emoji: '🐣' },
  k46: { name: 'A2', en: 'Elementary', level: 'Podstawowy', emoji: '🧭' },
  k78: { name: 'B1', en: 'Intermediate', level: 'Średniozaawansowany', emoji: '🚀' },
  adult: { name: 'B2', en: 'Upper-intermediate · Everyday English', level: 'Codzienny angielski', emoji: '☕' },
  c1: { name: 'C1', en: 'Advanced', level: 'Zaawansowany', emoji: '🎓' }
},
skills: {
  reading:   { en: 'Reading',   pl: 'Czytanie',  emoji: '📖', color: '#2f9e6e', soft: '#e3f6ec', tip: 'Read slowly. Tap any underlined word to see it in Polish.', tipPl: 'Czytaj powoli. Dotknij podkreślonego słowa, aby zobaczyć tłumaczenie.' },
  listening: { en: 'Listening', pl: 'Słuchanie', emoji: '🎧', color: '#c94f9a', soft: '#fbe8f3', tip: 'Listen twice. Use the Slow button to slow it down.', tipPl: 'Posłuchaj dwa razy. Przycisk „Wolniej” zwalnia nagranie.' },
  speaking:  { en: 'Speaking',  pl: 'Mówienie',  emoji: '🗣️', color: '#e5625b', soft: '#fde8e6', tip: 'Speak loudly and clearly. Mistakes are fine - they help you learn!', tipPl: 'Mów głośno i wyraźnie. Błędy są w porządku - pomagają się uczyć!' },
  writing:   { en: 'Writing',   pl: 'Pisanie',   emoji: '✍️', color: '#d98a1c', soft: '#fdf1dc', tip: 'Start with a capital letter. End with a full stop.', tipPl: 'Zacznij wielką literą. Zakończ kropką.' }
},
types: {
  story: ['Read & answer', 'Przeczytaj i odpowiedz'],
  tf: ['True or false?', 'Prawda czy fałsz?'],
  order: ['Put in order', 'Ułóż po kolei'],
  match: ['Match it', 'Połącz w pary'],
  gap: ['Fill the gaps', 'Uzupełnij luki'],
  pick: ['Listen & pick', 'Posłuchaj i wybierz'],
  lmcq: ['Listen & answer', 'Posłuchaj i odpowiedz'],
  dict: ['Dictation', 'Dyktando'],
  lorder: ['Listen & order', 'Posłuchaj i ułóż'],
  ltf: ['Listen: true or false?', 'Posłuchaj: prawda czy fałsz?'],
  repeat: ['Repeat after me', 'Powtórz za mną'],
  picture: ['Talk about the picture', 'Opowiedz o obrazku'],
  challenge: ['Speaking challenge', 'Wyzwanie mówione'],
  roleplay: ['Role-play', 'Scenka'],
  minimal: ['Sound twins', 'Podobne dźwięki'],
  unscramble: ['Build the sentence', 'Ułóż zdanie'],
  spell: ['Spell it', 'Przeliteruj'],
  wgap: ['Write the missing word', 'Wpisz brakujące słowo'],
  fix: ['Fix the mistake', 'Popraw błąd'],
  guided: ['Write your own text', 'Napisz własny tekst']
},
activities: {
/* ============================== KLASA 1-3 ============================== */
k13: {
reading: [
 { id:'r13-1', type:'story', title:'Tom and his cat', pl:'Tom i jego kot',
   text:['This is Tom. He is seven. Tom has got a small black cat. Her name is Luna.','Luna likes milk and fish. She sleeps on Tom\'s bed. In the morning, Luna plays with a red ball.','Tom loves Luna. Luna loves Tom!'],
   gloss:{small:'mały',black:'czarny',cat:'kot',likes:'lubi',milk:'mleko',fish:'ryba',sleeps:'śpi',bed:'łóżko',morning:'rano',plays:'bawi się',ball:'piłka',loves:'kocha'},
   q:[['How old is Tom?',['six','seven','eight'],1],['What colour is Luna?',['white','black','red'],1],['Where does Luna sleep?',['on Tom\'s bed','in the garden','on a chair'],0],['What does Luna play with?',['a red ball','a blue car','a doll'],0]] },
 { id:'r13-2', type:'match', title:'Animals', pl:'Zwierzęta', pairs:[['🐶','dog'],['🐱','cat'],['🐟','fish'],['🐦','bird'],['🐰','rabbit'],['🐴','horse']] },
 { id:'r13-3', type:'tf', title:'My school bag', pl:'Mój plecak',
   text:'My school bag is blue. In my bag there is a pencil case, two books and an apple. My pencil case is green. I have got four pencils and a rubber.',
   items:[['The school bag is blue.',true],['There is a banana in the bag.',false],['There are two books.',true],['The pencil case is red.',false],['There are four pencils.',true]] },
 { id:'r13-4', type:'order', title:'My morning', pl:'Mój poranek', intro:'Put Ola\'s morning in order. / Ułóż poranek Oli po kolei.',
   items:['🛏️ Ola wakes up at seven.','🚿 She washes her face.','🥣 She eats breakfast.','🎒 She takes her school bag.','🚌 She goes to school by bus.'] },
 { id:'r13-5', type:'gap', title:'At the park', pl:'W parku',
   text:'It is a [sunny] day. Kasia is in the [park] with her dog. The dog is [running] on the grass. Kasia has got an [ice cream]. It is very [cold]!',
   extra:['rainy','swimming'] }
],
listening: [
 { id:'l13-1', type:'pick', title:'Colours and fruit', pl:'Kolory i owoce',
   items:[{say:'a red apple',a:'🍎',opts:['🍎','🍌','🍇','🍊']},{say:'a yellow banana',a:'🍌',opts:['🍐','🍌','🍓','🍎']},{say:'purple grapes',a:'🍇',opts:['🍒','🍋','🍇','🥝']},{say:'an orange',a:'🍊',opts:['🍊','🍉','🍍','🍎']},{say:'a green pear',a:'🍐',opts:['🍓','🍐','🍌','🍇']},{say:'a pink strawberry',a:'🍓',opts:['🍋','🍒','🍓','🍐']}] },
 { id:'l13-2', type:'pick', title:'Toys', pl:'Zabawki',
   items:[{say:'a teddy bear',a:'🧸',opts:['🧸','🚗','⚽','🪁']},{say:'a ball',a:'⚽',opts:['🎲','⚽','🧩','🧸']},{say:'a car',a:'🚗',opts:['✈️','🚂','🚗','🚲']},{say:'a kite',a:'🪁',opts:['🪁','🎈','🧸','🪀']},{say:'a train',a:'🚂',opts:['🚌','🚂','🚗','🚀']},{say:'a puzzle',a:'🧩',opts:['🎲','🧩','🖍️','📚']}] },
 { id:'l13-3', type:'lmcq', title:'At the zoo', pl:'W zoo',
   script:[['Mum','Look, Adam! What can you see?'],['Adam','I can see a big elephant!'],['Mum','What colour is it?'],['Adam','It\'s grey. And look, two monkeys!'],['Mum','Are they eating?'],['Adam','Yes! They are eating bananas.']],
   q:[['What can Adam see first?',['a lion','an elephant','a giraffe'],1],['What colour is the elephant?',['grey','brown','white'],0],['How many monkeys are there?',['one','two','three'],1],['What are the monkeys eating?',['apples','bananas','bread'],1]] },
 { id:'l13-4', type:'lorder', title:'Pip the dog', pl:'Piesek Pip',
   script:'Pip wakes up. Then he eats his breakfast. After that he plays in the garden. Then he has a bath. At night, Pip sleeps in his basket.',
   items:['😴➡️☀️ Pip wakes up','🍖 He eats breakfast','🌳 He plays in the garden','🛁 He has a bath','🧺 He sleeps in his basket'] },
 { id:'l13-5', type:'dict', title:'Write what you hear', pl:'Napisz, co słyszysz', items:['I like cats.','The sun is hot.','My dog is big.','I can swim.'] }
],
speaking: [
 { id:'s13-1', type:'repeat', title:'Hello!', pl:'Cześć!', items:['Hello! My name is Ola.','I am seven.','I like pizza.','Goodbye! See you soon!'] },
 { id:'s13-2', type:'minimal', title:'Sound twins', pl:'Bliźniacze dźwięki', items:[['ship','sheep','🚢','🐑'],['three','tree','3️⃣','🌳'],['hat','hot','🎩','🔥'],['bag','back','🎒','🔙']] },
 { id:'s13-3', type:'picture', title:'My bedroom', pl:'Mój pokój', scene:'🛏️ 🧸 🪟 📚 💡 🐱',
   prompts:['What can you see?','What colour is your bed?','Is there a cat?','What is your favourite toy?'], frames:['I can see a…','There is a…','My favourite toy is…','It is…'], seconds:45 },
 { id:'s13-4', type:'roleplay', title:'At the shop', pl:'W sklepie', you:'B',
   lines:[['A','Hello! Can I help you?'],['B','Hello! An ice cream, please.'],['A','Which flavour?'],['B','Chocolate, please.'],['A','Here you are.'],['B','Thank you! Goodbye!']] },
 { id:'s13-5', type:'challenge', title:'All about me', pl:'Wszystko o mnie', seconds:30,
   qs:['What is your name?','How old are you?','What is your favourite colour?','Have you got a pet?','What do you like to eat?'], frames:['My name is…','I am … years old.','My favourite colour is…','I have got a… / I haven\'t got a pet.','I like…'] }
],
writing: [
 { id:'w13-1', type:'spell', title:'Spell the animal', pl:'Przeliteruj zwierzę', items:[['🐱','cat'],['🐶','dog'],['🐟','fish'],['🐸','frog'],['🦁','lion'],['🐮','cow']] },
 { id:'w13-2', type:'unscramble', title:'Build the sentence', pl:'Ułóż zdanie', items:['I have got a dog.','My bag is red.','She likes apples.','We play football.','It is a sunny day.'] },
 { id:'w13-3', type:'wgap', title:'Numbers and colours', pl:'Liczby i kolory',
   items:[['🌞 The sun is ___.','yellow'],['🐸 The frog is ___.','green'],['✋ I have got ___ fingers on one hand.','five'],['🍅 The tomato is ___.','red'],['🦵 A spider has got ___ legs.','eight']] },
 { id:'w13-4', type:'fix', title:'Capital letters', pl:'Wielkie litery',
   items:[['my name is anna.','My name is Anna.','Names start with a capital letter.'],['i like cats.','I like cats.','"I" is always a capital letter.'],['tom lives in warsaw.','Tom lives in Warsaw.','Cities start with a capital letter.'],['it is monday','It is Monday.','Days start with a capital letter. Don\'t forget the full stop!']] },
 { id:'w13-5', type:'guided', title:'My pet', pl:'Moje zwierzątko', min:15,
   prompt:'Write about a pet (real or dream pet). What is it? What is its name? What colour is it? What does it like?', promptPl:'Napisz o zwierzątku (prawdziwym lub wymarzonym). Co to jest? Jak się nazywa? Jakiego jest koloru? Co lubi?',
   frames:['I have got a…','Its name is…','It is … and …','It likes…','I love my…'], words:['name','like'],
   model:'I have got a rabbit. Its name is Bunny. It is white and small. It likes carrots. I love my rabbit!' }
]
},
/* ============================== KLASA 4-6 ============================== */
k46: {
reading: [
 { id:'r46-1', type:'story', title:'A weekend in the mountains', pl:'Weekend w górach',
   text:['Last weekend, Maja and her family went to Zakopane. They travelled by train and it took five hours.','On Saturday, they climbed a mountain called Gubałówka. The weather was windy but sunny. At the top, Maja ate a hot oscypek with cranberry sauce.','On Sunday, it rained all day, so they visited a museum and played board games in the hotel. Maja was tired but very happy.'],
   gloss:{weekend:'weekend',travelled:'podróżowali',took:'zajęło',climbed:'wspięli się',weather:'pogoda',windy:'wietrzny',top:'szczyt',cranberry:'żurawina',rained:'padało',museum:'muzeum','board games':'gry planszowe',tired:'zmęczona'},
   q:[['How did they travel?',['by car','by train','by plane'],1],['How was the weather on Saturday?',['rainy and cold','windy but sunny','snowy'],1],['What did Maja eat at the top?',['pizza','oscypek','ice cream'],1],['Why did they visit a museum?',['It was raining.','It was free.','Maja was hungry.'],0]] },
 { id:'r46-2', type:'tf', title:'An email from Leo', pl:'E-mail od Leo',
   text:'Hi Kuba! I\'m in London with my parents. Yesterday we went on the London Eye: it was amazing, but I was a bit scared! Today we are going to the Science Museum. The food here is OK, but I miss my grandma\'s pierogi. See you next Friday! Leo',
   items:[['Leo is in London with his friends.',false],['He went on the London Eye yesterday.',true],['He wasn\'t scared at all.',false],['Today he is visiting the Science Museum.',true],['Leo will be back next Friday.',true]] },
 { id:'r46-3', type:'match', title:'Jobs', pl:'Zawody', pairs:[['👩‍⚕️ She helps sick people.','doctor'],['👨‍🍳 He cooks in a restaurant.','chef'],['👩‍🏫 She works at a school.','teacher'],['👨‍🚒 He puts out fires.','firefighter'],['👩‍🌾 She grows vegetables.','farmer'],['👨‍✈️ He flies planes.','pilot']] },
 { id:'r46-4', type:'order', title:'How to make a sandwich', pl:'Jak zrobić kanapkę', intro:'Put the instructions in order. / Ułóż instrukcję po kolei.',
   items:['First, take two slices of bread.','Next, put butter on the bread.','Then, add cheese and ham.','After that, put some tomato on top.','Finally, close the sandwich and enjoy it!'] },
 { id:'r46-5', type:'gap', title:'Healthy habits', pl:'Zdrowe nawyki',
   text:'To stay healthy, you [should] eat fruit and vegetables every day. Drink a lot of [water] and don\'t eat too many [sweets]. It\'s important to [sleep] for about ten hours. Do some [exercise], for example ride a bike or play football.',
   extra:['shouldn\'t','juice','watch'] }
],
listening: [
 { id:'l46-1', type:'lmcq', title:'Planning a birthday party', pl:'Planowanie urodzin',
   script:[['Zosia','Mum, can I have a party for my birthday?'],['Mum','Of course. How many friends do you want to invite?'],['Zosia','Eight. Can we have it at the bowling centre?'],['Mum','It\'s a bit expensive. What about the garden? We can have a barbecue.'],['Zosia','Great idea! And can we have a chocolate cake?'],['Mum','Yes, I\'ll make it on Friday. The party is on Saturday at three.']],
   q:[['How many friends will Zosia invite?',['six','eight','ten'],1],['Where will the party be?',['at the bowling centre','in the garden','at school'],1],['What cake will they have?',['chocolate','strawberry','cheesecake'],0],['When is the party?',['Friday at three','Saturday at three','Saturday at five'],1]] },
 { id:'l46-2', type:'ltf', title:'The weather forecast', pl:'Prognoza pogody',
   script:'Good morning! Here is the weather for tomorrow. In the north it will be cloudy and cold, about five degrees. In the south it will be sunny and warm, around fifteen degrees. In the evening there will be strong winds in the mountains, so take a warm jacket!',
   items:[['It will be sunny in the north.',false],['In the south it will be about fifteen degrees.',true],['There will be strong winds in the mountains.',true],['The winds will come in the morning.',false]] },
 { id:'l46-3', type:'pick', title:'Places in town', pl:'Miejsca w mieście',
   items:[{say:'You can borrow books here. The library.',a:'📚',opts:['📚','🏥','🏦','🎬']},{say:'You can see a film here. The cinema.',a:'🎬',opts:['🏟️','🎬','🏫','⛪']},{say:'You go here when you are ill. The hospital.',a:'🏥',opts:['🏥','🏪','🏨','🏰']},{say:'You can buy bread here. The bakery.',a:'🥖',opts:['🥖','💊','✉️','⛽']},{say:'You can send a letter here. The post office.',a:'✉️',opts:['🎡','✉️','📚','🥖']}] },
 { id:'l46-4', type:'dict', title:'Daily routine dictation', pl:'Dyktando: codzienna rutyna', items:['I usually get up at seven o\'clock.','She never eats meat.','We have English on Tuesday.','My brother is playing computer games now.'] },
 { id:'l46-5', type:'lorder', title:'Ben\'s school trip', pl:'Wycieczka Bena',
   script:'On our school trip, we met at school at eight. First, we went to the zoo by coach. Then we had lunch in the park. After lunch, we visited the dinosaur museum. Finally, we came back to school at four o\'clock, tired but happy.',
   items:['🏫 They met at school at eight','🦒 They went to the zoo','🥪 They had lunch in the park','🦖 They visited the dinosaur museum','🕓 They came back at four'] }
],
speaking: [
 { id:'s46-1', type:'repeat', title:'Asking the way', pl:'Pytanie o drogę', items:['Excuse me, where is the station?','Go straight on and turn left.','It\'s next to the bank.','Thank you very much!'] },
 { id:'s46-2', type:'challenge', title:'My free time', pl:'Mój czas wolny', seconds:45,
   qs:['What do you do after school?','What is your favourite sport? Why?','What did you do last weekend?','What are you going to do this summer?'], frames:['After school I usually…','My favourite sport is … because…','Last weekend I…','This summer I\'m going to…'] },
 { id:'s46-3', type:'picture', title:'At the beach', pl:'Na plaży', scene:'🏖️ ☀️ 👨‍👩‍👧 🏐 🍦 🌊 🦀',
   prompts:['Where are the people?','What is the weather like?','What are they doing?','Do you like the beach? Why?'], frames:['In the picture I can see…','The weather is…','The girl is …-ing','I think they are…','I like / don\'t like… because…'], seconds:60 },
 { id:'s46-4', type:'roleplay', title:'At the café', pl:'W kawiarni', you:'B',
   lines:[['A','Hi! What would you like?'],['B','Can I have a hot chocolate, please?'],['A','Small or large?'],['B','Large, please. And a piece of apple cake.'],['A','Anything else?'],['B','No, thanks. How much is it?'],['A','That\'s twelve złoty.'],['B','Here you are. Thank you!']] },
 { id:'s46-5', type:'minimal', title:'Sound twins', pl:'Bliźniacze dźwięki', items:[['live','leave','🏠','🚪'],['think','sink','🤔','🚰'],['very','berry','💯','🫐'],['walk','work','🚶','💼']] }
],
writing: [
 { id:'w46-1', type:'unscramble', title:'Questions', pl:'Pytania', items:['Do you like chocolate?','Where does she live?','What time is it?','Did you watch the film?','Can you play the guitar?'] },
 { id:'w46-2', type:'wgap', title:'Past simple', pl:'Czas przeszły', hint:'Write the verb in the past. / Wpisz czasownik w czasie przeszłym.',
   items:[['Yesterday I ___ (play) tennis.','played'],['We ___ (go) to the cinema last Friday.','went'],['She ___ (eat) a big pizza.','ate'],['They ___ (see) a dolphin!','saw'],['I ___ (have) a great time.','had']] },
 { id:'w46-3', type:'spell', title:'Spell the school subject', pl:'Przeliteruj przedmiot', items:[['🔢','maths'],['🎨','art'],['🎵','music'],['🌍','geography'],['🔬','science'],['⚽','sport']] },
 { id:'w46-4', type:'fix', title:'Find the mistake', pl:'Znajdź błąd',
   items:[['She go to school by bus.','She goes to school by bus.','He/she/it + verb with -s.'],['I am liking pizza.','I like pizza.','We don\'t use "like" in the -ing form here.'],['Yesterday I goed to the park.','Yesterday I went to the park.','"Go" is irregular: go → went.'],['There is two cats.','There are two cats.','Two cats = plural → there are.']] },
 { id:'w46-5', type:'guided', title:'A postcard from holiday', pl:'Pocztówka z wakacji', min:40,
   prompt:'Write a postcard to a friend from your holiday. Where are you? What is the weather like? What did you do yesterday? What are you going to do tomorrow?', promptPl:'Napisz pocztówkę do kolegi/koleżanki z wakacji. Gdzie jesteś? Jaka jest pogoda? Co robiłeś/aś wczoraj? Co zrobisz jutro?',
   frames:['Hi …!','I\'m in … with…','The weather is…','Yesterday we…','Tomorrow we are going to…','See you soon, …'], words:['yesterday','tomorrow','weather'],
   model:'Hi Ola! I\'m in Gdańsk with my family. The weather is sunny and hot. Yesterday we swam in the sea and ate fish and chips. Tomorrow we are going to visit an old ship. See you soon, Kasia' }
]
},
/* ============================== KLASA 7-8 (E8) ============================== */
k78: {
reading: [
 { id:'r78-1', type:'story', title:'Screen-free week', pl:'Tydzień bez ekranów',
   text:['Last month, our school organised a "screen-free week". For seven days, students were asked not to use phones, tablets or computers after school, except for homework.','At first, many of us thought it would be impossible. On Monday evening, I kept reaching for my phone without thinking. By Wednesday, however, I had started reading a novel I had bought months earlier, and I went for a long bike ride with my dad.','The biggest surprise was how much more time I seemed to have. I won\'t give up my phone forever, but I have decided to switch it off for one hour every evening.'],
   gloss:{organised:'zorganizowała',except:'z wyjątkiem',impossible:'niemożliwe','kept reaching':'ciągle sięgałem/am',however:'jednak',novel:'powieść',earlier:'wcześniej',surprise:'niespodzianka',seemed:'wydawało się','give up':'zrezygnować',decided:'postanowiłem/am','switch it off':'wyłączyć'},
   q:[['During the week, students could use computers…',['only for games.','only for homework.','all the time.'],1],['How did the writer feel on Monday?',['They found it hard.','They were bored by the book.','They forgot about the phone.'],0],['What did the writer do by Wednesday?',['bought a new novel','started reading a book','sold their phone'],1],['What is the writer\'s decision?',['to stop using a phone','to have one phone-free hour a day','to organise another week'],1]] },
 { id:'r78-2', type:'match', title:'E8 reactions: what would you say?', pl:'E8: reakcje językowe', pairs:[['Your friend has passed an exam.','Congratulations! Well done!'],['You didn\'t hear what the teacher said.','Sorry, could you repeat that, please?'],['You want to borrow a pen.','Could I borrow your pen, please?'],['Someone thanks you for help.','You\'re welcome. No problem.'],['You suggest going to the cinema.','Why don\'t we go to the cinema?'],['You bump into someone by accident.','Oh, I\'m so sorry!']] },
 { id:'r78-3', type:'tf', title:'Volunteer at the animal shelter', pl:'Wolontariat w schronisku',
   text:'VOLUNTEERS WANTED! The Happy Paws animal shelter is looking for teenagers aged 14+ to help on Saturday mornings. You will walk dogs, clean cages and play with cats. No experience is needed, but you must love animals and be reliable. Volunteers under 16 need a letter from a parent. To apply, send an email to Anna by 30 November.',
   items:[['The shelter needs help on Saturday afternoons.',false],['You need experience with animals.',false],['A 15-year-old must bring a letter from a parent.',true],['Volunteers will only work with dogs.',false],['You apply by email.',true]] },
 { id:'r78-4', type:'gap', title:'Word formation & grammar (E8 style)', pl:'Gramatyka w stylu E8',
   text:'I have [been] learning English since I was six. If I [had] more time, I would read more books in English. My sister [is] going to study in Ireland next year. She [has] already bought her plane ticket. The tickets [were] booked online last week.',
   extra:['was','have','will'] },
 { id:'r78-5', type:'order', title:'An informal email', pl:'E-mail nieformalny', intro:'Put the parts of the email in order. / Ułóż części e-maila.',
   items:['Hi Tom,','Thanks for your email! It was great to hear from you.','Guess what? I\'ve just joined a climbing club. We meet twice a week.','Would you like to try it when you visit me in July?','Write back soon,','Kuba'] }
],
listening: [
 { id:'l78-1', type:'lmcq', title:'Choosing a summer camp', pl:'Wybór obozu',
   script:[['Mia','Have you decided which camp to go to, Olek?'],['Olek','Not yet. The sailing camp sounds amazing, but it\'s really expensive.'],['Mia','What about the language camp in Kraków? It\'s cheaper.'],['Olek','I went there last year. It was fun, but I want to try something new.'],['Mia','My cousin went to a climbing camp in the Tatras. She said it was the best two weeks of her life.'],['Olek','Really? I\'ve never tried climbing… but why not? I\'ll ask my parents tonight.']],
   q:[['Why isn\'t Olek sure about the sailing camp?',['It\'s too far.','It costs a lot.','It\'s too short.'],1],['What does Olek say about the language camp?',['He has been there before.','It is boring.','It is full.'],0],['Who recommended the climbing camp?',['Mia\'s cousin','Olek\'s parents','a teacher'],0],['What will Olek probably do?',['go sailing','go back to Kraków','try climbing'],2]] },
 { id:'l78-2', type:'ltf', title:'School announcement', pl:'Ogłoszenie szkolne',
   script:'Attention, please. Tomorrow\'s football match against Saint Mary\'s school has been cancelled because of the heavy rain. It will now take place next Wednesday at two p.m. Students who want to watch the match must sign the list in the library by Monday. Thank you.',
   items:[['The match has been cancelled because of the rain.',true],['The new match is on Thursday.',false],['It starts at two in the afternoon.',true],['The list is in the sports hall.',false]] },
 { id:'l78-3', type:'dict', title:'E8 dictation', pl:'Dyktando E8', items:['I\'ve been waiting for the bus for twenty minutes.','If it rains tomorrow, we will stay at home.','She asked me where I lived.','The museum was built in the nineteenth century.'] },
 { id:'l78-4', type:'pick', title:'What is the speaker\'s intention?', pl:'Intencja wypowiedzi',
   items:[{say:'Why don\'t we meet at the café at five?',a:'💡 suggesting',opts:['💡 suggesting','🙏 apologising','⚠️ warning']},{say:'Be careful! The floor is wet.',a:'⚠️ warning',opts:['🎉 congratulating','⚠️ warning','❓ asking for help']},{say:'I\'m really sorry I forgot your birthday.',a:'🙏 apologising',opts:['🙏 apologising','💡 suggesting','🙋 offering']},{say:'Shall I carry that bag for you?',a:'🙋 offering',opts:['⚠️ warning','🙋 offering','🙏 apologising']},{say:'Could you help me with my homework, please?',a:'❓ asking for help',opts:['❓ asking for help','🎉 congratulating','💡 suggesting']}] },
 { id:'l78-5', type:'lorder', title:'Lost in the city', pl:'Zagubiona w mieście',
   script:'When I arrived in Dublin, I realised I had lost my map. First, I asked a police officer for directions. He told me to take the number ten bus. Unfortunately, I got off at the wrong stop. Luckily, a friendly woman walked me to my hostel. In the evening, I bought a new map and a phone charger.',
   items:['🗺️ She lost her map','👮 She asked a police officer','🚌 She took the number ten bus','🚏 She got off at the wrong stop','👩 A woman walked her to the hostel','🛍️ She bought a new map'] }
],
speaking: [
 { id:'s78-1', type:'challenge', title:'E8-style questions', pl:'Pytania w stylu E8', seconds:60,
   qs:['Do you prefer spending free time at home or outside? Why?','Tell me about a trip you will never forget.','What would you change about your school?','Is it a good idea for teenagers to have a part-time job?'], frames:['I prefer … because…','On the other hand,…','I\'ll never forget the time when…','If I could, I would…','In my opinion,… / I think that…'] },
 { id:'s78-2', type:'roleplay', title:'Returning a product', pl:'Reklamacja w sklepie', you:'B',
   lines:[['A','Good afternoon. How can I help you?'],['B','Hello. I bought these headphones last week, but they don\'t work.'],['A','I\'m sorry to hear that. Have you got the receipt?'],['B','Yes, here it is.'],['A','Would you like a new pair or your money back?'],['B','I\'d like a new pair, please.'],['A','No problem. Here you are.'],['B','Thank you for your help!']] },
 { id:'s78-3', type:'picture', title:'Describe the photo', pl:'Opisz zdjęcie', scene:'🏙️ 🚲 👫 ☔ 🛍️ 🐕',
   prompts:['Describe what you can see.','How do you think the people feel?','What happened before? What will happen next?','Do you prefer living in a city or in the countryside?'], frames:['In the foreground / background there is…','It looks like…','They might be… / They seem to be…','I think they have just…','Personally, I\'d rather… because…'], seconds:90 },
 { id:'s78-4', type:'repeat', title:'Linking and stress', pl:'Łączenie słów i akcent', items:['What are you going to do?','I\'d rather stay at home tonight.','Have you ever been abroad?','It\'s not as easy as it looks.'] },
 { id:'s78-5', type:'minimal', title:'Tricky sounds', pl:'Trudne dźwięki', items:[['thought','taught','💭','👩‍🏫'],['worm','warm','🪱','🔥'],['bad','bed','👎','🛏️'],['full','fool','🍽️','🤡']] }
],
writing: [
 { id:'w78-1', type:'fix', title:'Typical mistakes', pl:'Typowe błędy',
   items:[['I am agree with you.','I agree with you.','"Agree" is a verb - no "am".'],['I have 14 years.','I am 14 years old.','Age in English uses "be".'],['He explained me the problem.','He explained the problem to me.','explain something TO someone.'],['I\'m living here since 2020.','I\'ve been living here since 2020.','"since" → present perfect (continuous).'],['People is very friendly.','People are very friendly.','"people" is plural.']] },
 { id:'w78-2', type:'unscramble', title:'Advanced word order', pl:'Szyk zdania', items:['I have never been to Spain.','She usually goes to bed early.','Could you tell me where the station is?','We were watching TV when the lights went out.','I am not as tall as my brother.'] },
 { id:'w78-3', type:'wgap', title:'Paraphrase (E8 style)', pl:'Parafraza w stylu E8', hint:'Complete so it means the same. / Uzupełnij, aby znaczenie było takie samo.',
   items:[['It isn\'t necessary to bring food. → You ___ to bring food.','don\'t have|do not have'],['This is my first visit to Rome. → I have ___ been to Rome before.','never'],['Tom is taller than Ben. → Ben isn\'t as ___ as Tom.','tall'],['They built the bridge in 1990. → The bridge was ___ in 1990.','built'],['"I\'m tired," said Ola. → Ola said that she ___ tired.','was']] },
 { id:'w78-4', type:'spell', title:'Tricky spellings', pl:'Trudna pisownia', items:[['🤝','friend'],['🏛️','government'],['🌡️','temperature'],['🗓️','Wednesday'],['🙂','beautiful'],['💭','believe']] },
 { id:'w78-5', type:'guided', title:'E8 email: inviting a friend', pl:'E-mail E8: zaproszenie', min:50,
   prompt:'You are organising a picnic for your class. Write an email to your friend from England: 1) say why you are organising it, 2) invite them and say when it is, 3) ask them to bring something.', promptPl:'Organizujesz piknik klasowy. Napisz e-mail do kolegi/koleżanki z Anglii: 1) napisz, dlaczego go organizujesz, 2) zaproś i podaj termin, 3) poproś, aby coś przyniósł/przyniosła.',
   frames:['Hi …,','I\'m writing to tell you that…','We are organising it because…','Would you like to come? It\'s on…','Could you bring…?','Hope to see you there!','Best wishes,'], words:['because','would you like','could you'],
   model:'Hi Emma,\nI\'m writing to tell you that my class is organising a picnic. We are organising it because it\'s the end of the school year and we want to celebrate. Would you like to come? It\'s on Saturday, 20 June, at 12 in the city park. Could you bring some sandwiches or a frisbee? Hope to see you there!\nBest wishes,\nKasia' }
]
},
/* ============================== DOROŚLI (ADULTS) ============================== */
adult: {
reading: [
 { id:'rad-1', type:'story', title:'A new job in Toronto', pl:'Nowa praca w Toronto',
   text:['Marta moved from Wrocław to Toronto two years ago. At first, she worked in a café, even though she had a degree in accounting.','Her English was good enough for everyday life, but job interviews made her nervous. She started practising with an online teacher twice a week and recorded herself answering typical interview questions.','Six months later, she got a job as an assistant accountant. "The grammar wasn\'t the problem," she says. "Confidence was. Once I stopped translating everything in my head, I started to enjoy speaking."'],
   gloss:{moved:'przeprowadziła się','even though':'mimo że',degree:'dyplom',accounting:'księgowość','good enough':'wystarczająco dobry',nervous:'zdenerwowana',typical:'typowe',assistant:'asystent/ka',confidence:'pewność siebie',translating:'tłumaczenie',enjoy:'cieszyć się'},
   q:[['What did Marta study?',['tourism','accounting','English'],1],['What was difficult for her?',['everyday shopping','job interviews','writing emails'],1],['How did she practise?',['with an online teacher','at evening school','with her children'],0],['According to Marta, the main problem was…',['grammar','confidence','vocabulary'],1]] },
 { id:'rad-2', type:'match', title:'Everyday phrases at work', pl:'Zwroty w pracy', pairs:[['Could you send me the file?','Możesz mi wysłać plik?'],['I\'ll get back to you.','Odezwę się do Ciebie.'],['Let\'s schedule a meeting.','Umówmy spotkanie.'],['I\'m running late.','Spóźnię się.'],['Sorry, I didn\'t catch that.','Przepraszam, nie dosłyszałem/am.'],['It\'s up to you.','To zależy od Ciebie.']] },
 { id:'rad-3', type:'tf', title:'Hotel information', pl:'Informacja hotelowa',
   text:'Welcome to the Riverside Hotel. Breakfast is served from 7 to 10 a.m. in the restaurant on the ground floor. Check-out is at 11 a.m.; late check-out until 2 p.m. is available for an extra 20 euros. Free Wi-Fi is available in all rooms: the password is on your key card. The gym on the top floor is open 24 hours a day.',
   items:[['Breakfast finishes at 10 a.m.',true],['The restaurant is on the top floor.',false],['Late check-out is free.',false],['The Wi-Fi password is on the key card.',true],['The gym closes at night.',false]] },
 { id:'rad-4', type:'gap', title:'An email to a landlord', pl:'E-mail do właściciela mieszkania',
   text:'Dear Mr Brown, I am writing to [let] you know that the heating in my flat [has] not been working since Monday. Could you [arrange] for someone to repair it as soon as possible? I am at home [every] evening after 6 p.m. I look forward to [hearing] from you. Kind regards, Anna Nowak',
   extra:['make','hear','each'] },
 { id:'rad-5', type:'order', title:'At the doctor\'s', pl:'U lekarza', intro:'Put the conversation in order. / Ułóż rozmowę po kolei.',
   items:['Good morning. What seems to be the problem?','I\'ve had a sore throat and a headache for three days.','Have you got a temperature?','Yes, about 38 degrees last night.','OK, I\'ll write you a prescription. Drink plenty of water and rest.','Thank you, doctor.'] }
],
listening: [
 { id:'lad-1', type:'lmcq', title:'Booking a table', pl:'Rezerwacja stolika',
   script:[['Waiter','Good evening, Bella Roma. How can I help?'],['Kasia','Hi, I\'d like to book a table for Friday evening, please.'],['Waiter','Certainly. For how many people?'],['Kasia','For four. At about half past seven?'],['Waiter','I\'m afraid we\'re fully booked at seven thirty. Would eight o\'clock be OK?'],['Kasia','Yes, that\'s fine. Could we have a table by the window?'],['Waiter','Of course. Can I take your name and phone number?']],
   q:[['When does Kasia want to eat?',['Friday','Saturday','Thursday'],0],['How many people are coming?',['two','four','six'],1],['What time is the booking?',['7:00','7:30','8:00'],2],['What does Kasia ask for?',['a quiet corner','a table by the window','a vegetarian menu'],1]] },
 { id:'lad-2', type:'ltf', title:'Airport announcement', pl:'Komunikat na lotnisku',
   script:'Attention, please. Passengers on flight LO 281 to Warsaw are informed that the flight has been delayed by forty-five minutes due to bad weather. Boarding will now begin at ten fifteen from gate B twelve. Passengers are kindly asked to have their boarding passes and passports ready. We apologise for any inconvenience.',
   items:[['The flight is going to Warsaw.',true],['The delay is one hour.',false],['The delay is because of the weather.',true],['Boarding is from gate B20.',false]] },
 { id:'lad-3', type:'dict', title:'Everyday dictation', pl:'Dyktando z życia codziennego', items:['Could you tell me how to get to the station?','I\'d like to make an appointment for next Tuesday.','We\'ve been living here for almost three years.','If I had more time, I would travel more.'] },
 { id:'lad-4', type:'pick', title:'Where are they?', pl:'Gdzie oni są?',
   items:[{say:'Would you like a receipt? And do you need a bag?',a:'🛒 a shop',opts:['🛒 a shop','🏦 a bank','🏥 a hospital']},{say:'Your room is on the third floor. Here is your key card.',a:'🏨 a hotel',opts:['🚉 a station','🏨 a hotel','🍽️ a restaurant']},{say:'A single to Manchester, please. Which platform is it?',a:'🚉 a station',opts:['✈️ an airport','🚉 a station','🛒 a shop']},{say:'Are you ready to order, or do you need a few more minutes?',a:'🍽️ a restaurant',opts:['🍽️ a restaurant','🏨 a hotel','🏦 a bank']},{say:'I\'d like to open a savings account, please.',a:'🏦 a bank',opts:['🏥 a hospital','🛒 a shop','🏦 a bank']}] },
 { id:'lad-5', type:'lorder', title:'A busy Monday', pl:'Pracowity poniedziałek',
   script:'On Monday, Piotr overslept and missed his usual bus, so he took a taxi to work. As soon as he arrived, he had a meeting with a new client. At lunchtime, he called the garage about his car. In the afternoon, he finished a long report. Finally, in the evening, he went to his English lesson online.',
   items:['😴 He overslept','🚕 He took a taxi','🤝 He met a new client','📞 He called the garage','📄 He finished a report','💻 He had an English lesson'] }
],
speaking: [
 { id:'sad-1', type:'challenge', title:'Small talk', pl:'Small talk - rozmowa na luzie', seconds:60,
   qs:['What do you do, and what do you like about your job?','How do you usually spend your weekends?','Tell me about the best holiday you\'ve ever had.','Why are you learning English?'], frames:['I work as… / I\'m a…','What I like most is…','Usually I… but sometimes…','The best trip I\'ve ever had was…','I\'m learning English because…'] },
 { id:'sad-2', type:'roleplay', title:'Job interview', pl:'Rozmowa o pracę', you:'B',
   lines:[['A','Thank you for coming. Could you tell me a little about yourself?'],['B','Of course. I\'ve worked in customer service for five years.'],['A','Why do you want to work for our company?'],['B','I really like your products, and I\'m looking for new challenges.'],['A','What are your biggest strengths?'],['B','I\'m well organised and I work well in a team.'],['A','Do you have any questions for us?'],['B','Yes. What would a typical day look like?']] },
 { id:'sad-3', type:'picture', title:'Describe the situation', pl:'Opisz sytuację', scene:'🏢 💻 ☕ 👩‍💼 👨‍💼 📊',
   prompts:['Describe what you can see.','What do you think the people are talking about?','Do you prefer working from home or in an office? Why?','What makes a good workplace?'], frames:['In the picture I can see…','It looks like they are…','They might be discussing…','Personally, I prefer… because…','For me, a good workplace is…'], seconds:90 },
 { id:'sad-4', type:'repeat', title:'Polite requests', pl:'Uprzejme prośby', items:['Would you mind opening the window?','Could I possibly leave a bit earlier today?','I was wondering if you could help me.','Do you think you could call me back later?'] },
 { id:'sad-5', type:'minimal', title:'Sounds that are easy to mix up', pl:'Dźwięki, które łatwo pomylić', items:[['ship','sheep','🚢','🐑'],['think','sink','💭','🚰'],['live','leave','🏠','🚪'],['work','walk','💼','🚶']] }
],
writing: [
 { id:'wad-1', type:'fix', title:'Typical mistakes of adult learners', pl:'Typowe błędy dorosłych',
   items:[['I am working here since five years.','I have been working here for five years.','Duration up to now → present perfect + "for".'],['Can you explain me this?','Can you explain this to me?','explain something TO someone.'],['I want that you call me.','I want you to call me.','want + person + to + verb.'],['I will send it to you until Friday.','I will send it to you by Friday.','Deadline = "by", not "until".'],['The informations are on the website.','The information is on the website.','"information" is uncountable.']] },
 { id:'wad-2', type:'unscramble', title:'Polite word order', pl:'Szyk w uprzejmych zdaniach', items:['Could you tell me what time it is?','I would like to book a room for two nights.','Do you know where the nearest pharmacy is?','I have just sent you the report.','We are looking forward to meeting you.'] },
 { id:'wad-3', type:'wgap', title:'Formal or informal?', pl:'Formalnie czy nieformalnie?', hint:'Write the formal version. / Wpisz wersję formalną.',
   items:[['Thanks for your email. → Thank you ___ your email.','for'],['Can you help me? → ___ you help me, please?','could|would'],['I want to ask about the job. → I would ___ to ask about the job.','like'],['Write back soon! → I look forward to ___ from you.','hearing'],['Sorry about the delay. → I ___ for the delay.','apologise|apologize']] },
 { id:'wad-4', type:'spell', title:'Words for work and life', pl:'Słówka do pracy i życia', items:[['📅','appointment'],['🧾','receipt'],['🏠','accommodation'],['💼','colleague'],['📨','address'],['✅','necessary']] },
 { id:'wad-5', type:'guided', title:'Email: rescheduling a meeting', pl:'E-mail: przełożenie spotkania', min:50,
   prompt:'You cannot attend a meeting with a colleague on Thursday. Write an email: 1) apologise and explain why, 2) suggest a new day and time, 3) ask them to confirm.', promptPl:'Nie możesz przyjść na spotkanie ze współpracownikiem w czwartek. Napisz e-mail: 1) przeproś i wyjaśnij dlaczego, 2) zaproponuj nowy termin, 3) poproś o potwierdzenie.',
   frames:['Hi …,','I\'m sorry, but I won\'t be able to…','The reason is that…','Would … at … work for you?','Could you let me know if…?','Best regards,'], words:['sorry','would','could you'],
   model:'Hi Mark,\nI\'m sorry, but I won\'t be able to make our meeting on Thursday. The reason is that I have to visit a client in Kraków that day. Would Friday at 10 a.m. work for you instead? Could you let me know if that suits you?\nBest regards,\nEwa' }
]
},
/* ============================== C1 (ADVANCED) ============================== */
c1: {
reading: [
 { id:'rc1-1', type:'story', title:'The four-day week', pl:'Czterodniowy tydzień pracy',
   text:['When a software company in Manchester switched to a four-day week, few of its managers expected the experiment to last. Productivity, they assumed, would inevitably suffer if staff spent twenty per cent less time at their desks.','Six months later, the figures told a different story. Output had remained broadly stable, sick days had fallen sharply, and the firm found it considerably easier to attract experienced applicants.','Not everyone was convinced, however. Some employees admitted that cramming five days of work into four left them exhausted by Thursday evening, and customers occasionally complained that nobody answered the phone on Fridays. The company has since adopted a compromise: a rota that keeps a small team available every weekday.'],
   gloss:{switched:'przeszła',inevitably:'nieuchronnie',assumed:'zakładali',output:'wydajność','broadly stable':'w zasadzie stabilna',sharply:'gwałtownie',considerably:'znacznie',applicants:'kandydaci',convinced:'przekonani',cramming:'upychanie',exhausted:'wyczerpani',occasionally:'od czasu do czasu',compromise:'kompromis',rota:'grafik dyżurów'},
   q:[['What did most managers expect at first?',['Productivity would drop.','Staff would leave the company.','Customers would be happier.'],0],['What happened to sick days?',['They stayed the same.','They fell significantly.','They doubled.'],1],['What was one downside for employees?',['lower salaries','feeling exhausted by Thursday','longer commutes'],1],['How did the company solve the Friday problem?',['It hired new staff for Fridays.','It returned to a five-day week.','A small team works on a rota every weekday.'],2]] },
 { id:'rc1-2', type:'match', title:'Idioms at work', pl:'Idiomy w pracy', pairs:[['to cut corners','iść na skróty (kosztem jakości)'],['to be on the same page','zgadzać się, mieć ten sam obraz sytuacji'],['to touch base','krótko się skontaktować'],['a ballpark figure','przybliżona kwota'],['to go the extra mile','dać z siebie więcej, niż trzeba'],['to call it a day','skończyć na dziś']] },
 { id:'rc1-3', type:'tf', title:'Remote work policy', pl:'Zasady pracy zdalnej',
   text:'With effect from 1 March, employees may work remotely for up to three days per week, subject to their line manager\'s approval. Core hours, during which all staff are expected to be available online, are 10 a.m. to 3 p.m. Requests to work from abroad must be submitted at least four weeks in advance and will be assessed individually, as they may have tax implications. Equipment provided by the company remains its property and must be returned upon leaving.',
   items:[['Staff can work from home on any day without asking.',false],['Everyone should be available online between 10 and 3.',true],['Working from another country needs to be requested a month ahead.',true],['Employees may keep company laptops when they leave.',false],['Working abroad can have tax consequences.',true]] },
 { id:'rc1-4', type:'gap', title:'A formal complaint', pl:'Formalna reklamacja',
   text:'Dear Sir or Madam, I am writing to express my [dissatisfaction] with the service I received on 12 May. [Despite] having booked a quiet room well in advance, I was given one directly above the bar. When I raised the [issue] at reception, I was told that nothing could be done. I would therefore be grateful if you could [refund] the cost of the first night. I look forward to your prompt [response]. Yours faithfully, Joanna Wiśniewska',
   extra:['although','problem','answer'] },
 { id:'rc1-5', type:'order', title:'Building an argument', pl:'Budowanie argumentacji', intro:'Put the paragraph in a logical order. / Ułóż akapit w logicznej kolejności.',
   items:['Many cities are considering banning private cars from their centres.','Supporters argue that this would significantly reduce air pollution.','Moreover, pedestrian zones tend to make streets safer and more pleasant.','On the other hand, local businesses fear losing customers who arrive by car.','Nevertheless, evidence from cities such as Oslo suggests these fears are often exaggerated.','On balance, a gradual ban seems the most sensible approach.'] }
],
listening: [
 { id:'lc1-1', type:'lmcq', title:'A tricky negotiation', pl:'Trudne negocjacje',
   script:[['Client','I\'ll be honest with you: your quote is considerably higher than we anticipated.'],['Supplier','I understand. Bear in mind, though, that it includes installation and two years of support.'],['Client','Even so, we\'d need at least a ten per cent reduction to get this past our finance team.'],['Supplier','Ten per cent is a stretch. I could go as far as seven if you commit to a three-year contract.'],['Client','Three years is a long time. Could we meet in the middle: eight per cent and a two-year contract?'],['Supplier','Let me run it by my manager, but I think we can make that work.']],
   q:[['Why is the client unhappy?',['The delivery is late.','The price is higher than expected.','The product is faulty.'],1],['What does the quote include?',['installation and support','free training','a discount'],0],['What does the supplier first offer?',['ten per cent off','seven per cent off for a longer contract','free installation'],1],['How does the conversation end?',['They cancel the deal.','The supplier will check a compromise with his manager.','The client signs a three-year contract.'],1]] },
 { id:'lc1-2', type:'ltf', title:'A podcast about sleep', pl:'Podcast o śnie',
   script:'Most of us treat sleep as something we can cut back on when life gets busy. Yet researchers now believe that consistently sleeping fewer than six hours a night can affect memory, mood and even the immune system. Interestingly, it is not only the amount of sleep that matters but its regularity: going to bed at roughly the same time every night appears to be just as important. Experts also warn that catching up at the weekend only partly compensates for a sleep debt built up during the week.',
   items:[['Short sleep may weaken the immune system.',true],['Only the number of hours matters.',false],['A regular bedtime is described as important.',true],['Sleeping longer at weekends fully solves the problem.',false]] },
 { id:'lc1-3', type:'dict', title:'Advanced dictation', pl:'Dyktando zaawansowane', items:['Had I known about the delay, I would have taken an earlier train.','The proposal was rejected on the grounds that it was too expensive.','Not only did she finish the report, but she also presented it to the board.','It is widely believed that the policy will be reversed.'] },
 { id:'lc1-4', type:'pick', title:'What do they mean?', pl:'Co mają na myśli?',
   items:[{say:'I\'m not saying it\'s a bad idea, I\'m just not sure the timing is right.',a:'They have doubts about when.',opts:['They have doubts about when.','They think it\'s a terrible idea.','They agree completely.']},{say:'Well, that went about as well as I expected.',a:'It went badly.',opts:['It went brilliantly.','It went badly.','It hasn\'t happened yet.']},{say:'I\'d rather we didn\'t mention this to the client just yet.',a:'Keep it quiet for now.',opts:['Tell the client today.','Keep it quiet for now.','Cancel the project.']},{say:'You couldn\'t have chosen a better moment to call.',a:'The timing is perfect.',opts:['The timing is perfect.','Please call later.','The call is unwelcome.']},{say:'I could have sworn I left my keys on the table.',a:'They\'re surprised the keys aren\'t there.',opts:['They\'re surprised the keys aren\'t there.','They\'re promising something.','They found the keys.']}] },
 { id:'lc1-5', type:'lorder', title:'A start-up story', pl:'Historia start-upu',
   script:'Ania first came up with the idea while waiting for a delayed train. Back home, she spent several months researching the market before quitting her job. She then persuaded two former colleagues to join her, and together they built a simple prototype. After a disappointing first year, they changed their strategy completely. Eventually, an investor offered to fund their expansion abroad.',
   items:['She came up with the idea','She researched the market','She quit her job','Two colleagues joined her','They built a prototype','They changed their strategy','An investor funded them'] }
],
speaking: [
 { id:'sc1-1', type:'challenge', title:'Discuss and defend', pl:'Dyskutuj i broń zdania', seconds:90,
   qs:['Should social media companies be responsible for what their users post?','Is it better to be a specialist or a generalist in today\'s job market?','How has technology changed the way people form friendships?','Would you support a law limiting working hours to 35 per week?'], frames:['From my point of view…','There\'s a strong case for… however…','It largely depends on…','One could argue that…','All things considered, I\'d say…'] },
 { id:'sc1-2', type:'roleplay', title:'Handling a difficult client', pl:'Rozmowa z trudnym klientem', you:'B',
   lines:[['A','This is the third time the delivery has been late. Frankly, I\'m running out of patience.'],['B','I completely understand your frustration, and I apologise for the inconvenience.'],['A','Apologies don\'t help me. My customers are waiting.'],['B','You\'re right. I\'ll personally make sure the order is dispatched today.'],['A','And what guarantee do I have that this won\'t happen again?'],['B','I\'ll arrange a priority service for your account at no extra cost.'],['A','Fine. But if it happens again, we\'ll have to reconsider our contract.'],['B','That\'s fair. I\'ll keep you updated every step of the way.']] },
 { id:'sc1-3', type:'picture', title:'City of the future', pl:'Miasto przyszłości', scene:'🏙️ 🚲 🌳 🚇 ☀️ 🏗️',
   prompts:['Describe how this city might look in 2050.','What problems could this kind of city solve?','What might residents miss about cities today?','Would you like to live there? Justify your answer.'], frames:['I imagine that by 2050…','This could go a long way towards solving…','On the downside, people might miss…','What appeals to me most is…','I\'m in two minds about…'], seconds:120 },
 { id:'sc1-4', type:'repeat', title:'Diplomatic language', pl:'Język dyplomatyczny', items:['I see where you\'re coming from, but I\'m not entirely convinced.','Would it be possible to revisit this next week?','With all due respect, I think we may have overlooked something.','I wonder whether we could look at it from a different angle.'] },
 { id:'sc1-5', type:'minimal', title:'Tricky sound pairs', pl:'Podchwytliwe pary dźwięków', items:[['desert','dessert','🏜️','🍰'],['pull','pool','🚪','🏊'],['full','fool','🍽️','🤡'],['thin','tin','🧍','🥫']] }
],
writing: [
 { id:'wc1-1', type:'fix', title:'Advanced grammar traps', pl:'Pułapki gramatyczne na poziomie C1',
   items:[['Hardly I had arrived when the phone rang.','Hardly had I arrived when the phone rang.','After "hardly" at the start, use inversion.'],['I suggest you to apply early.','I suggest that you apply early.','suggest + (that) + subject + verb, not "to".'],['It\'s high time we start the meeting.','It\'s high time we started the meeting.','"It\'s high time" + past simple.'],['Despite of the rain, we went out.','Despite the rain, we went out.','"despite" without "of" (or: in spite of).'],['If I would have known, I would have come.','If I had known, I would have come.','Third conditional: if + past perfect.']] },
 { id:'wc1-2', type:'unscramble', title:'Inversion for emphasis', pl:'Inwersja dla podkreślenia', items:['Never have I seen such a beautiful view.','Not only is it cheaper, but it is faster too.','Rarely do we get the chance to travel abroad.','Only later did I realise my mistake.','Under no circumstances should you share your password.'] },
 { id:'wc1-3', type:'wgap', title:'Collocations', pl:'Kolokacje', hint:'Write the missing word. / Wpisz brakujące słowo.',
   items:[['We need to ___ a decision by Friday.','make|reach|take'],['She ___ a lot of attention to detail.','pays|paid'],['The new law will ___ into effect next year.','come'],['He ___ a strong argument against the plan.','made|put|presented'],['Let\'s ___ this issue at the next meeting.','raise|address|discuss']] },
 { id:'wc1-4', type:'spell', title:'Commonly misspelt words', pl:'Słowa, w których łatwo o błąd', items:[['🤝','commitment'],['🏆','achievement'],['🔍','occurrence'],['📜','guarantee'],['🧠','conscientious'],['🏛️','government']] },
 { id:'wc1-5', type:'guided', title:'Opinion essay: working from home', pl:'Rozprawka: praca zdalna', min:120,
   prompt:'Write an opinion essay: "Working from home does more harm than good." Introduce the topic, give arguments for and against, and state your opinion with a clear conclusion.', promptPl:'Napisz rozprawkę: „Praca z domu przynosi więcej szkody niż pożytku.” Wprowadź temat, podaj argumenty za i przeciw i przedstaw swoją opinię z jasnym zakończeniem.',
   frames:['In recent years, …','It is often argued that…','On the one hand, …','On the other hand, …','Furthermore, …','In my view, …','To sum up, …'], words:['however','furthermore','in my view'],
   model:'In recent years, working from home has become common in many industries. It is often argued that it isolates employees and blurs the line between work and private life.\nOn the one hand, people who work remotely may feel lonely, and some find it difficult to switch off in the evening. Furthermore, younger staff can miss out on learning from experienced colleagues.\nOn the other hand, remote work saves hours of commuting, reduces stress and allows people to organise their day more flexibly. However, this only works when companies set clear rules and keep teams in touch.\nIn my view, working from home does more good than harm, provided that it is combined with regular time in the office. To sum up, the best solution seems to be a balance between the two.' }
]
}
},
parentTips: {
  reading: ['Poproś dziecko, by przeczytało Ci na głos jeden akapit: nawet jeśli nie znasz angielskiego, chwal za wysiłek, nie za perfekcję.','Zapytaj po polsku: „O czym był ten tekst?”. Opowiadanie po polsku też buduje rozumienie.','Przyklej w domu angielskie karteczki: door, window, fridge.'],
  listening: ['Włączajcie angielskie piosenki lub bajki w aucie albo przy śniadaniu: 10 minut dziennie wystarczy.','Pozwól używać przycisku „Wolniej”: to nie oszukiwanie, to budowanie pewności siebie.','Poproś dziecko, by codziennie nauczyło Cię jednego nowego słowa.'],
  speaking: ['Ćwiczenia mówione najlepiej robić w cichym pokoju: mikrofon działa wtedy najlepiej.','Nigdy nie śmiej się z błędów w wymowie. Każdą próbę nagródź piątką!','Zadawaj przy obiedzie proste pytania po angielsku: „What is your favourite…?”'],
  writing: ['Sprawdzaj tylko dwie rzeczy: wielkie litery i kropki. Małe sukcesy są ważne.','Raz w tygodniu niech dziecko napisze listę zakupów po angielsku.','Wywieś udane teksty na lodówce - to ogromna motywacja.']
}
};
