/* English-Up offline curriculum: 10,080 structured lessons.
   The lesson bank is generated locally from curated vocabulary, CEFR skill targets and practice templates. */
(function(){
const topics = [
['Everyday life','Күнделікті өмір',[['Morning','Таңертең'],['Evening','Кеш'],['Usually','Әдетте'],['Sometimes','Кейде'],['Always','Әрқашан'],['Never','Ешқашан'],['Prepare','Дайындау'],['Relax','Демалу'],['Busy','Бос емес'],['Free time','Бос уақыт']]],
['Family and friends','Отбасы және достар',[['Parent','Ата-ана'],['Cousin','Бөле / немере туыс'],['Relative','Туыс'],['Neighbor','Көрші'],['Friendship','Достық'],['Helpful','Көмекшіл'],['Friendly','Ақкөңіл'],['Invite','Шақыру'],['Celebrate','Мерекелеу'],['Support','Қолдау']]],
['Food and cooking','Тағам және ас әзірлеу',[['Ingredient','Құрамдас бөлік'],['Recipe','Рецепт'],['Boil','Қайнату'],['Fry','Қуыру'],['Bake','Пісіру'],['Taste','Дәм'],['Fresh','Жаңа піскен'],['Spicy','Ащы'],['Sweet','Тәтті'],['Healthy','Пайдалы']]],
['School and learning','Мектеп және оқу',[['Subject','Пән'],['Lesson','Сабақ'],['Homework','Үй жұмысы'],['Timetable','Сабақ кестесі'],['Knowledge','Білім'],['Improve','Жақсарту'],['Remember','Есте сақтау'],['Explain','Түсіндіру'],['Practice','Жаттығу жасау'],['Achieve','Қол жеткізу']]],
['Travel and transport','Саяхат және көлік',[['Journey','Сапар'],['Destination','Баратын жер'],['Platform','Перрон'],['Luggage','Жүк'],['Passenger','Жолаушы'],['Reservation','Брондау'],['Delay','Кідіріс'],['Route','Бағыт'],['Explore','Зерттеу'],['Abroad','Шетелде']]],
['Home and furniture','Үй және жиһаз',[['Furniture','Жиһаз'],['Shelf','Сөре'],['Curtain','Перде'],['Pillow','Жастық'],['Blanket','Көрпе'],['Ceiling','Төбе'],['Basement','Жертөле'],['Comfortable','Ыңғайлы'],['Repair','Жөндеу'],['Rent','Жалға алу']]],
['Health and body','Денсаулық және дене',[['Appointment','Қабылдауға жазылу'],['Symptom','Белгі'],['Recover','Сауығу'],['Medicine','Дәрі'],['Advice','Кеңес'],['Exercise','Жаттығу'],['Energy','Қуат'],['Rest','Демалыс'],['Healthy habit','Пайдалы әдет'],['Careful','Мұқият']]],
['Nature and weather','Табиғат және ауа райы',[['Weather','Ауа райы'],['Forecast','Болжам'],['Temperature','Температура'],['Cloudy','Бұлтты'],['Breeze','Самал жел'],['Wildlife','Жабайы табиғат'],['Environment','Қоршаған орта'],['Pollution','Ластану'],['Protect','Қорғау'],['Drought','Құрғақшылық']]],
['Work and careers','Жұмыс және мамандық',[['Career','Мансап'],['Employer','Жұмыс беруші'],['Employee','Қызметкер'],['Interview','Сұхбат'],['Experience','Тәжірибе'],['Skill','Дағды'],['Colleague','Әріптес'],['Salary','Жалақы'],['Opportunity','Мүмкіндік'],['Responsibility','Жауапкершілік']]],
['Technology and internet','Технология және интернет',[['Device','Құрылғы'],['Software','Бағдарламалық жасақтама'],['Update','Жаңарту'],['Download','Жүктеп алу'],['Upload','Жүктеу'],['Privacy','Құпиялылық'],['Secure','Қауіпсіз'],['Network','Желі'],['Access','Қол жеткізу'],['Artificial intelligence','Жасанды интеллект']]],
['Shopping and money','Сауда және ақша',[['Price','Баға'],['Discount','Жеңілдік'],['Receipt','Түбіртек'],['Customer','Тұтынушы'],['Purchase','Сатып алу'],['Affordable','Қолжетімді'],['Expensive','Қымбат'],['Refund','Ақшаны қайтару'],['Budget','Бюджет'],['Save money','Ақша жинау']]],
['Culture and art','Мәдениет және өнер',[['Exhibition','Көрме'],['Performance','Қойылым'],['Audience','Көрермендер'],['Tradition','Дәстүр'],['Heritage','Мұра'],['Creative','Шығармашыл'],['Painting','Кескіндеме'],['Novel','Роман'],['Influence','Әсер ету'],['Appreciate','Бағалау']]],
['Communication','Қарым-қатынас',[['Conversation','Әңгіме'],['Discussion','Талқылау'],['Whisper','Сыбырлау'],['Interrupt','Бөлу'],['Mention','Атап өту'],['Suggest','Ұсыну'],['Persuade','Сендіру'],['Clarify','Нақтылау'],['Misunderstanding','Түсінбеушілік'],['Point of view','Көзқарас']]],
['City and community','Қала және қоғам',[['Neighborhood','Аудан'],['Facilities','Нысандар'],['Crossroad','Жол қиылысы'],['Pedestrian','Жаяу жүргінші'],['Community','Қауымдастық'],['Public transport','Қоғамдық көлік'],['Convenient','Ыңғайлы'],['Crowded','Адам көп'],['Development','Даму'],['Volunteer','Ерікті']]],
['Sports and hobbies','Спорт және хобби',[['Competition','Жарыс'],['Training','Жаттығу'],['Teamwork','Топтық жұмыс'],['Equipment','Жабдық'],['Achievement','Жетістік'],['Opponent','Қарсылас'],['Hobby','Әуестік'],['Photography','Фотосурет түсіру'],['Collect','Жинау'],['Improve','Жақсарту']]],
['Time and plans','Уақыт және жоспар',[['Deadline','Соңғы мерзім'],['Schedule','Кесте'],['Postpone','Кейінге қалдыру'],['Arrange','Ұйымдастыру'],['Immediately','Дереу'],['Eventually','Ақырында'],['Meanwhile','Осы арада'],['Prioritize','Басымдық беру'],['Reminder','Еске салғыш'],['Punctual','Уақытты сақтайтын']]],
['Feelings and personality','Сезім және мінез',[['Confident','Өзіне сенімді'],['Curious','Қызығушылығы жоғары'],['Patient','Сабырлы'],['Generous','Жомарт'],['Reliable','Сенімді'],['Anxious','Алаңдаулы'],['Proud','Мақтан тұтатын'],['Disappointed','Көңілі қалған'],['Motivated','Ынталы'],['Calm','Сабырлы']]],
['Science and discovery','Ғылым және жаңалық',[['Research','Зерттеу'],['Evidence','Дәлел'],['Experiment','Тәжірибе'],['Discover','Ашу'],['Measure','Өлшеу'],['Theory','Теория'],['Data','Деректер'],['Analyze','Талдау'],['Conclusion','Қорытынды'],['Innovation','Жаңашылдық']]],
['Society and global issues','Қоғам және әлемдік мәселелер',[['Equality','Теңдік'],['Policy','Саясат / ереже'],['Economy','Экономика'],['Challenge','Мәселе'],['Solution','Шешім'],['Awareness','Хабардарлық'],['Resource','Ресурс'],['Sustainable','Тұрақты'],['Global','Жаһандық'],['Impact','Әсер']]],
['Academic English','Академиялық ағылшын',[['Furthermore','Сонымен қатар'],['Nevertheless','Соған қарамастан'],['Consequently','Нәтижесінде'],['In contrast','Керісінше'],['Significant','Маңызды'],['Indicate','Көрсету'],['Establish','Орнату'],['Interpret','Түсіндіру'],['Relevant','Қатысты'],['Evaluate','Бағалау']]]
];
const levels = {
A1:{desc:'Бастапқы деңгей: қарапайым сөздер, танысу және күнделікті сөйлемдер.',focus:['am / is / are','a және an артикльдері','көпше түр','this және that','have got','Present Simple','сұрақ құрастыру','can / cannot','there is / there are','сын есімдер','предлогтар','қайталау'],pattern:'I {verb} every day.',verbs:['study','read','play','help','cook','walk']},
A2:{desc:'Негізгі деңгей: күнделікті жағдайлар, өткен шақ және жоспарлар.',focus:['Past Simple','Future: going to','Comparatives','Countable және uncountable nouns','some / any','Present Continuous','must / should','adverbs of frequency','Present Perfect кіріспе','because / so','prepositions','қайталау'],pattern:'Yesterday, I {verb} with my friend.',verbs:['visited','watched','learned','prepared','travelled','practised']},
B1:{desc:'Орта деңгей: тәжірибе айту, пікір білдіру және күрделірек мәтіндер.',focus:['Present Perfect','Past Continuous','First Conditional','Passive Voice кіріспе','Relative clauses','Gerund және infinitive','Reported speech кіріспе','modal verbs','linking words','phrasal verbs','paragraph writing','қайталау'],pattern:'I have {verb} this skill for a while.',verbs:['developed','improved','explored','discussed','completed','noticed']},
B2:{desc:'Ортадан жоғары: дәлелдеу, салыстыру және күрделі грамматика.',focus:['Second Conditional','Third Conditional','Passive Voice','Reported Speech','Modal perfects','Causative form','Inversion кіріспе','advanced linking','hedging language','complex sentences','formal writing','қайталау'],pattern:'If I had more time, I would {verb} the issue.',verbs:['investigate','evaluate','reconsider','demonstrate','summarize','recommend']},
C1:{desc:'Жоғары деңгей: академиялық және кәсіби ағылшын, стиль мен дәлдік.',focus:['Inversion','Mixed Conditionals','Participle clauses','Advanced modal nuance','Cleft sentences','Nominalisation','Discourse markers','Register and tone','Collocations','Academic argument','Critical reading','қайталау'],pattern:'The evidence appears to {verb} the main argument.',verbs:['substantiate','challenge','illustrate','reinforce','undermine','highlight']},
C2:{desc:'Шеберлік деңгейі: реңк, идиома, дәлел және күрделі мәтінді талдау.',focus:['Nuanced modality','Ellipsis and substitution','Advanced inversion','Idiomatic precision','Rhetorical emphasis','Pragmatic meaning','Stylistic variation','Dense academic prose','Subtle distinctions','Synthesis and critique','Editing for precision','қайталау'],pattern:'A closer analysis may {verb} an overlooked distinction.',verbs:['reveal','elucidate','reconcile','differentiate','contextualise','reinterpret']}
};
const levelNames=Object.keys(levels);let id=1;const bank=[];
const taskFrames = [
 'Choose the correct meaning of the target word.',
 'Read the target word and identify its Kazakh translation.',
 'Check your understanding of the vocabulary in this lesson.',
 'Select the translation that matches the target word.',
 'Use the topic context to identify the correct meaning.',
 'Review the key vocabulary and choose the best translation.',
 'Match the English word with its exact Kazakh meaning.',
 'Test your understanding of this topic vocabulary.',
 'Identify the meaning that fits the English expression.',
 'Select the most accurate Kazakh equivalent.',
 'Read carefully and choose the correct vocabulary meaning.',
 'Demonstrate your understanding of the lesson vocabulary.'
];
const combos=[];
function makeCombos(n,k,prefix=[],from=0){
 if(prefix.length===k){combos.push(prefix.slice());return;}
 for(let i=from;i<=n-(k-prefix.length);i++)makeCombos(n,k,[...prefix,i],i+1);
}
makeCombos(10,5);
for(const level of levelNames){
 const cfg=levels[level];
 const levelIndex=levelNames.indexOf(level);
 for(let topicIndex=0;topicIndex<topics.length;topicIndex++){
  const topic=topics[topicIndex];
  for(let unit=0;unit<84;unit++){
   // 84 different five-word combinations per topic, without repeating a complete set.
   const combo=combos[(unit*3+levelIndex*17+topicIndex*11)%combos.length];
   const words=combo.map(i=>topic[2][i]);
   const focus=cfg.focus[unit%cfg.focus.length];
   const verb=cfg.verbs[(unit+topicIndex+levelIndex)%cfg.verbs.length];
   const sentenceFrames=[
    `I ${verb} the topic of ${topic[0].toLowerCase()} carefully.`,
    `We can ${verb} new ideas about ${topic[0].toLowerCase()}.`,
    `This lesson helps learners ${verb} useful information.`,
    `Students ${verb} examples connected with ${topic[0].toLowerCase()}.`,
    `You should ${verb} the key points before the next lesson.`,
    `They ${verb} different aspects of ${topic[0].toLowerCase()} together.`,
    `Our class will ${verb} this subject in more detail.`,
    `A good learner can ${verb} the main idea clearly.`,
    `The example shows how to ${verb} the topic in context.`,
    `I want to ${verb} my understanding through practice.`,
    `The task asks you to ${verb} the information accurately.`,
    `Learners often ${verb} this skill through regular study.`
   ];
   const sentence=sentenceFrames[(unit+topicIndex*2+levelIndex*3)%sentenceFrames.length];
   const levelTask = {
    A1:'Complete a simple everyday vocabulary check.',
    A2:'Use the vocabulary in a familiar everyday context.',
    B1:'Choose the meaning that best fits the topic context.',
    B2:'Distinguish the most accurate meaning from close alternatives.',
    C1:'Identify the precise meaning and register of the vocabulary.',
    C2:'Interpret the vocabulary precisely, considering nuance and context.'
   }[level];
   const pick = (arr, n) => arr[n % arr.length];
   const otherWords = topic[2].filter(x=>!words.some(w=>w[0]===x[0]));
   const makeOptions = (correct, distractors) => {
    const unique=[...new Set([correct,...distractors].filter(Boolean))].slice(0,3);
    while(unique.length<3) unique.push(`Option ${unique.length+1}`);
    const shift=(unit+levelIndex+topicIndex)%unique.length;
    return unique.slice(shift).concat(unique.slice(0,shift));
   };
   const target=words[unit%words.length];
   const alt1=pick(otherWords,unit+1), alt2=pick(otherWords,unit+4);
   const vocabQuestion={type:'vocabulary',label:'Сөз аудару',prompt:`Choose the Kazakh meaning of “${target[0]}”. [${level}-${topicIndex+1}-${unit+1}]`,options:makeOptions(target[1],[alt1[1],alt2[1]]),answer:target[1]};
   const fillSentence=`I want to _____ ${topic[0].toLowerCase()} better.`;
   const fillQuestion={type:'fill',label:'Бос орынды толтыр',prompt:`Complete the sentence: “${fillSentence}” [${level}-${topicIndex+1}-${unit+1}]`,options:makeOptions(verb,[cfg.verbs[(unit+1)%cfg.verbs.length],cfg.verbs[(unit+2)%cfg.verbs.length]]),answer:verb};
   const orderWords=['every day,','I',verb,'new ideas','about',topic[0].toLowerCase()+'.'];
   const ordered=`I ${verb} new ideas about ${topic[0].toLowerCase()} every day.`;
   const orderQuestion={type:'order',label:'Сөйлем құрастыру',prompt:`Choose the correctly ordered sentence from these word groups: “${orderWords.join(' / ')}” [${level}-${topicIndex+1}-${unit+1}]`,options:makeOptions(ordered,[`Every day ${verb} I new ideas about ${topic[0].toLowerCase()}.`,`I new ideas ${verb} about ${topic[0].toLowerCase()} every day.`]),answer:ordered};
   const passage=`${topic[0]} is part of everyday experience. People learn useful words such as ${words[0][0].toLowerCase()} and ${words[1][0].toLowerCase()}. They can ${verb} ideas, share information and practise English in real situations.`;
   const readingQuestion={type:'reading',label:'Мәтінді түсіну',passage,prompt:`According to the text, which two words are mentioned as useful vocabulary? [${level}-${topicIndex+1}-${unit+1}]`,options:makeOptions(`${words[0][0]} and ${words[1][0]}`,[`${words[2][0]} and ${words[3][0]}`,`${words[1][0]} and ${words[4][0]}`]),answer:`${words[0][0]} and ${words[1][0]}`};
   const dialogue=`A: What are you learning about today?\nB: I am learning about ${topic[0].toLowerCase()}.\nA: What will you do with the new words?`;
   const dialogueAnswer=`I will ${verb} them in a sentence.`;
   const dialogueQuestion={type:'dialogue',label:'Диалог',dialogue,prompt:`Choose the most suitable reply. [${level}-${topicIndex+1}-${unit+1}]`,options:makeOptions(dialogueAnswer,[`I yesterday the lesson.`,`Because the weather is blue.`]),answer:dialogueAnswer};
   const questions=[vocabQuestion,fillQuestion,orderQuestion,readingQuestion,dialogueQuestion];
   bank.push({
    id:id++,level,
    title:`${topic[0]} — ${String(unit+1).padStart(2,'0')}-сабақ`,
    desc:`${topic[1]}. ${cfg.desc} Осы деңгейге арналған тапсырма: ${levelTask}`,
    focus,
    grammar:`${focus}: ${level==='A1'?'Қарапайым сөйлем құрып, үлгіні дауыстап оқы.':level==='A2'?'Ережені мысалмен байланыстырып, сөйлемді өзің туралы айтып көр.':level==='B1'?'Мағынаны сақтап, сөйлемді өз тәжірибеңмен толықтыр.':level==='B2'?'Грамматикалық құрылымды пікір мен дәлел келтіруде қолдан.':level==='C1'?'Регистр мен мағыналық дәлдікті сақтап, құрылымды күрделі контексте қолдан.':'Реңк пен контексті ескеріп, құрылымды дәл әрі табиғи қолдан.'}`,
    example:sentence,words,q:questions,
    passage,
    dialogue,
    lessonGoal:`By the end of this lesson, you can use ${target[0].toLowerCase()} and related vocabulary when discussing ${topic[0].toLowerCase()}.`,
    grammarTip:`${focus}. Read the example, notice the word order, then create one new sentence about ${topic[0].toLowerCase()}.`,
    speakingTask:`Say three original sentences about ${topic[0].toLowerCase()}. Use at least two of these words: ${words.slice(0,3).map(w=>w[0]).join(', ')}.`,
    writingTask:`Write 3–4 sentences about ${topic[0].toLowerCase()}. Include at least three new vocabulary items and check your grammar.`
   });
  }
 }
}
window.LESSON_BANK=bank;
})();
