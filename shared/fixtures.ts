/**
 * البيانات الثابتة للمشروع
 * محطات الهجرة، الألغاز، المعالم التاريخية
 */

export interface Stage {
  id: string;
  nameAr: string;
  nameEn: string;
  order: number;
  distanceFromPrevious: number; // كم
  descriptionAr: string;
  descriptionEn: string;
  spiritualReflectionAr: string;
  spiritualReflectionEn: string;
  imageUrl: string; // URL الصورة من S3
  latitude: number;
  longitude: number;
  dayNumber: number;
  historicalContext: string; // معلومات تاريخية إضافية
}

export interface Puzzle {
  stageId: string;
  questionAr: string;
  questionEn: string;
  answerAr: string;
  answerEn: string;
  hintAr: string;
  hintEn: string;
}

export interface Landmark {
  id: string;
  nameAr: string;
  nameEn: string;
  descriptionAr: string;
  descriptionEn: string;
  stageId: string; // المحطة التي ينتمي إليها
  latitude: number;
  longitude: number;
  historicalSignificance: string;
}

export interface Experience {
  id: string;
  nameAr: string;
  nameEn: string;
  descriptionAr: string;
  descriptionEn: string;
  icon: string;
}

// ===== المحطات الثمانية =====
export const stages: Stage[] = [
  {
    id: "ghar-thur",
    nameAr: "غار ثور",
    nameEn: "Cave of Thawr",
    order: 1,
    distanceFromPrevious: 0,
    descriptionAr:
      "غار ثور هو الغار الذي اختبأ فيه النبي ﷺ وأبو بكر الصديق من قريش عند الهجرة. يقع الغار جنوب مكة المكرمة على بعد حوالي 4 كم. كانت هذه الملجأ الآمن الذي أمضيا فيه ثلاث ليالٍ قبل بدء الرحلة.",
    descriptionEn:
      "Cave of Thawr is the cave where Prophet Muhammad ﷺ and Abu Bakr As-Siddiq hid from Quraysh during the Hijra. Located south of Mecca, about 4 km away, this safe refuge sheltered them for three nights before beginning the journey.",
    spiritualReflectionAr:
      "في الظلام والضيق، يجد المؤمن الأمان في الله. العنكبوت الضعيف، الحمامة البيضاء، كل شيء صغير أصبح درعاً من دروع الحماية الإلهية. الخوف يتحول إلى سلام عندما نتوكل على الله.",
    spiritualReflectionEn:
      "In darkness and confinement, the believer finds safety in God. The weak spider, the white dove, every small thing became a shield of divine protection. Fear transforms into peace when we trust in God.",
    imageUrl: "/images/stages/ghar-thur.jpg",
    latitude: 21.8833,
    longitude: 39.8333,
    dayNumber: 1,
    historicalContext:
      "تم ذكر هذا الغار في القرآن الكريم في سورة التوبة: (إلا تنصروه فقد نصره الله إذ أخرجه الذين كفروا ثاني اثنين إذ هما في الغار)",
  },
  {
    id: "asfan",
    nameAr: "عسفان",
    nameEn: "Asfan",
    order: 2,
    distanceFromPrevious: 50,
    descriptionAr:
      "وادي عسفان هي محطة على طريق الهجرة تقع بين مكة والمدينة. اختار النبي ﷺ هذا الطريق غير المعتاد لتجنب طرق قريش المعروفة. كانت هذه المحطة مكاناً للراحة والتزود بالماء.",
    descriptionEn:
      "Wadi Asfan is a stop on the Hijra route between Mecca and Medina. The Prophet ﷺ chose this unconventional path to avoid Quraysh's known routes. This station served as a place of rest and water supply.",
    spiritualReflectionAr:
      "الحكمة في الاختيار، التخطيط الدقيق، عدم الاستعجال. الله يوفق الحكماء الذين يفكرون قبل أن يتحركوا. كل خطوة محسوبة، كل قرار مدروس.",
    spiritualReflectionEn:
      "Wisdom in choice, careful planning, no haste. God guides the wise who think before they act. Every step calculated, every decision deliberate.",
    imageUrl: "/images/stages/asfan.jpg",
    latitude: 21.5667,
    longitude: 39.8,
    dayNumber: 1,
    historicalContext:
      "كان وادي عسفان نقطة تجمع مهمة على طريق التجارة القديمة، مما جعله موقعاً استراتيجياً معروفاً",
  },
  {
    id: "umm-maabad",
    nameAr: "خيمة أم معبد",
    nameEn: "Tent of Umm Maabad",
    order: 3,
    distanceFromPrevious: 80,
    descriptionAr:
      "أم معبد هي امرأة عربية من بني غفار استضافت النبي ﷺ وأبا بكر في خيمتها. قدمت لهما الطعام والشراب وأعطتهما معلومات عن الطريق. قدمت أم معبد أول وصف دقيق للنبي ﷺ وصفاته الشريفة.",
    descriptionEn:
      "Umm Maabad was an Arab woman from Bani Ghifar who hosted the Prophet ﷺ and Abu Bakr in her tent. She provided them with food, drink, and information about the route. She gave the first accurate description of the Prophet ﷺ and his noble characteristics.",
    spiritualReflectionAr:
      "الكرم والضيافة، الرحمة بالغريب، الإحسان دون انتظار جزاء. أم معبد لم تعرف من يكون، لكنها استقبلت الضيف بقلب مفتوح. هذا هو الإسلام الحقيقي.",
    spiritualReflectionEn:
      "Generosity and hospitality, mercy for the stranger, kindness without expecting reward. Umm Maabad didn't know who he was, but she welcomed the guest with an open heart. This is true Islam.",
    imageUrl: "/images/stages/umm-maabad.jpg",
    latitude: 21.3,
    longitude: 39.75,
    dayNumber: 2,
    historicalContext:
      "وصفت أم معبد النبي ﷺ بقولها: 'رأيت رجلاً ظاهر الوضاءة، أقب البطن، خميص الأطراف، له شعر أسود، كث اللحية'",
  },
  {
    id: "saraqah",
    nameAr: "حادثة سراقة – منطقة الجحفة",
    nameEn: "Incident of Suraqah - Juhfah Area",
    order: 4,
    distanceFromPrevious: 120,
    descriptionAr:
      "سراقة بن مالك كان يطارد النبي ﷺ وأبا بكر ليقتلهما مقابل جائزة من قريش. لكن الله حمى نبيه، وانغرقت أرجل فرس سراقة في الرمال. أسلم سراقة وأصبح من أصحاب النبي ﷺ. وعده النبي ﷺ بسوارا كسرى.",
    descriptionEn:
      "Suraqah ibn Malik was pursuing the Prophet ﷺ and Abu Bakr to kill them for a reward from Quraysh. But God protected His Prophet, and Suraqah's horse's legs sank into the sand. Suraqah embraced Islam and became a companion of the Prophet ﷺ. The Prophet ﷺ promised him the bracelets of Kisra.",
    spiritualReflectionAr:
      "من يطارد الحق بنية القتل قد يجد نفسه أمام الحق وجهاً لوجه. الله يهدي من يشاء. سراقة كان عدواً، لكنه أصبح صديقاً. هذا هو قوة الإيمان.",
    spiritualReflectionEn:
      "Those who pursue truth with intent to kill may find themselves face to face with truth. God guides whom He wills. Suraqah was an enemy, but became a friend. This is the power of faith.",
    imageUrl: "/images/stages/saraqah.jpg",
    latitude: 21.0,
    longitude: 39.7,
    dayNumber: 3,
    historicalContext:
      "وعد النبي ﷺ سراقة بسوارا كسرى، وفعلاً عندما فتح عمر بن الخطاب خزائن كسرى، وجدوا سوارين ذهبيين فأرسلهما لسراقة",
  },
  {
    id: "wadi-laqaf",
    nameAr: "وادي لقف",
    nameEn: "Wadi Laqaf",
    order: 5,
    distanceFromPrevious: 95,
    descriptionAr:
      "وادي لقف هو وادٍ تمر به الرحلة، وهو منطقة صحراوية قاحلة. كانت هذه المحطة اختباراً للصبر والثقة بالله. المسافرون كانوا يشعرون بالتعب والجوع، لكن الإيمان كان يدفعهم للمضي قدماً.",
    descriptionEn:
      "Wadi Laqaf is a valley along the journey route, a barren desert area. This station was a test of patience and trust in God. Travelers felt fatigue and hunger, but faith drove them forward.",
    spiritualReflectionAr:
      "في أعمق نقاط الصحراء، حيث لا ماء ولا ظل، يجد المؤمن أن الإيمان هو الماء الحقيقي والظل الحقيقي. الصعوبات ليست عقبات بل درجات للصعود.",
    spiritualReflectionEn:
      "In the deepest desert, where there is no water or shade, the believer finds that faith is the true water and true shade. Difficulties are not obstacles but steps to climb.",
    imageUrl: "/images/stages/wadi-laqaf.jpg",
    latitude: 20.8,
    longitude: 39.65,
    dayNumber: 4,
    historicalContext:
      "كان هذا الوادي معروفاً بقسوة ظروفه المناخية، وكان اختباراً حقيقياً لعزيمة المهاجرين",
  },
  {
    id: "wadi-qaha",
    nameAr: "وادي القاحة",
    nameEn: "Wadi Al-Qaha",
    order: 6,
    distanceFromPrevious: 85,
    descriptionAr:
      "وادي القاحة هو وادٍ آخر على طريق الهجرة، يتميز بصعوبة التضاريس والحرارة الشديدة. كانت هذه المحطة تختبر صبر المهاجرين وثباتهم على الدين. كل خطوة كانت تقربهم من المدينة والنصر.",
    descriptionEn:
      "Wadi Al-Qaha is another valley on the Hijra route, characterized by difficult terrain and intense heat. This station tested the patience and steadfastness of the migrants. Every step brought them closer to Medina and victory.",
    spiritualReflectionAr:
      "الصبر والثبات ليسا ضعفاً بل قوة حقيقية. من يثبت في الشدة ينال الجنة. الصحراء القاحة تصبح جنة عندما يملأ الإيمان القلب.",
    spiritualReflectionEn:
      "Patience and steadfastness are not weakness but true strength. Those who remain steadfast in hardship attain Paradise. The barren desert becomes a garden when faith fills the heart.",
    imageUrl: "/images/stages/wadi-qaha.jpg",
    latitude: 20.6,
    longitude: 39.6,
    dayNumber: 5,
    historicalContext:
      "كانت هذه المنطقة من أصعب مراحل الرحلة من حيث الظروف الطبيعية والمناخية",
  },
  {
    id: "al-jathajatha",
    nameAr: "الجثجاثة",
    nameEn: "Al-Jathajatha",
    order: 7,
    distanceFromPrevious: 100,
    descriptionAr:
      "الجثجاثة هي محطة قريبة من المدينة، وهي آخر محطة قبل الوصول. في هذه المحطة، بدأ المهاجرون يشعرون بالقرب من النهاية والنصر. الأمل بدأ يملأ قلوبهم، والتعب بدأ ينسى.",
    descriptionEn:
      "Al-Jathajatha is a station near Medina, the last stop before arrival. At this station, the migrants began to feel the closeness of the end and victory. Hope began to fill their hearts, and fatigue began to fade.",
    spiritualReflectionAr:
      "عندما تقترب من الهدف، تنسى كل التعب والألم. الأمل هو أقوى شعور يحمل الإنسان نحو المستقبل. كل ليلة لها فجر، وكل صعوبة لها نهاية.",
    spiritualReflectionEn:
      "When you approach the goal, all fatigue and pain are forgotten. Hope is the strongest feeling that carries a person toward the future. Every night has a dawn, every difficulty has an end.",
    imageUrl: "/images/stages/jathajatha.jpg",
    latitude: 20.4,
    longitude: 39.55,
    dayNumber: 6,
    historicalContext:
      "كانت الجثجاثة آخر محطة قبل دخول المدينة، وهنا بدأ استقبال أهل المدينة للنبي ﷺ",
  },
  {
    id: "masjid-quba",
    nameAr: "مسجد قباء",
    nameEn: "Masjid Quba",
    order: 8,
    distanceFromPrevious: 30,
    descriptionAr:
      "مسجد قباء هو أول مسجد بني في الإسلام. وصل النبي ﷺ إلى قباء في صباح يوم الاثنين من شهر ربيع الأول. أول عمل قام به النبي ﷺ هو بناء المسجد. كان هذا رمزاً لتأسيس المجتمع الإسلامي على العبادة والتقوى.",
    descriptionEn:
      "Masjid Quba is the first mosque built in Islam. The Prophet ﷺ arrived in Quba on Monday morning in Rabi' al-Awwal. The first thing the Prophet ﷺ did was build the mosque. This was a symbol of establishing the Islamic community on worship and piety.",
    spiritualReflectionAr:
      "الرحلة انتهت، لكن البناء بدأ. النبي ﷺ لم يستريح بعد الوصول، بل بدأ ببناء المسجد. هذا يعلمنا أن الهجرة ليست هروباً بل بناء. الحياة الحقيقية تبدأ بعد الوصول.",
    spiritualReflectionEn:
      "The journey ended, but construction began. The Prophet ﷺ did not rest upon arrival, but began building the mosque. This teaches us that Hijra is not escape but construction. Real life begins after arrival.",
    imageUrl: "/images/stages/masjid-quba.jpg",
    latitude: 20.2,
    longitude: 39.5,
    dayNumber: 8,
    historicalContext:
      "مسجد قباء يقع على بعد 3 كم من المدينة المنورة، وهو أول مسجد بني في الإسلام. قال النبي ﷺ: 'من تطهر في بيته ثم أتى مسجد قباء فصلى فيه كان له كأجر عمرة'",
  },
];

