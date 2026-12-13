export interface WordCard {
  word: string;
  meaningAr: string;
  example: string;
  speakSentence: string;
  visualEmoji: string;
}

export interface ChallengeItem {
  id: string;
  type: 'mcq' | 'order';
  question: string;
  hintAr: string;
  options: string[];
  answer: string;
}

export interface StageData {
  id: number;
  unit: string;
  title: string;
  titleAr: string;
  goalEn: string;
  goalAr: string;
  words: WordCard[];
  storyTitle: string;
  storyLines: { speaker?: string; en: string; ar: string }[];
  challenges: ChallengeItem[];
  summaryPointsAr: string[];
}

export const STAGES: StageData[] = [
  {
    id: 1,
    unit: 'Unit 10 · Lesson 1',
    title: 'Technology & The Past',
    titleAr: 'التكنولوجيا والماضي',
    goalEn: 'Today I can say 6 technology words and talk about ancient pumps.',
    goalAr: 'اليوم أستطيع نطق ٦ كلمات عن التكنولوجيا والتحدث عن المضخات القديمة.',
    words: [
      { word: 'ancient', meaningAr: 'قديم جداً', example: 'Jericho is an ancient city.', speakSentence: 'Jericho is an ancient city.', visualEmoji: '🏛️' },
      { word: 'civilization', meaningAr: 'حضارة', example: 'Our country has a great civilization.', speakSentence: 'Our country has a great civilization.', visualEmoji: '🌍' },
      { word: 'machine', meaningAr: 'آلة', example: 'We have a good washing machine.', speakSentence: 'We have a good machine.', visualEmoji: '⚙️' },
      { word: 'pump', meaningAr: 'مضخة', example: 'The pump is powered by a motor.', speakSentence: 'We use a pump to move water.', visualEmoji: '🚰' },
      { word: 'century', meaningAr: 'قرن (١٠٠ سنة)', example: 'We are in the 21st century.', speakSentence: 'A century is one hundred years.', visualEmoji: '⏳' },
      { word: 'program', meaningAr: 'برنامج / يبرمج', example: 'This is a very good computer program.', speakSentence: 'I like this computer program.', visualEmoji: '💻' }
    ],
    storyTitle: 'Dialogue: Technology & Ancient Egypt',
    storyLines: [
      { speaker: 'Teacher', en: 'People have used technology to change the world. Any ideas?', ar: 'استخدم الناس التكنولوجيا لتغيير العالم. هل لديكم أفكار؟' },
      { speaker: 'Hiba', en: 'Mobiles have made life easier.', ar: 'الهواتف المحمولة جعلت الحياة أسهل.' },
      { speaker: 'Teacher', en: "That's a good example! Now, let's think back to ancient civilization.", ar: 'هذا مثال جيد! الآن لنعد بذاكرتنا إلى الحضارات القديمة.' },
      { speaker: 'Firas', en: 'In ancient Egypt, farmers moved water from the river with an ancient pump.', ar: 'في مصر القديمة، نقل المزارعون الماء من النهر بمضخة قديمة.' }
    ],
    challenges: [
      {
        id: 's1q1',
        type: 'mcq',
        question: 'We use a ______ to move water from the river to the farm.',
        hintAr: 'الكلمة تعني مضخة الماء.',
        options: ['pump', 'radio', 'century'],
        answer: 'pump'
      },
      {
        id: 's1q2',
        type: 'mcq',
        question: 'A ______ is 100 years.',
        hintAr: 'فترة زمنية تساوي مئة عام.',
        options: ['decade', 'century', 'program'],
        answer: 'century'
      },
      {
        id: 's1q3',
        type: 'mcq',
        question: 'Today we ______ large, thin TVs on the walls.',
        hintAr: 'الفعل الذي يعني يعلّق على الحائط.',
        options: ['hang', 'find out', 'think back'],
        answer: 'hang'
      },
      {
        id: 's1q4',
        type: 'order',
        question: 'Choose the correct sentence order:',
        hintAr: 'ابدئي بـ This is a picture...',
        options: [
          'This is a picture of an ancient water pump.',
          'Water pump an ancient of is picture This.',
          'An ancient picture of water pump is This.'
        ],
        answer: 'This is a picture of an ancient water pump.'
      }
    ],
    summaryPointsAr: [
      'إتقان مفردات التكنولوجيا: ancient, civilization, machine, pump, century, program.',
      'التعرف على المضخات القديمة وكيف نقل المزارعون المياه قديماً.',
      'استخدام عبارات الحوار اليومية: That is a good example! / Any ideas?'
    ]
  },
  {
    id: 2,
    unit: 'Unit 10 · Lesson 2',
    title: 'Future Technology & Reading',
    titleAr: 'تكنولوجيا المستقبل والقراءة',
    goalEn: 'Today I can read about future computers and answer True/False questions.',
    goalAr: 'اليوم أستطيع قراءة نص عن حواسيب المستقبل والإجابة بصح أو خطأ.',
    words: [
      { word: 'decade', meaningAr: 'عقد (١٠ سنوات)', example: 'We will use technology more in the next decades.', speakSentence: 'A decade is ten years.', visualEmoji: '📅' },
      { word: 'children', meaningAr: 'أطفال', example: 'Children will use small laptops at school.', speakSentence: 'Children love learning with technology.', visualEmoji: '👧🧒' },
      { word: 'large', meaningAr: 'كبير', example: 'Large thin TVs hang on walls.', speakSentence: 'We have a large screen.', visualEmoji: '🖥️' },
      { word: 'life', meaningAr: 'الحياة', example: 'Technology has changed our life.', speakSentence: 'Technology makes life easier.', visualEmoji: '🌟' },
      { word: 'find out', meaningAr: 'يكتشف', example: "Let's find out how computers work.", speakSentence: 'Let us find out the answer.', visualEmoji: '🔍' },
      { word: 'example', meaningAr: 'مثال', example: 'Mobile phones are a great example.', speakSentence: 'This is a clear example.', visualEmoji: '💡' }
    ],
    storyTitle: 'Reading: How Will Technology Change Our Future?',
    storyLines: [
      { en: 'Today, computers sit on desks at home, school, and work.', ar: 'اليوم توجد الحواسيب على المكاتب في البيت والمدرسة والعمل.' },
      { en: 'We use mobile phones to take photos, send messages, and talk to people.', ar: 'نستخدم الهواتف لالتقاط الصور وإرسال الرسائل والتحدث مع الناس.' },
      { en: 'In the next decades, children may take a small laptop with them all day.', ar: 'في العقود القادمة، قد يحمل الأطفال حاسوباً صغيراً طوال اليوم.' },
      { en: 'Some scientists say children will have lessons on computers and teachers will program them.', ar: 'يقول بعض العلماء إن الأطفال سيتعلمون عبر الحواسيب وسيقوم المعلمون ببرمجتها.' }
    ],
    challenges: [
      {
        id: 's2q1',
        type: 'mcq',
        question: 'True or False: We use computers at work only.',
        hintAr: 'راجعي السطر الأول: نستخدمها في البيت والمدرسة والعمل.',
        options: ['False', 'True'],
        answer: 'False'
      },
      {
        id: 's2q2',
        type: 'mcq',
        question: 'True or False: Mobile phones nowadays are like small computers.',
        hintAr: 'الهواتف الذكية تؤدي مهام الحاسوب.',
        options: ['True', 'False'],
        answer: 'True'
      },
      {
        id: 's2q3',
        type: 'mcq',
        question: 'Will schools use computers more and more in the future?',
        hintAr: 'الإجابة القصيرة المثبتة مع will.',
        options: ['Yes, they will.', 'No, they will.', 'Yes, it is.'],
        answer: 'Yes, they will.'
      },
      {
        id: 's2q4',
        type: 'mcq',
        question: 'What is the opposite of "thick" from the passage?',
        hintAr: 'تصف شاشات التلفاز الحديثة على الجدران.',
        options: ['thin', 'large', 'ancient'],
        answer: 'thin'
      }
    ],
    summaryPointsAr: [
      'قراءة وفهم نص تكنولوجيا الحاضر والمستقبل باللغة الإنجليزية البسيطة.',
      'التمييز بين الجمل الصحيحة والخاطئة والإجابة المختصرة بـ Yes, they will.',
      'استخراج الأضداد والمفردات من النص القرائي.'
    ]
  },
  {
    id: 3,
    unit: 'Unit 10 · Lesson 3',
    title: 'Reported Speech & Plurals',
    titleAr: 'الكلام المنقول والجمع',
    goalEn: 'Today I can report simple sentences and write plural nouns correctly.',
    goalAr: 'اليوم أستطيع نقل الجمل البسيطة وكتابة صيغة الجمع للأسماء بشكل صحيح.',
    words: [
      { word: 'says', meaningAr: 'يقول / تقول', example: 'Maha says she has a laptop.', speakSentence: 'Maha says she has a laptop.', visualEmoji: '💬' },
      { word: 'keys', meaningAr: 'مفاتيح', example: 'She says she has lost her keys.', speakSentence: 'I have my house keys.', visualEmoji: '🔑' },
      { word: 'watches', meaningAr: 'ساعات يد', example: 'Plural of watch is watches.', speakSentence: 'I have two watches.', visualEmoji: '⌚' },
      { word: 'countries', meaningAr: 'دول / بلدان', example: 'Plural of country is countries.', speakSentence: 'Many countries love football.', visualEmoji: '🗺️' },
      { word: 'men', meaningAr: 'رجال (جمع شاذ)', example: 'Plural of man is men.', speakSentence: 'The men are working.', visualEmoji: '👨‍👨‍👦' },
      { word: 'feet', meaningAr: 'أقدام (جمع شاذ)', example: 'Plural of foot is feet.', speakSentence: 'Wash your hands and feet.', visualEmoji: '🦶' }
    ],
    storyTitle: 'Grammar Mini-Story: Reporting Friends',
    storyLines: [
      { speaker: 'Maha', en: '"I have lost my keys." -> Maha says she has lost her keys.', ar: 'نحذف علامتي التنصيص ونحوّل I إلى she و have إلى has.' },
      { speaker: 'Ali', en: '"I have a laptop." -> Ali says he has a laptop.', ar: 'مع Ali نستخدم الضمير he.' },
      { speaker: 'The boys', en: '"We are playing tennis." -> The boys say they are playing tennis.', ar: 'مع الجمع نستخدم they.' },
      { speaker: 'Rule Tip', en: 'Add -es after ch, sh, x, s (watch -> watches, box -> boxes).', ar: 'نضيف es بعد النهايات ch, sh, x, s.' }
    ],
    challenges: [
      {
        id: 's3q1',
        type: 'mcq',
        question: 'Ayman says, "I like orange juice." -> Ayman says ______ likes orange juice.',
        hintAr: 'أيمن مذكر، فما الضمير المناسب؟',
        options: ['he', 'she', 'they'],
        answer: 'he'
      },
      {
        id: 's3q2',
        type: 'mcq',
        question: 'The children say ______ love pizza.',
        hintAr: 'الأطفال جمع، نستخدم ضمير الجمع.',
        options: ['they', 'he', 'I'],
        answer: 'they'
      },
      {
        id: 's3q3',
        type: 'mcq',
        question: 'What is the plural of "library"?',
        hintAr: 'تنتهي بـ y قبلها حرف ساكن، فتتحول إلى ies.',
        options: ['libraries', 'librarys', 'libraryes'],
        answer: 'libraries'
      },
      {
        id: 's3q4',
        type: 'mcq',
        question: 'What is the plural of "child"?',
        hintAr: 'جمع شاذ تعلمناه في البطاقة.',
        options: ['children', 'childs', 'childes'],
        answer: 'children'
      }
    ],
    summaryPointsAr: [
      'تحويل الكلام المباشر إلى منقول مع say/says وتغيير الضمائر (I -> he/she, we -> they).',
      'إتقان قواعد جمع الأسماء المنتظمة (-s, -es, -ies) والشاذة (men, children, feet).'
    ]
  },
  {
    id: 4,
    unit: 'Unit 11 · Lesson 1',
    title: 'Visiting a Modern City',
    titleAr: 'زيارة مدينة حديثة',
    goalEn: 'Today I can describe modern cities using 6 new words.',
    goalAr: 'اليوم أستطيع وصف المدن الحديثة باستخدام ٦ كلمات جديدة.',
    words: [
      { word: 'bridge', meaningAr: 'جسر', example: 'What a beautiful bridge over the river!', speakSentence: 'Let us walk across the bridge.', visualEmoji: '🌉' },
      { word: 'modern', meaningAr: 'حديث', example: 'Modern cities are always busy.', speakSentence: 'This is a modern city.', visualEmoji: '🏙️' },
      { word: 'traffic', meaningAr: 'حركة السير', example: 'There is a lot of traffic in the street.', speakSentence: 'There is heavy traffic today.', visualEmoji: '🚗' },
      { word: 'visitor', meaningAr: 'زائر / سائح', example: 'Lots of visitors come to visit Bethlehem.', speakSentence: 'Visitors love our city.', visualEmoji: '🧳' },
      { word: 'pollution', meaningAr: 'تلوث', example: 'Pollution makes the air dirty.', speakSentence: 'We must stop pollution.', visualEmoji: '🌫️' },
      { word: 'plastic', meaningAr: 'بلاستيك', example: 'Some tables are made of plastic.', speakSentence: 'This chair is made of plastic.', visualEmoji: '♻️' }
    ],
    storyTitle: 'City Walk: Keeping Our City Clean',
    storyLines: [
      { speaker: 'Visitor', en: 'Look at that modern bridge over the river!', ar: 'انظر إلى ذلك الجسر الحديث فوق النهر!' },
      { speaker: 'Guide', en: 'Yes, the city centre is very busy and there is a lot of traffic.', ar: 'نعم، مركز المدينة مزدحم جداً وهناك الكثير من حركة السير.' },
      { speaker: 'Visitor', en: 'Rubbish and plastic make the streets untidy and ugly.', ar: 'القمامة والبلاستيك يجعلان الشوارع غير مرتبة وقبيحة.' },
      { speaker: 'Guide', en: 'You are right. We must stop pollution to keep our city clean.', ar: 'معك حق. يجب أن نوقف التلوث لنحافظ على نظافة مدينتنا.' }
    ],
    challenges: [
      {
        id: 's4q1',
        type: 'mcq',
        question: "We'll be late - there is a lot of ______ in the streets.",
        hintAr: 'الكلمة التي تعني ازدحام السيارات وحركة السير.',
        options: ['traffic', 'bridge', 'bank'],
        answer: 'traffic'
      },
      {
        id: 's4q2',
        type: 'mcq',
        question: 'Let us go across the ______ over the river.',
        hintAr: 'نستخدمه للعبور فوق النهر.',
        options: ['bridge', 'visitor', 'plastic'],
        answer: 'bridge'
      },
      {
        id: 's4q3',
        type: 'mcq',
        question: 'I need to get some money from the ______.',
        hintAr: 'المكان الذي نحصل منه على النقود.',
        options: ['bank', 'centre', 'traffic'],
        answer: 'bank'
      },
      {
        id: 's4q4',
        type: 'mcq',
        question: '______ makes the air dirty.',
        hintAr: 'مشكلة بيئية تجعل الهواء ملوثاً.',
        options: ['Pollution', 'Visitor', 'Money'],
        answer: 'Pollution'
      }
    ],
    summaryPointsAr: [
      'التعرف على مفردات المدينة الحديثة: bridge, modern, traffic, visitor, pollution, plastic.',
      'التعبير عن أهمية الحفاظ على نظافة الشوارع والحد من التلوث.'
    ]
  },
  {
    id: 5,
    unit: 'Unit 12 · Lessons 1–3',
    title: 'Arts, Crafts & Directions',
    titleAr: 'الحرف الفلسطينية والاتجاهات',
    goalEn: 'Today I can name Palestinian crafts and give clear directions.',
    goalAr: 'اليوم أستطيع تسمية حرف فلسطينية وإعطاء اتجاهات واضحة للطريق.',
    words: [
      { word: 'gift', meaningAr: 'هدية', example: 'Visitors buy gifts for their friends.', speakSentence: 'I bought a nice gift.', visualEmoji: '🎁' },
      { word: 'vase', meaningAr: 'مزهرية', example: 'Hebron is famous for blue glass vases.', speakSentence: 'Put the flowers in the vase.', visualEmoji: '🏺' },
      { word: 'wicker', meaningAr: 'خيزران', example: 'In Gaza craftsmen make furniture from wicker.', speakSentence: 'Gaza is famous for wicker furniture.', visualEmoji: '🪑' },
      { word: 'pattern', meaningAr: 'نقش / شكل', example: 'Artists paint beautiful patterns on plates.', speakSentence: 'This plate has a lovely pattern.', visualEmoji: '🎨' },
      { word: 'straight ahead', meaningAr: 'في خط مستقيم', example: 'Go straight ahead along this road.', speakSentence: 'Go straight ahead, please.', visualEmoji: '⬆️' },
      { word: 'corner', meaningAr: 'زاوية', example: 'The gift shop is on the corner.', speakSentence: 'The mosque is on the corner.', visualEmoji: '📍' }
    ],
    storyTitle: 'Palestinian Crafts & Asking the Way',
    storyLines: [
      { speaker: 'Story', en: 'Hebron is famous for blue glass vases, Bethlehem for wood, and Gaza for wicker furniture.', ar: 'تشتهر الخليل بمزهريات الزجاج الأزرق، وبيت لحم بالخشب، وغزة بأثاث الخيزران.' },
      { speaker: 'Tourist', en: 'Excuse me, can you tell me the way to the gift shop, please?', ar: 'عفواً، هل يمكنك أن تدلني على الطريق إلى محل الهدايا؟' },
      { speaker: 'Student', en: 'Yes, of course! Go along this road and turn left. It is next to the mosque.', ar: 'نعم بالتأكيد! امشِ على طول هذا الشارع واتجه يساراً. إنه بجانب المسجد.' },
      { speaker: 'Tourist', en: "You've been a great help!", ar: 'لقد كنتَ عوناً رائعاً!' }
    ],
    challenges: [
      {
        id: 's5q1',
        type: 'mcq',
        question: 'In Gaza, craftsmen make beautiful furniture from ______.',
        hintAr: 'الحرفة التي تشتهر بها غزة في النص.',
        options: ['wicker', 'glass', 'plastic'],
        answer: 'wicker'
      },
      {
        id: 's5q2',
        type: 'mcq',
        question: 'Hebron is famous for blue ______ vases and jugs.',
        hintAr: 'المادة التي تُصنع منها مزهريات الخليل.',
        options: ['glass', 'wood', 'wicker'],
        answer: 'glass'
      },
      {
        id: 's5q3',
        type: 'mcq',
        question: 'Can you tell me the ______ to the gift shop, please?',
        hintAr: 'نستخدمها للسؤال عن الطريق.',
        options: ['way', 'vase', 'plate'],
        answer: 'way'
      },
      {
        id: 's5q4',
        type: 'mcq',
        question: 'Which word shows the first step in directions?',
        hintAr: 'أداة الربط التي تعني أولاً.',
        options: ['First', 'Finally', 'Next'],
        answer: 'First'
      }
    ],
    summaryPointsAr: [
      'التعرف على الحرف اليدوية في القدس والخليل وبيت لحم وغزة.',
      'السؤال عن الطريق وإعطاء الاتجاهات باستخدام go straight ahead, turn left/right, next to, on the corner.'
    ]
  },
  {
    id: 6,
    unit: 'Unit 13 · Lessons 1–3',
    title: 'Table Manners & However/But',
    titleAr: 'آداب المائدة والربط بـ However / But',
    goalEn: 'Today I can talk about table manners and join ideas with but/however.',
    goalAr: 'اليوم أستطيع التحدث عن آداب المائدة وربط الأفكار باستخدام but و however.',
    words: [
      { word: 'delicious', meaningAr: 'لذيذ', example: 'Pizza is so delicious!', speakSentence: 'My mum cooks delicious food.', visualEmoji: '🍲' },
      { word: 'waiter', meaningAr: 'نادل', example: 'The waiter brings food in a restaurant.', speakSentence: 'The waiter is very polite.', visualEmoji: '🧑‍🍳' },
      { word: 'acceptable', meaningAr: 'مقبول', example: 'It is acceptable to drink water in class.', speakSentence: 'This behavior is acceptable.', visualEmoji: '✅' },
      { word: 'impolite', meaningAr: 'غير مهذب', example: 'It is impolite to shout at friends.', speakSentence: 'Do not be impolite.', visualEmoji: '🚫' },
      { word: 'empty', meaningAr: 'فارغ / يفرغ', example: 'The plate is empty now.', speakSentence: 'The glass is empty.', visualEmoji: '🍽️' },
      { word: 'however', meaningAr: 'مع ذلك / على أية حال', example: 'I like fish. However, I do not like chicken.', speakSentence: 'The food is tasty. However, I am full.', visualEmoji: '🔄' }
    ],
    storyTitle: 'Table Manners Around the World',
    storyLines: [
      { en: 'In most countries, plates remain on the table when people eat.', ar: 'في معظم الدول تبقى الأطباق على الطاولة عند الأكل.' },
      { en: 'However, in China people raise rice bowls to their mouths.', ar: 'مع ذلك، في الصين يرفع الناس أوعية الأرز إلى أفواههم.' },
      { en: 'In China it is polite to leave some food on your plate to show you are full.', ar: 'في الصين من المهذب ترك بعض الطعام في الطبق لإظهار الشبع.' },
      { en: 'Grammar Tip: Alia likes fish, but she does not like chicken.', ar: 'تأتي but وسط الجملة بعد فاصلة، وتأتي However بداية الجملة الثانية.' }
    ],
    challenges: [
      {
        id: 's6q1',
        type: 'mcq',
        question: 'A ______ works in a restaurant and brings the food.',
        hintAr: 'الشخص الذي يقدم الطعام في المطعم.',
        options: ['waiter', 'visitor', 'driver'],
        answer: 'waiter'
      },
      {
        id: 's6q2',
        type: 'mcq',
        question: 'It is ______ to talk with your mouth full.',
        hintAr: 'تصرف غير لائق أو غير مهذب.',
        options: ['impolite', 'acceptable', 'delicious'],
        answer: 'impolite'
      },
      {
        id: 's6q3',
        type: 'mcq',
        question: 'In China, if you ______ your plate, people think you are still hungry.',
        hintAr: 'الفعل الذي يعني يُفرغ الطبق تماماً.',
        options: ['empty', 'raise', 'order'],
        answer: 'empty'
      },
      {
        id: 's6q4',
        type: 'mcq',
        question: 'I like rice, ______ I prefer potatoes.',
        hintAr: 'نربط فكرتين متناقضتين داخل نفس الجملة بعد الفاصلة.',
        options: ['but', 'However', 'because'],
        answer: 'but'
      }
    ],
    summaryPointsAr: [
      'مقارنة آداب المائدة في فلسطين والعالم والصين.',
      'التمييز الدقيق في علامات الترقيم بين but و However.'
    ]
  },
  {
    id: 7,
    unit: 'Unit 14 · Lesson 1 & Unit 5 · Lesson 2',
    title: 'Palestinian Embroidery & Goal!',
    titleAr: 'التطريز الفلسطيني وكأس العالم',
    goalEn: 'Today I can talk about Palestinian embroidery and football facts.',
    goalAr: 'اليوم أستطيع التحدث عن التطريز الفلسطيني ومعلومات كرة القدم.',
    words: [
      { word: 'embroidery', meaningAr: 'تطريز', example: 'Palestinian embroidery has a 4000-year history.', speakSentence: 'I love Palestinian embroidery.', visualEmoji: '🪡' },
      { word: 'design', meaningAr: 'تصميم / يصمم', example: 'I like the design of that dress.', speakSentence: 'That dress has a wonderful design.', visualEmoji: '👗' },
      { word: 'pass on', meaningAr: 'يمرر / ينقل', example: 'Mothers pass on skills to their daughters.', speakSentence: 'Mothers pass on embroidery skills.', visualEmoji: '🤝' },
      { word: 'skills', meaningAr: 'مهارات', example: 'I should improve my English skills.', speakSentence: 'She has great embroidery skills.', visualEmoji: '⭐' },
      { word: 'wonderful', meaningAr: 'رائع', example: 'I love that dress, it is wonderful!', speakSentence: 'Your work is wonderful!', visualEmoji: '✨' },
      { word: 'safe', meaningAr: 'آمن (عكس dangerous)', example: 'A host country needs safe places for visitors.', speakSentence: 'This is a safe place.', visualEmoji: '🛡️' }
    ],
    storyTitle: 'Heritage & Sport: Embroidery and the World Cup',
    storyLines: [
      { speaker: 'Mona', en: 'Look at the embroidery on these dresses. They are wonderful!', ar: 'انظري إلى التطريز على هذه الأثواب. إنها رائعة!' },
      { speaker: 'Sophie', en: 'I love that dress! I intend to learn embroidery in the summer holiday.', ar: 'أحب هذا الثوب! أنوي تعلم التطريز في العطلة الصيفية.' },
      { speaker: 'World Cup', en: 'Football is the world’s favorite sport with more than 250 million players.', ar: 'كرة القدم هي الرياضة المفضلة في العالم بأكثر من ٢٥٠ مليون لاعب.' },
      { speaker: 'World Cup', en: 'Every four years, the 32 best teams go to the World Cup finals.', ar: 'كل أربع سنوات يتأهل أفضل ٣٢ منتخباً إلى نهائيات كأس العالم.' }
    ],
    challenges: [
      {
        id: 's7q1',
        type: 'mcq',
        question: 'Palestinian ______ has a history of 4000 years.',
        hintAr: 'فن تراثي فلسطيني عريق على الأثواب.',
        options: ['embroidery', 'magazine', 'traffic'],
        answer: 'embroidery'
      },
      {
        id: 's7q2',
        type: 'mcq',
        question: 'Mothers ______ the skills of embroidery to their daughters.',
        hintAr: 'فعل مركب يعني ينقل أو يورّث المهارة.',
        options: ['pass on', 'come back', 'think back'],
        answer: 'pass on'
      },
      {
        id: 's7q3',
        type: 'mcq',
        question: 'How many teams go to the World Cup finals?',
        hintAr: 'العدد المذكور في نص كأس العالم.',
        options: ['32 teams', '200 teams', '16 teams'],
        answer: '32 teams'
      },
      {
        id: 's7q4',
        type: 'mcq',
        question: 'What is the opposite of "dangerous"?',
        hintAr: 'كلمة تعني آمن من نص كأس العالم.',
        options: ['safe', 'worst', 'past'],
        answer: 'safe'
      }
    ],
    summaryPointsAr: [
      'التعرف على مفردات التطريز الفلسطيني والتعبير عن الإعجاب بالتراث.',
      'فهم نص كأس العالم واستخراج الأضداد والمعلومات الرقمية.'
    ]
  },
  {
    id: 8,
    unit: 'Units 15 & 16 · Lessons 1–3',
    title: 'The Talking World & Nature Picnic',
    titleAr: 'عالم التواصل ونزهة الطبيعة',
    goalEn: 'Today I can talk about video calls, nature picnics, and rules.',
    goalAr: 'اليوم أستطيع التحدث عن مكالمات الفيديو ونزهة الطبيعة والقواعد.',
    words: [
      { word: 'microphone', meaningAr: 'ميكروفون / مكبر صوت', example: 'Please turn on the microphone.', speakSentence: 'Turn on your microphone, please.', visualEmoji: '🎙️' },
      { word: 'video call', meaningAr: 'مكالمة فيديو', example: 'I make a video call to speak to my family.', speakSentence: 'Let us make a video call.', visualEmoji: '📹' },
      { word: 'satellite', meaningAr: 'قمر صناعي', example: 'Satellites help us communicate around the world.', speakSentence: 'Satellites orbit in space.', visualEmoji: '🛰️' },
      { word: 'nature', meaningAr: 'طبيعة', example: 'We enjoy nature with our family.', speakSentence: 'I love flowers and nature.', visualEmoji: '🌿' },
      { word: 'protect', meaningAr: 'يحمي', example: 'Huge trees protect us from the sun and wind.', speakSentence: 'Trees protect us from the sun.', visualEmoji: '🌳' },
      { word: 'weekend', meaningAr: 'نهاية الأسبوع', example: 'We go for a picnic at the weekend.', speakSentence: 'Let us go for a picnic at the weekend.', visualEmoji: '🧺' }
    ],
    storyTitle: 'Modern Calls & A Family Picnic',
    storyLines: [
      { speaker: 'Majed', en: 'To make a video call, we need a camera and a microphone.', ar: 'لإجراء مكالمة فيديو نحتاج إلى كاميرا وميكروفون.' },
      { speaker: 'Grammar 1', en: 'We must wash our hands before eating. We do not have to run; it is early.', ar: 'نستخدم must/have to للضرورة، و don’t have to لعدم الضرورة.' },
      { speaker: 'Picnic', en: 'At the weekend, we walk along a narrow path to the woods with huge trees.', ar: 'في نهاية الأسبوع نمشي في ممر ضيق نحو الغابة ذات الأشجار الضخمة.' },
      { speaker: 'Grammar 2', en: 'It may rain today, so we might take an umbrella.', ar: 'نستخدم may و might للتعبير عن الاحتمال.' }
    ],
    challenges: [
      {
        id: 's8q1',
        type: 'mcq',
        question: 'I cannot hear you! Please turn on the ______.',
        hintAr: 'الجهاز المسؤول عن نقل الصوت.',
        options: ['microphone', 'sandwich', 'route'],
        answer: 'microphone'
      },
      {
        id: 's8q2',
        type: 'mcq',
        question: 'Huge old trees ______ us from the wind and the sun.',
        hintAr: 'الفعل الذي يعني يحمي.',
        options: ['protect', 'forget', 'catch'],
        answer: 'protect'
      },
      {
        id: 's8q3',
        type: 'mcq',
        question: 'The classroom is already clean. We ______ clean it.',
        hintAr: 'ليس من الضروري تنظيفه لأنه نظيف بالفعل.',
        options: ["don't have to", 'must', 'has to'],
        answer: "don't have to"
      },
      {
        id: 's8q4',
        type: 'mcq',
        question: 'Sami ______ come to the party. I am not sure.',
        hintAr: 'أداة تفيد الاحتمال وعدم التأكد.',
        options: ['may', 'must', 'before'],
        answer: 'may'
      }
    ],
    summaryPointsAr: [
      'إتقان مفردات التواصل الحديث والنزهة في الطبيعة.',
      'استخدام قواعد must / have to / don’t have to و may / might وأدوات الربط.'
    ]
  }
];
