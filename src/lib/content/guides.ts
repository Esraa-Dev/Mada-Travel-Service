import type { Guide } from './types';

/**
 * Editorial travel guides — general, factual travel information only. Anything that describes what MADA
 * does (transfers, drivers, programs) comes from the client brief and the package documents. Weather and
 * food notes are general guidance and say so; nothing here promises conditions on a given date.
 */
export const guides: Guide[] = [
  {
    slug: 'choosing-your-malaysia-route',
    destination: 'malaysia',
    readingMinutes: 4,
    updated: '2026-11-18',
    title: { ar: 'كيف تختار مسارك في ماليزيا؟', en: 'How to choose your Malaysia route', fr: 'Comment choisir votre itinéraire en Malaisie' },
    excerpt: {
      ar: 'مدينة، مرتفعات، أم جزيرة؟ دليل مختصر لتوزيع أيامك بين مناطق ماليزيا الأشهر.',
      en: 'City, highlands or island? A short guide to dividing your days between Malaysia’s best-known regions.',
      fr: 'Ville, montagnes ou île ? Un petit guide pour répartir vos jours entre les régions les plus connues de Malaisie.',
    },
    sections: [
      {
        heading: { ar: 'كوالالمبور: نقطة البداية', en: 'Kuala Lumpur: the starting point', fr: 'Kuala Lumpur : le point de départ' },
        body: {
          ar: 'معظم الرحلات تبدأ من مطار كوالالمبور الدولي. خصص للعاصمة ثلاث إلى خمس ليالٍ: يوماً للمعالم (البرجان التوأم وبرج كوالالمبور)، ويوماً لمرتفعات جنتنج، ويوماً لمدن الألعاب في سيلانجور، ووقتاً حراً للتسوق.',
          en: 'Most trips start at Kuala Lumpur International Airport. Give the capital three to five nights: a day for the icons (the Twin Towers and KL Tower), a day for Genting Highlands, a day for Selangor’s theme parks and free time for shopping.',
          fr: 'La plupart des voyages commencent à l’aéroport international de Kuala Lumpur. Comptez trois à cinq nuits dans la capitale : une journée pour les incontournables (les tours jumelles et la KL Tower), une pour les Genting Highlands, une pour les parcs d’attractions du Selangor, et du temps libre pour le shopping.',
        },
      },
      {
        heading: { ar: 'لنكاوي أم بينانج؟', en: 'Langkawi or Penang?', fr: 'Langkawi ou Penang ?' },
        body: {
          ar: 'لنكاوي للطبيعة والشواطئ والهدوء: التلفريك، والمانغروف، والجزر. وبينانج للتاريخ والطعام: جورج تاون المدرجة في اليونسكو وهضبة بينانج. وكلتاهما على بعد رحلة طيران داخلية قصيرة من كوالالمبور، ويمكن الجمع بينهما.',
          en: 'Langkawi is for nature, beaches and calm: the cable car, mangroves and islands. Penang is for history and food: UNESCO-listed George Town and Penang Hill. Both are a short domestic flight from Kuala Lumpur, and you can combine them.',
          fr: 'Langkawi, c’est la nature, les plages et le calme : le téléphérique, la mangrove et les îles. Penang, c’est l’histoire et la cuisine : George Town, inscrite à l’UNESCO, et Penang Hill. Les deux sont à un court vol intérieur de Kuala Lumpur, et on peut les combiner.',
        },
      },
      {
        heading: { ar: 'المرتفعات الباردة', en: 'The cool highlands', fr: 'Les hauts plateaux, au frais' },
        body: {
          ar: 'جنتنج هايلاند قريبة من العاصمة وتُزار في يوم واحد، أما كاميرون هايلاند فأبعد وتستحق ليلتين بين مزارع الشاي والفراولة. الطريق إليها جبلي، لذا يُفضّل الانتقال بسيارة خاصة.',
          en: 'Genting Highlands is close to the capital and works as a day trip. The Cameron Highlands are further and deserve two nights among tea and strawberry farms. The road is mountainous, so a private car is the comfortable choice.',
          fr: 'Les Genting Highlands sont proches de la capitale et se visitent en une journée. Les Cameron Highlands sont plus loin et méritent deux nuits parmi les plantations de thé et de fraises. La route est montagneuse : la voiture privée est le choix le plus confortable.',
        },
      },
      {
        heading: { ar: 'متى تسافر؟', en: 'When to go', fr: 'Quand partir ?' },
        body: {
          ar: 'ماليزيا دافئة طوال العام. الساحل الغربي (كوالالمبور ولنكاوي وبينانج) مناسب في معظم الأشهر، بينما يتأثر الساحل الشرقي بالرياح الموسمية من نوفمبر إلى فبراير تقريباً.',
          en: 'Malaysia is warm all year. The west coast (Kuala Lumpur, Langkawi, Penang) works most months, while the east coast sees monsoon season roughly November to February.',
          fr: 'La Malaisie est chaude toute l’année. La côte ouest (Kuala Lumpur, Langkawi, Penang) se visite presque tous les mois, tandis que la côte est connaît la mousson d’environ novembre à février.',
        },
      },
    ],
  },
  {
    slug: 'phuket-sea-trips-and-seasons',
    destination: 'thailand',
    readingMinutes: 3,
    updated: '2026-11-18',
    title: { ar: 'بوكيت: المواسم والرحلات البحرية', en: 'Phuket: seasons and sea trips', fr: 'Phuket : saisons et sorties en mer' },
    excerpt: {
      ar: 'ما تحتاج معرفته عن مواسم بحر أندامان ورحلات جزر في في وجيمس بوند.',
      en: 'What to know about Andaman Sea seasons and trips to Phi Phi and James Bond Island.',
      fr: 'Ce qu’il faut savoir sur les saisons de la mer d’Andaman et les sorties vers Phi Phi et James Bond Island.',
    },
    sections: [
      {
        heading: { ar: 'أفضل وقت للزيارة', en: 'Best time to visit', fr: 'La meilleure période' },
        body: {
          ar: 'يكون البحر أهدأ عادة من نوفمبر إلى أبريل، وهو الموسم المفضل للرحلات البحرية. ومن مايو إلى أكتوبر تهب الرياح الموسمية الجنوبية الغربية، وقد تتأثر بعض الرحلات البحرية بالطقس.',
          en: 'The sea is usually calmer from November to April, the preferred season for boat trips. From May to October the south-west monsoon arrives and some sea trips can be affected by weather.',
          fr: 'La mer est en général plus calme de novembre à avril, la saison idéale pour les sorties en bateau. De mai à octobre arrive la mousson du sud-ouest, et certaines sorties en mer peuvent dépendre de la météo.',
        },
      },
      {
        heading: { ar: 'جزر في في', en: 'Phi Phi Islands', fr: 'Les îles Phi Phi' },
        body: {
          ar: 'رحلة يوم كامل بالقارب إلى مياه فيروزية وخليج مايا الشهير. في برامجنا تكون هذه الرحلة اختيارية في يوم حر، وتعتمد على شراء التذاكر، والانتقال إلى الميناء بحافلة مشتركة.',
          en: 'A full-day boat trip to turquoise water and the famous Maya Bay. In our programs it is an optional free-day trip that depends on ticket purchase, with a shared bus to the pier.',
          fr: 'Une journée en bateau vers des eaux turquoise et la célèbre Maya Bay. Dans nos circuits, c’est une sortie en option lors d’une journée libre, selon l’achat des billets, avec un bus partagé jusqu’au port.',
        },
      },
      {
        heading: { ar: 'جزيرة جيمس بوند وخليج فانج نجا', en: 'James Bond Island & Phang Nga Bay', fr: 'James Bond Island et la baie de Phang Nga' },
        body: {
          ar: 'تكوينات كلسية ترتفع من البحر في خليج فانج نجا شمال شرق بوكيت. وهي أيضاً رحلة اختيارية في برامجنا.',
          en: 'Limestone towers rise from the sea in Phang Nga Bay, north-east of Phuket. This is also an optional trip in our programs.',
          fr: 'Des pitons calcaires surgissent de la mer dans la baie de Phang Nga, au nord-est de Phuket. C’est aussi une sortie en option dans nos circuits.',
        },
      },
    ],
  },
  {
    slug: 'getting-around-on-your-trip',
    destination: null,
    readingMinutes: 3,
    updated: '2026-11-20',
    title: { ar: 'التنقل في رحلتك: من المطار إلى آخر يوم', en: 'Getting around: from the airport to your last day', fr: 'Se déplacer : de l’aéroport au dernier jour' },
    excerpt: {
      ar: 'كيف يتم الاستقبال، وكيف تختار السيارة المناسبة لعددكم، ومتى تحتاج إلى طيران داخلي.',
      en: 'How the airport welcome works, how to pick the right vehicle for your group, and when you need a domestic flight.',
      fr: 'Comment se passe l’accueil à l’aéroport, comment choisir le bon véhicule pour votre groupe, et quand prévoir un vol intérieur.',
    },
    sections: [
      {
        heading: { ar: 'الاستقبال في المطار', en: 'The airport welcome', fr: 'L’accueil à l’aéroport' },
        body: {
          ar: 'في برامجنا يستقبلك مندوب في صالة الوصول بلافتة تحمل اسمك، ثم تنتقل بسيارة خاصة إلى مكان إقامتك، ويساعدك المندوب في إجراءات تسجيل الدخول. وفي يوم المغادرة نوصلك إلى المطار.',
          en: 'In our programs, a representative meets you at arrivals with a sign bearing your name. A private car takes you to your accommodation, and the representative helps with check-in. On departure day we drive you back to the airport.',
          fr: 'Dans nos circuits, un représentant vous attend à l’arrivée avec une pancarte à votre nom. Une voiture privée vous conduit à votre hébergement et le représentant vous aide pour l’enregistrement. Le jour du départ, nous vous reconduisons à l’aéroport.',
        },
      },
      {
        heading: { ar: 'اختر السيارة حسب عددكم', en: 'Choose the vehicle for your group', fr: 'Choisir le véhicule selon le groupe' },
        body: {
          ar: 'السيارات العادية تتسع حتى 7 ركاب، وسيارات VIP حتى 10، والفانات حتى 14، والحافلات حتى 44 راكباً. فكّر في الحقائب أيضاً: العائلة الكبيرة مع أمتعة كثيرة ترتاح أكثر في فان.',
          en: 'Regular cars take up to 7 passengers, VIP vehicles up to 10, vans up to 14 and buses up to 44. Think about luggage too: a large family with lots of bags is more comfortable in a van.',
          fr: 'Les voitures standard accueillent jusqu’à 7 passagers, les véhicules VIP jusqu’à 10, les vans jusqu’à 14 et les bus jusqu’à 44. Pensez aussi aux bagages : une grande famille bien chargée sera plus à l’aise en van.',
        },
      },
      {
        heading: { ar: 'أيام الجولات والأيام الحرة', en: 'Tour days and free days', fr: 'Jours d’excursion et jours libres' },
        body: {
          ar: 'في أيام الجولات تكون السيارة مع السائق مخصصة لكم وحدكم. وتتضمن بعض برامجنا أياماً حرة بدون سيارة للتسوق والراحة، وهي موضحة في تفاصيل كل برنامج.',
          en: 'On tour days the car and driver are for your group only. Some of our programs include free days without a car, for shopping or rest; each program page shows which days these are.',
          fr: 'Les jours d’excursion, la voiture et le chauffeur sont réservés à votre groupe. Certains circuits prévoient des journées libres sans voiture, pour le shopping ou le repos ; chaque page de circuit les indique.',
        },
      },
      {
        heading: { ar: 'الطيران الداخلي', en: 'Domestic flights', fr: 'Les vols intérieurs' },
        body: {
          ar: 'بعض المسافات أقصر بالطائرة: من كوالالمبور إلى لنكاوي أو بينانج، ومن بوكيت إلى بانكوك. عندما يكون الطيران الداخلي جزءاً من البرنامج نذكره بوضوح في التفاصيل.',
          en: 'Some distances are best covered by air: Kuala Lumpur to Langkawi or Penang, or Phuket to Bangkok. When a domestic flight is part of a program, we state it clearly in the details.',
          fr: 'Certains trajets se font mieux en avion : de Kuala Lumpur à Langkawi ou Penang, ou de Phuket à Bangkok. Quand un vol intérieur fait partie du circuit, nous l’indiquons clairement.',
        },
      },
      {
        heading: { ar: 'سائقون يتحدثون العربية', en: 'Arabic-speaking drivers', fr: 'Chauffeurs arabophones' },
        body: {
          ar: 'نوفر سائقين يتحدثون العربية في ماليزيا وبالي. وفي كل الوجهات يبقى دعمنا بالعربية متاحاً لك على مدار 24 ساعة.',
          en: 'We provide Arabic-speaking drivers in Malaysia and Bali. In every destination, our Arabic-speaking support is available to you 24/7.',
          fr: 'Nous proposons des chauffeurs arabophones en Malaisie et à Bali. Dans toutes les destinations, notre assistance en arabe reste joignable 24h/24.',
        },
      },
    ],
  },
  {
    slug: 'halal-food-in-southeast-asia',
    destination: null,
    readingMinutes: 4,
    updated: '2026-11-20',
    title: { ar: 'الطعام الحلال في جنوب شرق آسيا', en: 'Halal food in Southeast Asia', fr: 'Manger halal en Asie du Sud-Est' },
    excerpt: {
      ar: 'أين يسهل إيجاد الطعام الحلال، وأين تحتاج إلى تخطيط أكثر، وكيف نساعدك أثناء الرحلة.',
      en: 'Where halal food is easy to find, where it takes a little more planning, and how we help during your trip.',
      fr: 'Où il est facile de manger halal, où il faut un peu plus d’organisation, et comment nous vous aidons sur place.',
    },
    sections: [
      {
        heading: { ar: 'ماليزيا وإندونيسيا', en: 'Malaysia and Indonesia', fr: 'Malaisie et Indonésie' },
        body: {
          ar: 'أغلبية السكان مسلمون في البلدين، والطعام الحلال متوفر على نطاق واسع في المطاعم ومراكز التسوق. في ماليزيا ابحث عن شعار الحلال الرسمي على المطاعم والمنتجات. أما بالي فأغلب سكانها من الهندوس، والمطاعم الحلال موجودة لكن يُستحسن التأكد منها مسبقاً.',
          en: 'Both countries are Muslim-majority, and halal food is widely available in restaurants and malls. In Malaysia, look for the official halal logo on restaurants and products. Bali is mostly Hindu: halal restaurants exist, but it is worth checking ahead.',
          fr: 'Les deux pays sont à majorité musulmane et la nourriture halal y est très répandue, dans les restaurants comme dans les centres commerciaux. En Malaisie, repérez le logo halal officiel sur les restaurants et les produits. Bali est majoritairement hindoue : on y trouve des restaurants halal, mais mieux vaut vérifier à l’avance.',
        },
      },
      {
        heading: { ar: 'سنغافورة', en: 'Singapore', fr: 'Singapour' },
        body: {
          ar: 'في سنغافورة جهة رسمية تمنح شهادات الحلال، وستجد مطاعم ومحلات معتمدة كثيرة، خاصة في مناطق مثل كامبونج جلام.',
          en: 'Singapore has an official halal certification body, and you will find many certified restaurants and food stalls, especially in areas such as Kampong Glam.',
          fr: 'Singapour dispose d’un organisme officiel de certification halal, et vous trouverez de nombreux restaurants et stands certifiés, notamment dans des quartiers comme Kampong Glam.',
        },
      },
      {
        heading: { ar: 'تايلاند وفيتنام', en: 'Thailand and Vietnam', fr: 'Thaïlande et Vietnam' },
        body: {
          ar: 'في تايلاند توجد مطاعم حلال في المناطق السياحية مثل بانكوك وبوكيت، لكنها ليست في كل مكان. وفي فيتنام تتركز الخيارات الحلال في المدن الكبرى، لذا يفيد التخطيط المسبق للوجبات.',
          en: 'In Thailand there are halal restaurants in tourist areas such as Bangkok and Phuket, but not everywhere. In Vietnam, halal options are mainly in the big cities, so planning meals ahead helps.',
          fr: 'En Thaïlande, on trouve des restaurants halal dans les zones touristiques comme Bangkok et Phuket, mais pas partout. Au Vietnam, l’offre halal se concentre dans les grandes villes : mieux vaut prévoir ses repas.',
        },
      },
      {
        heading: { ar: 'كيف نساعدك', en: 'How we help', fr: 'Comment nous vous aidons' },
        body: {
          ar: 'وجبات الغداء والعشاء غير مشمولة عادة في برامجنا، لكننا نوصلكم إلى المطاعم العربية والحلال، ونرشدكم إلى أقرب الخيارات من مكان إقامتكم. اسألنا عبر واتساب في أي وقت.',
          en: 'Lunch and dinner are usually not included in our programs, but we drive you to Arab and halal restaurants and point you to the nearest options around your stay. Ask us on WhatsApp at any time.',
          fr: 'Le déjeuner et le dîner ne sont généralement pas inclus dans nos circuits, mais nous vous conduisons vers des restaurants arabes et halal et vous indiquons les adresses proches de votre hébergement. Demandez-nous sur WhatsApp à tout moment.',
        },
      },
      {
        heading: { ar: 'ملاحظة', en: 'Please note', fr: 'À noter' },
        body: {
          ar: 'هذه معلومات عامة. شهادات الحلال قد تتغير، لذا تأكد دائماً من شعار الحلال في المطعم نفسه.',
          en: 'This is general information. Halal certificates can change, so always check for the halal logo at the restaurant itself.',
          fr: 'Ces informations sont générales. Les certifications peuvent changer : vérifiez toujours le logo halal dans le restaurant lui-même.',
        },
      },
    ],
  },
  {
    slug: 'best-time-to-visit',
    destination: null,
    readingMinutes: 4,
    updated: '2026-11-20',
    title: { ar: 'أفضل وقت لزيارة كل وجهة', en: 'The best time to visit each destination', fr: 'La meilleure période pour chaque destination' },
    excerpt: {
      ar: 'نظرة سريعة على المواسم في ماليزيا وتايلاند وبالي وإندونيسيا وفيتنام وسنغافورة.',
      en: 'A quick look at the seasons in Malaysia, Thailand, Bali, Indonesia, Vietnam and Singapore.',
      fr: 'Un aperçu des saisons en Malaisie, en Thaïlande, à Bali, en Indonésie, au Vietnam et à Singapour.',
    },
    sections: [
      {
        heading: { ar: 'ماليزيا', en: 'Malaysia', fr: 'Malaisie' },
        body: {
          ar: 'دافئة طوال العام. الساحل الغربي، ومنه كوالالمبور ولنكاوي وبينانج، مناسب في معظم الأشهر، والساحل الشرقي يتأثر بالرياح الموسمية من نوفمبر إلى فبراير تقريباً. المرتفعات مثل كاميرون أبرد من المدن.',
          en: 'Warm all year. The west coast, including Kuala Lumpur, Langkawi and Penang, works most months; the east coast sees monsoon season roughly November to February. Highlands such as Cameron are cooler than the cities.',
          fr: 'Chaude toute l’année. La côte ouest, avec Kuala Lumpur, Langkawi et Penang, se visite presque tous les mois ; la côte est connaît la mousson d’environ novembre à février. Les hauts plateaux comme Cameron sont plus frais que les villes.',
        },
      },
      {
        heading: { ar: 'تايلاند', en: 'Thailand', fr: 'Thaïlande' },
        body: {
          ar: 'على ساحل بوكيت يكون البحر أهدأ عادة من نوفمبر إلى أبريل. أما بانكوك فتكون أكثر حرارة تقريباً من مارس إلى مايو.',
          en: 'On the Phuket coast the sea is usually calmer from November to April. Bangkok is at its hottest roughly from March to May.',
          fr: 'Sur la côte de Phuket, la mer est en général plus calme de novembre à avril. Bangkok est la plus chaude environ de mars à mai.',
        },
      },
      {
        heading: { ar: 'بالي وإندونيسيا', en: 'Bali and Indonesia', fr: 'Bali et l’Indonésie' },
        body: {
          ar: 'الموسم الجاف في بالي وجاوة يمتد تقريباً من أبريل إلى أكتوبر، وهو الأنسب لزيارة الحقول والشلالات والبراكين مثل برومو. ومن نوفمبر إلى مارس تكثر الأمطار.',
          en: 'The dry season in Bali and Java runs roughly from April to October, the best time for rice terraces, waterfalls and volcanoes such as Bromo. November to March is the rainy season.',
          fr: 'La saison sèche à Bali et à Java s’étend environ d’avril à octobre, la meilleure période pour les rizières, les cascades et les volcans comme le Bromo. De novembre à mars, c’est la saison des pluies.',
        },
      },
      {
        heading: { ar: 'فيتنام', en: 'Vietnam', fr: 'Vietnam' },
        body: {
          ar: 'يختلف الطقس من الشمال إلى الجنوب. الشمال، ومنه خليج ها لونج، أجمل في الربيع والخريف ويكون بارداً في الشتاء. والوسط ممطر عادة من سبتمبر إلى ديسمبر. والجنوب أكثر جفافاً تقريباً من ديسمبر إلى أبريل.',
          en: 'The weather changes from north to south. The north, including Ha Long Bay, is loveliest in spring and autumn and cool in winter. The centre is usually rainy from September to December. The south is driest roughly from December to April.',
          fr: 'Le climat varie du nord au sud. Le nord, dont la baie d’Ha Long, est plus agréable au printemps et en automne, et frais en hiver. Le centre est souvent pluvieux de septembre à décembre. Le sud est plus sec environ de décembre à avril.',
        },
      },
      {
        heading: { ar: 'سنغافورة', en: 'Singapore', fr: 'Singapour' },
        body: {
          ar: 'مناسبة طوال العام، مع أمطار أكثر عادة من نوفمبر إلى يناير. ومعظم أماكنها مغطاة ومكيفة، فالأمطار لا توقف الرحلة.',
          en: 'Good all year, with more rain usually from November to January. Much of the city is covered and air-conditioned, so rain rarely stops a trip.',
          fr: 'Agréable toute l’année, avec en général plus de pluie de novembre à janvier. Une grande partie de la ville est couverte et climatisée : la pluie arrête rarement un voyage.',
        },
      },
      {
        heading: { ar: 'ملاحظة', en: 'Please note', fr: 'À noter' },
        body: {
          ar: 'هذه إرشادات عامة، والطقس يختلف من سنة إلى أخرى. أخبرنا بموعد سفرك ونقترح عليك البرنامج الأنسب للموسم.',
          en: 'This is general guidance, and the weather varies from year to year. Tell us your travel dates and we will suggest the best program for the season.',
          fr: 'Ce sont des repères généraux, et la météo varie d’une année à l’autre. Indiquez-nous vos dates : nous vous proposerons le programme le mieux adapté à la saison.',
        },
      },
    ],
  },
];

export const guideBySlug = (slug: string) => guides.find((g) => g.slug === slug);

/** Cover photograph id for a guide: its destination's hero, or a chosen photo for general guides. */
const GENERAL_COVER: Record<string, string> = {
  'getting-around-on-your-trip': 'my-kl-skyline',
  'halal-food-in-southeast-asia': 'my-penang',
  'best-time-to-visit': 'bali-terraces',
};
export function guideCoverId(g: Guide, destinationHero: (slug: NonNullable<Guide['destination']>) => string): string {
  return g.destination ? destinationHero(g.destination) : GENERAL_COVER[g.slug] ?? 'my-kl-skyline';
}