// ===== الألغاز =====
export const puzzles: Puzzle[] = [
  {
    stageId: "ghar-thur",
    questionAr: "ما الشيء الضعيف الذي كان سببًا في الحماية؟",
    questionEn: "What weak thing was a reason for protection?",
    answerAr: "العنكبوت",
    answerEn: "Spider",
    hintAr: "حيوان صغير جداً، ينسج خيوطاً",
    hintEn: "A very small animal that weaves threads",
  },
  {
    stageId: "asfan",
    questionAr: "لماذا اختير طريق غير معتاد؟",
    questionEn: "Why was an unconventional path chosen?",
    answerAr: "التمويه والتخطيط",
    answerEn: "Camouflage and planning",
    hintAr: "تجنب الطرق المعروفة",
    hintEn: "Avoid known routes",
  },
  {
    stageId: "umm-maabad",
    questionAr: "من قدّم أول وصف دقيق للنبي ﷺ في الهجرة؟",
    questionEn: "Who gave the first accurate description of the Prophet ﷺ during Hijra?",
    answerAr: "أم معبد",
    answerEn: "Umm Maabad",
    hintAr: "امرأة استضافت الرسول ﷺ",
    hintEn: "A woman who hosted the Prophet ﷺ",
  },
  {
    stageId: "saraqah",
    questionAr: "ما الوعد الذي قُدم لسراقة؟",
    questionEn: "What promise was given to Suraqah?",
    answerAr: "سوارا كسرى",
    answerEn: "Bracelets of Kisra",
    hintAr: "جوهرة ملكية من الفرس",
    hintEn: "A royal jewel from Persia",
  },
  {
    stageId: "wadi-laqaf",
    questionAr: "ما الذي يمنح المسافر القدرة على الاستمرار؟",
    questionEn: "What gives the traveler the ability to continue?",
    answerAr: "الإيمان",
    answerEn: "Faith",
    hintAr: "قوة روحية داخلية",
    hintEn: "Inner spiritual strength",
  },
  {
    stageId: "wadi-qaha",
    questionAr: "كيف تتحول الصحراء إلى طريق نصر؟",
    questionEn: "How does the desert transform into a path of victory?",
    answerAr: "بالصبر والثبات",
    answerEn: "Through patience and steadfastness",
    hintAr: "خصال إسلامية عظيمة",
    hintEn: "Great Islamic virtues",
  },
  {
    stageId: "al-jathajatha",
    questionAr: "ما الشعور الذي يسبق الوصول؟",
    questionEn: "What feeling precedes arrival?",
    answerAr: "الأمل",
    answerEn: "Hope",
    hintAr: "شعور إيجابي عند اقتراب النهاية",
    hintEn: "A positive feeling when the end is near",
  },
  {
    stageId: "masjid-quba",
    questionAr: "لماذا كان بناء المسجد أول عمل؟",
    questionEn: "Why was building the mosque the first action?",
    answerAr: "تأسيس المجتمع على العبادة",
    answerEn: "Establishing the community on worship",
    hintAr: "أساس الحياة الإسلامية",
    hintEn: "Foundation of Islamic life",
  },
];

// ===== التجارب =====
export const experiences: Experience[] = [
  {
    id: "walking",
    nameAr: "تجربة المشي",
    nameEn: "Walking Experience",
    descriptionAr: "اتبع خطوات النبي ﷺ سيراً على الأقدام",
    descriptionEn: "Follow the Prophet's ﷺ footsteps on foot",
    icon: "🚶",
  },
  {
    id: "camel",
    nameAr: "تجربة الإبل",
    nameEn: "Camel Experience",
    descriptionAr: "ركب الإبل كما كان يفعل المهاجرون",
    descriptionEn: "Ride camels as the migrants did",
    icon: "🐪",
  },
  {
    id: "vehicle",
    nameAr: "تجربة السيارات",
    nameEn: "Vehicle Experience",
    descriptionAr: "استكشف الطريق بالسيارة الحديثة",
    descriptionEn: "Explore the route by modern vehicle",
    icon: "🚗",
  },
  {
    id: "group",
    nameAr: "تجربة جماعية",
    nameEn: "Group Experience",
    descriptionAr: "شارك مع مجموعة من الحجاج والزوار",
    descriptionEn: "Join a group of pilgrims and visitors",
    icon: "👥",
  },
];

// ===== معلومات الرحلة الإجمالية =====
export const journeyInfo = {
  totalDays: 8,
  totalDistance: 470, // كم
  overnightStops: 7,
  landmarks: 41,
  stages: 8,
};
