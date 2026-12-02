import type { Language, TravelPackage, PricingInboxItem } from './types';



const t = (ar: string, en: string, fr: string): Language => ({ ar, en, fr });

const commonExcludes: Language[] = [
  t('المصاريف الشخصية', 'Personal expenses', 'Dépenses personnelles'),
  t('وجبات الغداء والعشاء (نوصلكم إلى المطاعم العربية والحلال)', 'Lunch and dinner (we drive you to Arab and halal restaurants)', 'Déjeuner et dîner (nous vous conduisons aux restaurants arabes et halal)'),
];

const thailandExtraExcludes: Language[] = [
  t('تأمين الفندق (يُسترد بعد انتهاء الإقامة وتسليم الغرف)', 'Hotel security deposit (refunded at check-out)', 'Caution hôtelière (remboursée au départ)'),
  t('الإلغاء أو الاسترجاع حسب سياسة الفندق', 'Cancellation and refunds follow the hotel’s policy', 'Annulation et remboursement selon la politique de l’hôtel'),
  t('تذاكر دخول الأماكن السياحية', 'Attraction entrance tickets', 'Billets d’entrée aux attractions'),
  t('تذاكر الجولات البحرية (جزر في في وجزيرة جيمس بوند)', 'Sea-tour tickets (Phi Phi and James Bond Island)', 'Billets pour les excursions en mer (Phi Phi et James Bond Island)'),
];

const baliExtraExcludes: Language[] = [
  t('تأمين الفندق (يُسترد بعد انتهاء الإقامة وتسليم الغرف)', 'Hotel security deposit (refunded at check-out)', 'Caution hôtelière (remboursée au départ)'),
  t('الإلغاء أو الاسترجاع حسب سياسة الفندق', 'Cancellation and refunds follow the hotel’s policy', 'Annulation et remboursement selon la politique de l’hôtel'),
  t('ضريبة المدينة تُدفع مباشرة للفندق', 'City tax, paid directly to the hotel', 'Taxe de séjour, payée directement à l’hôtel'),
  t('تذاكر دخول الأماكن السياحية', 'Attraction entrance tickets', 'Billets d’entrée aux attractions'),
];

const arrivalDay = (city: Language): TravelPackage['itinerary'][number] => ({
  day: 1,
  kind: 'arrival',
  title: t(`الوصول إلى ${city.ar}`, `Arrival in ${city.en}`, `Arrivée à ${city.fr}`),
  body: t(
    'يستقبلكم مندوبنا في المطار بلافتة تحمل اسمكم، ثم تنتقلون بسيارة خاصة إلى مكان الإقامة، ويساعدكم المندوب في إجراءات تسجيل الدخول.',
    'Our representative meets you at the airport with a name sign. A private car takes you to your accommodation, and the representative helps with check-in.',
    'Notre représentant vous accueille à l’aéroport avec une pancarte à votre nom. Une voiture privée vous emmène à votre hébergement, et le représentant vous aide pour l’enregistrement.',
  ),
});

const departureDay = (day: number): TravelPackage['itinerary'][number] => ({
  day,
  kind: 'departure',
  title: t('العودة بالسلامة', 'Departure', 'Départ'),
  body: t(
    'تسجيل الخروج من مكان الإقامة والتوصيل إلى المطار الدولي برفقة فريق التوصيل.',
    'Check-out and a transfer to the international airport with our team.',
    'Départ de l’hébergement et transfert vers l’aéroport international avec notre équipe.',
  ),
});

const unverifiedPrice: TravelPackage['price'] = {
  amount: null,
  currency: 'MYR',
  basis: t('للشخصين', 'for two travellers', 'pour deux voyageurs'),
  verified: false,
};

export const packages: TravelPackage[] = [
  /* ───────────────────────── Bali · 10 days ───────────────────────── */
  {
    slug: 'bali-special-offer-10-days',
    code: 'MD-ID-10',
    status: 'published',
    destination: 'bali',
    title: t('عرض بالي الخاص — 10 أيام', 'Bali Special Offer — 10 days', 'Offre spéciale Bali — 10 jours'),
    summary: t(
      'عشرة أيام لشخصين في بالي بين الإقامة الفندقية وفيلا بمسبح خاص، مع سيارة خاصة في أيام الجولات وشريحتي إنترنت وفريق دعم عربي.',
      'Ten days in Bali for two across hotels and a private-pool villa, with a private car on tour days, two SIM cards and Arabic-speaking support.',
      'Dix jours à Bali pour deux, entre hôtels et villa avec piscine privée, avec voiture privée les jours d’excursion, deux cartes SIM et un accompagnement arabophone.',
    ),
    days: 10,
    nights: 9,
    travellers: 2,
    styles: ['honeymoon', 'private-pool', 'nature', 'islands'],
    route: [{ city: t('بالي', 'Bali', 'Bali'), nights: 9 }],
    highlights: [
      t('فيلا بمسبح خاص وإقامة فندقية متنوعة', 'Private-pool villa & hotel stays', 'Villa avec piscine privée et séjours hôteliers variés'),
      t('جولة سحر شرق بالي وجبل باتور', 'East Bali & Mount Batur sunrise tour', 'Excursion Bali Est et lever de soleil au mont Batur'),
      t('شلالات وطبيعة أوبود', 'Ubud waterfalls & nature', 'Cascades et nature d’Ubud'),
      t('المغامرات المائية والمدينة المائية', 'Water adventures & water park', 'Aventures aquatiques et parc aquatique'),
    ],
    itinerary: [
      {
        day: 1,
        kind: 'arrival',
        title: t('مطار بالي', 'Bali Airport', 'Aéroport de Bali'),
        body: t(
          'استقبالكم يكون في مطار بالي الدولي حيث ينتظركم السائق فور خروجكم من صالة الوصول لتبدأ رحلة مريحة بأجوائها الباردة وطبيعتها الخلابة ثم تصلون إلى الفندق حيث يتم إنهاء إجراءات الدخول واستلام الغرف لتبدأوا أولى لحظات الإقامة بهدوء واستجمام.',
          'You will be welcomed at Bali International Airport where the driver awaits you right outside the arrival hall to start a comfortable trip with its cool atmosphere and scenic nature, then arrive at the hotel for check-in and room handover to begin your stay calmly and relaxingly.',
          'Vous serez accueillis à l’aéroport international de Bali où le chauffeur vous attend dès la sortie du hall d’arrivée pour commencer un voyage confortable dans une atmosphère fraîche et une nature pittoresque, puis rejoindre l’hôtel pour l’enregistrement et la remise des chambres afin de débuter votre séjour dans le calme et la détente.',
        ),
      },
      {
        day: 2,
        kind: 'tour',
        title: t('جولة المغامرات المائية وجزيرة السلاحف', 'Water adventures & Turtle Island', 'Aventures aquatiques et Turtle Island'),
        body: t(
          'بعد تناول الافطار في الفندق يتم التوجه الى السيارة الخاصة وبدء يوم مليء بالحماسالانطلاق الى تجربة الرياضات المائية والاستمتاع بالانشطة البحرية والاجواء النابضة بالحياةزيارة جزيرة السلاحف والتعرف على هذا العالم الطبيعي الفريد وسط مناظر خلابةالتوجه الى ضربة المياه بي تي دي سي لمشاهدة الامواج وهي تصطدم بالصخور في مشهد مدهشالختام بزيارة شاطئ بانداوا للاستمتاع بالرمال البيضاء والمياه الصافية قبل العودة بسعادة',
          'After breakfast at the hotel, head to the private car and start an exciting day trying water sports and enjoying marine activities and lively vibes, visiting Turtle Island to discover this unique natural world amid scenic views, heading to Waterblow BTDC to watch waves crashing against the rocks in an amazing scene, and finishing with a visit to Pandawa Beach to enjoy white sands and clear waters before returning happily.',
          'Après le petit-déjeuner à l’hôtel, rejoignez la voiture privée et commencez une journée palpitante de sports nautiques et d’activités marines dans une ambiance vivante, visitez Turtle Island pour découvrir ce monde naturel unique au milieu de paysages pittoresques, puis Waterblow BTDC pour voir les vagues se briser contre les rochers dans une scène étonnante, et terminez par la plage de Pandawa pour profiter de sables blancs et d’eaux claires avant de rentrer heureux.',
        ),
      },
      {
        day: 3,
        kind: 'tour',
        title: t('جولة سحر شرق بالي', 'East Bali magic tour', 'Excursion magique dans l’est de Bali'),
        body: t(
          'بعد تناول الفطور في الفندق تنطلقين في جولة سياحية خاصة بسيارة مع سائق نحو شرق بالي لزيارة بوابة الجنة في معبد ليمبويانغ والاستمتاع بإطلالته الساحرة على الجبل ثم التوجه إلى قصر تيرتا جانغا المائي حيث النوافير والحدائق الخلابة والمنحوتات الحجرية وسط أجواء ملكية هادئة وتستكمل الجولة بالمرور على حقول الأرز الخضراء ذات المناظر الطبيعية الخلابة وصولاً إلى شاطئ بلو لاغون ذو المياه الصافية وفي نهاية اليوم العودة إلى الفندق للاسترخاء والمبيت وسط أجواء هادئة بعد يوم حافل بالجمال والطبيعة.',
          'After breakfast at the hotel, set out on a private tour by car with a driver toward East Bali to visit the Gates of Heaven at Lempuyang Temple and enjoy its charming mountain view, then head to Tirta Gangga water palace with its fountains, lush gardens and stone carvings in a calm royal atmosphere, continuing past green rice fields with scenic landscapes to Blue Lagoon beach with clear waters, and at the end of the day return to the hotel to relax and stay overnight in a calm atmosphere after a day full of beauty and nature.',
          'Après le petit-déjeuner à l’hôtel, partez pour une excursion privée en voiture avec chauffeur vers l’est de Bali pour visiter les Portes du Ciel au temple de Lempuyang et profiter de sa vue charmante sur la montagne, puis le palais aquatique de Tirta Gangga avec ses fontaines, ses jardins luxuriants et ses sculptures en pierre dans une atmosphère royale et calme, en passant par des rizières verdoyantes aux paysages pittoresques jusqu’à la plage de Blue Lagoon aux eaux claires, et en fin de journée retour à l’hôtel pour vous détendre et passer la nuit dans une atmosphère calme après une journée pleine de beauté et de nature.',
        ),
      },
      {
        day: 4,
        kind: 'free',
        title: t('جوله حره بدون سياره', 'Free tour without a car', 'Journée libre sans voiture'),
        body: t(
          'ابدأ يومك بتناول الإفطار في الفندق ثم تمشى بحرية في حي سيمينياك لاستكشاف المتاجر العصرية والمقاهي الراقية والفن الحديث، وبعدها تجول في شاطئ دريم لاند أو شاطئ جيمباران للاستمتاع بالرمال الذهبية وأمواج البحر الهادئة، ويمكنك التوقف عند أحد المطاعم البحرية لتجربة المأكولات الطازجة، وختام اليوم يكون بالتنزه على الكورنيش ومشاهدة غروب الشمس وسط أجواء هادئة ومريحة بعيدًا عن صخب السيارات.',
          'Start your day with breakfast at the hotel, then walk freely around Seminyak to explore modern shops, upscale cafés and contemporary art, followed by strolling Dreamland Beach or Jimbaran Beach to enjoy golden sands and calm sea waves, with the option to stop at a seafood restaurant for fresh dishes, ending the day walking along the promenade and watching the sunset in a calm, comfortable atmosphere away from traffic noise.',
          'Commencez la journée par le petit-déjeuner à l’hôtel, puis promenez-vous librement à Seminyak pour découvrir les boutiques modernes, les cafés chics et l’art contemporain, puis flânez sur la plage de Dreamland ou de Jimbaran pour profiter des sables dorés et des vagues calmes, avec la possibilité de vous arrêter dans un restaurant de fruits de mer pour goûter des plats frais, et terminez la journée par une promenade sur le front de mer en admirant le coucher du soleil dans une atmosphère calme et confortable, loin du bruit de la circulation.',
        ),
      },
      {
        day: 5,
        kind: 'tour',
        title: t('جولة المدينه المائيه', 'Water park tour', 'Excursion au parc aquatique'),
        body: t(
          'تناول وجبة الافطار في الفندق الانتقال الي السياره الخاصه مع السائق التوجه الي المدينة المائية لقضاء وقت ممتع الاستمتاع بالالعاب والمسابح طوال اليوم العودة الي الفندق بعد انتهاء الجولة التقاط الصور التذكارية والاستمتاع بالاجواء الترفيهية تناول وجبة الغداء داخل المدينة المائية',
          'Have breakfast at the hotel, transfer to the private car with the driver, head to the water park to spend an enjoyable time enjoying rides and pools all day, return to the hotel after the tour ends, take souvenir photos and enjoy the entertainment atmosphere, and have lunch inside the water park.',
          'Prenez le petit-déjeuner à l’hôtel, rejoignez la voiture privée avec le chauffeur, dirigez-vous vers le parc aquatique pour passer un moment agréable à profiter des attractions et des piscines toute la journée, retournez à l’hôtel après l’excursion, prenez des photos souvenirs et profitez de l’ambiance divertissante, et déjeunez à l’intérieur du parc aquatique.',
        ),
      },
      {
        day: 6,
        kind: 'free',
        title: t('جوله حره للاستمتاع بالفيلا', 'Free tour to enjoy the villa', 'Journée libre pour profiter de la villa'),
        body: t(
          'يمكنكم قضاء يوم كامل بحرية تامة للاستمتاع بمرافق المنتجع والاسترخاء بين المسابح والحدائق والخدمات المتنوعة التي يقدمها، مع فرصة طلب جولة اختيارية مقابل مبلغ إضافي لمن يرغب في استكشاف المنطقة المحيطة والاستمتاع بمغامرة قصيرة خارج أجواء المنتجع، لتجمعوا بين الراحة والمتعة حسب رغبتكم.',
          'You can spend a full day in complete freedom enjoying the resort facilities and relaxing among the pools, gardens and various services it offers, with the option to request an optional tour for an additional fee for those wishing to explore the surrounding area and enjoy a short adventure outside the resort, combining comfort and fun as you wish.',
          'Vous pouvez passer une journée entière en toute liberté à profiter des installations du complexe et à vous détendre entre les piscines, les jardins et les divers services proposés, avec la possibilité de demander une excursion facultative moyennant un supplément pour ceux qui souhaitent explorer les environs et vivre une courte aventure hors du complexe, en alliant confort et plaisir selon vos envies.',
        ),
      },
      {
        day: 7,
        kind: 'tour',
        title: t('جوله جبل باتور ومزارع القهوه و شلال تيجينونغان', 'Mount Batur, coffee farms & Tegenungan Waterfall', 'Mont Batur, plantations de café et cascade de Tegenungan'),
        body: t(
          'تبدأ الجولة في وقت مبكر قبل الفجر بالتحرك من الفندق بسيارة خاصة باتجاه جبل باتور يتم الصعود إلى نقطة الشروق للاستمتاع بمشهد شروق الشمس الخلاب فوق البركان وبحيرة باتور مع أجواء طبيعية ساحرة بعد النزول يتم التوجه لتناول وجبة الإفطار في أحد المطاعم المطلة على البحيرة تستكمل الجولة بزيارة مزارع القهوة البالية والتعرف على أشهر أنواع القهوة المحلية ثم زيارة معبد تيرتا إمبول أو شلال تيجينونغان حسب الوقت قبل العودة إلى الفندق بعد يوم مليء بالتجارب المميزة',
          'The tour starts early before dawn departing from the hotel by private car toward Mount Batur, ascending to the sunrise point to enjoy the stunning sunrise view over the volcano and Lake Batur in a charming natural setting; after descending, head for breakfast at a restaurant overlooking the lake, continue the tour visiting Balinese coffee farms and learning about famous local coffee varieties, then visit Tirta Empul Temple or Tegenungan Waterfall depending on time before returning to the hotel after a day full of distinctive experiences.',
          'L’excursion commence tôt avant l’aube au départ de l’hôtel en voiture privée vers le mont Batur, montée jusqu’au point de lever du soleil pour admirer la vue imprenable sur le volcan et le lac Batur dans un cadre naturel enchanteur ; après la descente, petit-déjeuner dans un restaurant surplombant le lac, poursuite de l’excursion avec la visite des plantations de café balinaises et découverte des célèbres variétés locales, puis visite du temple de Tirta Empul ou de la cascade de Tegenungan selon le temps avant de retourner à l’hôtel après une journée riche en expériences uniques.',
        ),
      },
      {
        day: 8,
        kind: 'tour',
        title: t('جولة الشلالات والطبيعه بأوبود', 'Waterfalls & nature tour in Ubud', 'Cascades et nature à Ubud'),
        body: t(
          'بعد تناول الإفطار في الفندق يتم التوجه بالسيارة الخاصة نحو أوبود لاستكشاف الطبيعة الساحرة أول محطة ستكون شلال تيغنونغان حيث يمكنك الاستمتاع بالمنظر والسباحة.بعدها التوجه إلى شلال تيبومانا للاسترخاء وسط أجواء هادئة وخضراء ثم عيشي تجربة فريدة داخل الكهف في شلال توكاد سيبونغ استعد لتجربة مبهجة لا مثيل لها أثناء الشروع في جولات الدراجة الرباعية ومع كل لحظة تقضيها هناك تحس بالهدوء والانغماس في روعة الطبيعة الاستوائية التي تجعل التجربة لا تُنسى.',
          'After breakfast at the hotel, head by private car toward Ubud to explore its enchanting nature; the first stop will be Tegenungan Waterfall where you can enjoy the view and swim, then head to Tibumana Waterfall to relax in a calm, green setting, then experience a unique adventure inside the cave at Tukad Cepung Waterfall, get ready for an unmatched joyful experience while going on ATV quad bike rides, and with every moment you spend there feel calm and immersed in the wonders of tropical nature that make the experience unforgettable.',
          'Après le petit-déjeuner à l’hôtel, partez en voiture privée vers Ubud pour explorer sa nature enchanteresse ; le premier arrêt sera la cascade de Tegenungan où vous pourrez profiter de la vue et vous baigner, puis direction la cascade de Tibumana pour vous détendre dans un cadre calme et verdoyant, puis vivez une aventure unique à l’intérieur de la grotte de la cascade de Tukad Cepung, préparez-vous à une expérience joyeuse sans pareille lors des balades en quad ATV, et à chaque instant passé là-bas ressentez le calme et l’immersion dans les merveilles de la nature tropicale qui rendent l’expérience inoubliable.',
        ),
      },
      {
        day: 9,
        kind: 'free',
        title: t('جوله حره بدون سياره', 'Free tour without a car', 'Journée libre sans voiture'),
        body: t(
          'ابدء يومك بفطور شهي في الفندق وسط أجواء هادئة تمنحك طاقة لبداية يوم مميز.بعدها تنطلق إلى شاطئ كوتا الساحر، حيث الرمال الذهبية ومياه البحر المتلألئة بانتظارك لاستمتاع بنزهة حرة على الشاطئ وتجربة الأنشطة المائية الممتعة مثل ركوب الأمواج والتزلج على الماء يمكنك أيضاً الاسترخاء تحت أشعة الشمس أو احتساء مشروب منعش في أحد المقاهي المطلة على البحر.يومك في كوتا سيكون مزيجاً مثالياً من الاسترخاء والمغامرة في أجواء استوائية لا تُنسى.',
          'Start your day with a delicious breakfast at the hotel in a calm atmosphere that gives you energy for a special day, then head to the charming Kuta Beach where golden sands and sparkling sea waters await you to enjoy a free walk on the beach and try fun water activities like surfing and jet skiing; you can also relax under the sun or sip a refreshing drink at one of the cafés overlooking the sea, making your day in Kuta an ideal mix of relaxation and adventure in an unforgettable tropical setting.',
          'Commencez la journée par un délicieux petit-déjeuner à l’hôtel dans une atmosphère calme qui vous donne de l’énergie pour une journée spéciale, puis dirigez-vous vers la charmante plage de Kuta où les sables dorés et les eaux scintillantes vous attendent pour une promenade libre sur la plage et des activités nautiques amusantes comme le surf et le jet-ski ; vous pouvez aussi vous détendre au soleil ou siroter une boisson rafraîchissante dans un café face à la mer, faisant de votre journée à Kuta un mélange idéal de détente et d’aventure dans un cadre tropical inoubliable.',
        ),
      },
      {
        day: 10,
        kind: 'departure',
        title: t('العوده مصحوبين السلامه', 'Safe return', 'Retour en toute sécurité'),
        body: t(
          'حين يحين وقت الوداع، تستعدون لتسجيل الخروج من الفندق بعد رحلة مليئة بالذكريات الجميلة، حيث يرافقكم فريق التوصيل بكل عناية ليقلكم بأمان وراحة إلى المطار الدولي مصحوبين بالسلامة، حاملاً معكم مشاعر الامتنان والتجارب التي ستظل محفورة في ذاكرتكم حتى موعد اللقاء القادم.',
          'When it is time to say farewell, you get ready to check out of the hotel after a trip full of sweet memories, where the transfer team accompanies you with full care to take you safely and comfortably to the international airport for a safe journey, carrying feelings of gratitude and experiences that will remain etched in your memory until the next meeting.',
          'Quand vient le moment des adieux, vous vous préparez à quitter l’hôtel après un voyage riche en beaux souvenirs, où l’équipe de transfert vous accompagne avec le plus grand soin pour vous conduire en toute sécurité et confort à l’aéroport international, emportant avec vous des sentiments de gratitude et des expériences qui resteront gravées dans votre mémoire jusqu’à la prochaine rencontre.',
        ),
      },
    ],
    accommodation: [
      { city: t('بالي', 'Bali', 'Bali'), nights: 4, category: t('فندق 4 نجوم', '4-star hotel', 'Hôtel 4 étoiles'), room: t('غرفة ديلوكس', 'Deluxe room', 'Chambre Deluxe'), meals: t('إفطار', 'Breakfast', 'Petit-déjeuner') },
      { city: t('بالي', 'Bali', 'Bali'), nights: 2, category: t('فيلا 5 نجوم بمسبح خاص', '5-star villa with private pool', 'Villa 5 étoiles avec piscine privée'), room: t('فيلا بمسبح خاص', 'Private-pool villa', 'Villa avec piscine privée'), meals: t('إفطار', 'Breakfast', 'Petit-déjeuner') },
      { city: t('بالي', 'Bali', 'Bali'), nights: 3, category: t('فندق 4 نجوم', '4-star hotel', 'Hôtel 4 étoiles'), room: t('غرفة ديلوكس', 'Deluxe room', 'Chambre Deluxe'), meals: t('إفطار', 'Breakfast', 'Petit-déjeuner') },
    ],
    transport: [
      t('سيارة خاصة بكم فقط في أيام الجولات', 'A private car for your party on tour days', 'Une voiture privée pour votre groupe les jours d’excursion'),
      t('الاستقبال والتوديع من وإلى المطار', 'Airport pickup and drop-off', 'Accueil et transfert depuis/vers l’aéroport'),
    ],
    includes: [
      t('الاستقبال والتوديع من وإلى المطار', 'Airport pickup and drop-off', 'Accueil et transfert depuis/vers l’aéroport'),
      t('سيارة خاصة بكم فقط', 'A private car for your party only', 'Une voiture privée pour votre groupe uniquement'),
      t('جولات سياحية يومية حسب البرنامج', 'Daily tours as per the program', 'Excursions quotidiennes selon le programme'),
      t('الإقامة مع وجبة إفطار بوفيه مفتوح', 'Accommodation with buffet breakfast', 'Hébergement avec petit-déjeuner buffet'),
      t('الوقود وكافة الضرائب', 'Fuel and all taxes', 'Carburant et toutes taxes'),
      t('فريق دعم عربي طوال الرحلة', 'Arabic-speaking support throughout', 'Accompagnement arabophone tout au long du voyage'),
      t('شريحتا إنترنت', 'Two internet SIM cards', 'Deux cartes SIM internet'),
    ],
    excludes: [...commonExcludes, ...baliExtraExcludes],
    notes: [t('يُرجى قراءة الشروط والأحكام قبل تأكيد الحجز.', 'Please read the terms and conditions before confirming your booking.', 'Veuillez lire les conditions générales avant de confirmer votre réservation.')],
    price: unverifiedPrice,
    source: 'Client screenshots — Bali 10-day / 9-night deck',
    flags: [
      { field: 'price', note: 'No price in source.' },
      { field: 'accommodation', note: 'Named hotels and specific quote date removed per package rules.' },
    ],
  },

  /* ───────────────────────── Malaysia · 11 days ───────────────────────── */
  {
    slug: 'kuala-lumpur-langkawi-11-days',
    code: 'MD-MY-11',
    status: 'published',
    destination: 'malaysia',
    title: t('كوالالمبور ولنكاوي — 11 يوماً', 'Kuala Lumpur & Langkawi — 11 days', 'Kuala Lumpur et Langkawi — 11 jours'),
    summary: t(
      'عشرة أيام بين أفق العاصمة ومرتفعات جنتنج ومدن الألعاب، ثم ثلاث ليالٍ في جزيرة لنكاوي، مع رحلات طيران داخلية وسيارة خاصة طوال البرنامج.',
      'The capital’s skyline, Genting Highlands and theme parks, then three nights on Langkawi island, with domestic flights and a private car throughout.',
      'Les gratte-ciel de la capitale, les Genting Highlands et les parcs à thème, puis trois nuits sur l’île de Langkawi, avec vols intérieurs et voiture privée tout au long du séjour.',
    ),
    days: 11,
    nights: 10,
    travellers: 2,
    styles: ['family', 'honeymoon', 'multi-city', 'islands', 'theme-parks'],
    route: [
      { city: t('كوالالمبور', 'Kuala Lumpur', 'Kuala Lumpur'), nights: 5 },
      { city: t('لنكاوي', 'Langkawi', 'Langkawi'), nights: 3 },
      { city: t('كوالالمبور', 'Kuala Lumpur', 'Kuala Lumpur'), nights: 2 },
    ],
    highlights: [
      t('برجا بتروناس وبرج كوالالمبور', 'Petronas Twin Towers & KL Tower', 'Tours jumelles Petronas et KL Tower'),
      t('مرتفعات جنتنج', 'Genting Highlands', 'Genting Highlands'),
      t('صن واي لاجون وآي سيتي', 'Sunway Lagoon & i-City', 'Sunway Lagoon et i-City'),
      t('جولة المانغروف في لنكاوي', 'Langkawi mangrove tour', 'Excursion dans les mangroves de Langkawi'),
    ],
    itinerary: [
      arrivalDay(t('كوالالمبور', 'Kuala Lumpur', 'Kuala Lumpur')),
      { day: 2, kind: 'tour', title: t('جولة كوالالمبور والأكواريوم', 'Kuala Lumpur city tour & aquarium', 'Visite de Kuala Lumpur et aquarium'), body: t('البرجان التوأم والجسر السماوي، ثم الأكواريوم (عالم تحت البحار)، فبرج كوالالمبور ومنصة المراقبة، وختام اليوم في حديقة الطيور. الجولة نحو ثماني ساعات.', 'The Twin Towers and skybridge, the aquarium, KL Tower’s observation deck and the Bird Park. About eight hours.', 'Les tours jumelles et le pont suspendu, l’aquarium, la plateforme d’observation de la KL Tower et le parc aux oiseaux. Environ huit heures.') },
      { day: 3, kind: 'tour', title: t('مرتفعات جنتنج', 'Genting Highlands', 'Genting Highlands'), body: t('رحلة إلى مرتفعات جنتنج على ارتفاع يتجاوز 1,800 متر، مع التلفريك والمجمع الترفيهي ومراكز التسوق، ثم العودة إلى كوالالمبور.', 'A day in Genting Highlands, more than 1,800 m above sea level, with the cable car, entertainment complex and malls, then back to Kuala Lumpur.', 'Une journée aux Genting Highlands, à plus de 1 800 m d’altitude, avec le téléphérique, le complexe de divertissement et les centres commerciaux, puis retour à Kuala Lumpur.') },
      { day: 4, kind: 'tour', title: t('آي سيتي شاه علم', 'i-City Shah Alam', 'i-City Shah Alam'), body: t('مدينة الأضواء: حدائق مضيئة وعروض تفاعلية ومناطق ترفيه للأطفال والكبار.', 'The “city of lights”: illuminated gardens, interactive shows and entertainment for children and adults.', 'La « ville des lumières » : jardins illuminés, spectacles interactifs et divertissements pour petits et grands.') },
      { day: 5, kind: 'tour', title: t('صن واي لاجون', 'Sunway Lagoon', 'Sunway Lagoon'), body: t('يوم كامل في مدينة الألعاب المائية والترفيهية، ثم التسوق في المجمع التجاري المجاور.', 'A full day at the water and theme park, then shopping at the adjoining mall.', 'Une journée complète au parc aquatique et d’attractions, puis shopping dans le centre commercial adjacent.') },
      { day: 6, kind: 'transfer', title: t('الطيران إلى لنكاوي', 'Fly to Langkawi', 'Vol vers Langkawi'), body: t('تسجيل الخروج والتوجه إلى المطار لرحلة داخلية إلى جزيرة لنكاوي، ثم الاستقبال والانتقال إلى مكان الإقامة.', 'Check-out and a domestic flight to Langkawi, followed by a transfer to your accommodation.', 'Départ de l’hôtel et vol intérieur vers l’île de Langkawi, puis accueil et transfert à votre hébergement.') },
      { day: 7, kind: 'tour', title: t('جولة جزيرة لنكاوي', 'Langkawi island tour', 'Excursion sur l’île de Langkawi'), body: t('جولة لنحو ثماني ساعات بين الشواطئ والأسواق المحلية والمعالم الطبيعية للجزيرة.', 'Around eight hours among the island’s beaches, local markets and natural sights.', 'Environ huit heures entre les plages, les marchés locaux et les sites naturels de l’île.') },
      { day: 8, kind: 'tour', title: t('جولة نهر المانغروف', 'Mangrove river tour', 'Excursion dans la mangrove'), body: t('جولة بالقارب بين أشجار المانغروف، وزيارة كهف الخفافيش، ومشاهدة إطعام النسور.', 'A boat trip through the mangroves, a bat cave and eagle feeding.', 'Une excursion en bateau à travers les mangroves, une grotte aux chauves-souris et le nourrissage des aigles.') },
      { day: 9, kind: 'transfer', title: t('العودة إلى كوالالمبور', 'Fly back to Kuala Lumpur', 'Vol retour vers Kuala Lumpur'), body: t('رحلة داخلية من لنكاوي إلى كوالالمبور والانتقال إلى مكان الإقامة.', 'A domestic flight from Langkawi to Kuala Lumpur and a transfer to your accommodation.', 'Un vol intérieur de Langkawi à Kuala Lumpur et un transfert à votre hébergement.') },
      { day: 10, kind: 'free', title: t('يوم حر', 'Free day', 'Journée libre'), body: t('يوم حر بدون سيارة للتسوق واستكشاف شارع العرب ومراكز التسوق الكبرى.', 'A free day without a car for shopping, the Arab street area and the major malls.', 'Une journée libre sans voiture pour le shopping, le quartier arabe et les grands centres commerciaux.') },
      departureDay(11),
    ],
    accommodation: [
      { city: t('كوالالمبور', 'Kuala Lumpur', 'Kuala Lumpur'), nights: 5, category: t('فندق 4 نجوم', '4-star hotel', 'Hôtel 4 étoiles'), room: t('غرفة قياسية', 'Standard room', 'Chambre standard'), meals: t('إفطار', 'Breakfast', 'Petit-déjeuner') },
      { city: t('لنكاوي', 'Langkawi', 'Langkawi'), nights: 3, category: t('منتجع بوتيك', 'Boutique resort', 'Complexe boutique'), room: t('غرفة ديلوكس', 'Deluxe room', 'Chambre Deluxe'), meals: t('إفطار', 'Breakfast', 'Petit-déjeuner') },
      { city: t('كوالالمبور', 'Kuala Lumpur', 'Kuala Lumpur'), nights: 2, category: t('فندق 4 نجوم', '4-star hotel', 'Hôtel 4 étoiles'), room: t('غرفة قياسية', 'Standard room', 'Chambre standard'), meals: t('إفطار', 'Breakfast', 'Petit-déjeuner') },
    ],
    transport: [
      t('سيارة خاصة لكم فقط طوال أيام الجولات', 'A private car for your party only on tour days', 'Une voiture privée pour votre groupe uniquement les jours d’excursion'),
      t('رحلتا طيران داخلي: كوالالمبور ← لنكاوي ← كوالالمبور', 'Two domestic flights: Kuala Lumpur → Langkawi → Kuala Lumpur', 'Deux vols intérieurs : Kuala Lumpur → Langkawi → Kuala Lumpur'),
      t('الاستقبال والتوديع من وإلى المطار', 'Airport pickup and drop-off', 'Accueil et transfert depuis/vers l’aéroport'),
    ],
    includes: [
      t('الاستقبال والتوديع من وإلى المطار', 'Airport pickup and drop-off', 'Accueil et transfert depuis/vers l’aéroport'),
      t('سيارة خاصة بكم فقط', 'A private car for your party only', 'Une voiture privée pour votre groupe uniquement'),
      t('جولات سياحية يومية حسب البرنامج', 'Daily tours as per the program', 'Excursions quotidiennes selon le programme'),
      t('الإقامة مع وجبة إفطار بوفيه مفتوح', 'Accommodation with buffet breakfast', 'Hébergement avec petit-déjeuner buffet'),
      t('الوقود وكافة الضرائب', 'Fuel and all taxes', 'Carburant et toutes taxes'),
      t('فريق دعم عربي طوال الرحلة', 'Arabic-speaking support throughout', 'Accompagnement arabophone tout au long du voyage'),
      t('الطيران الداخلي', 'Domestic flights', 'Vols intérieurs'),
    ],
    excludes: commonExcludes,
    notes: [t('يتم تأكيد توفر الغرف عند تأكيد الحجز.', 'Room availability is confirmed at booking.', 'La disponibilité des chambres est confirmée à la réservation.')],
    price: unverifiedPrice,
    source: 'Client PDF — Malaysia 11-day deck (14 pages); see docs/PACKAGE_EXTRACTION.md',
    flags: [
      { field: 'price', note: 'No price in source. Preliminary 7,700 MYR (domestic flight, 20 kg baggage, tours, transfers, hotels with breakfast) MAY relate to this package or to Phuket + Bangkok. Needs client confirmation.' },
      { field: 'baggage', note: 'Baggage allowance not stated in source.' },
      { field: 'source.filename', note: 'Source filename contains a third-party brand. Never display it publicly.' },
      { field: 'validity', note: 'Source states the offer is valid for 24 hours. Treat as per-quote, not a public validity.' },
    ],
  },

  /* ───────────────────── Malaysia · 14 days multi-city ───────────────────── */
  {
    slug: 'malaysia-grand-circuit-14-days',
    code: 'MD-MY-14',
    status: 'published',
    destination: 'malaysia',
    title: t('الدائرة الماليزية الكبرى — 14 يوماً', 'Malaysia Grand Circuit — 14 days', 'Grand Circuit de Malaisie — 14 jours'),
    summary: t(
      'أوسع برامجنا في ماليزيا: كوالالمبور وجنتنج، ثم لنكاوي وبينانج بالطيران الداخلي، فمرتفعات كاميرون، ويوم ختامي في صن واي لاجون.',
      'Our widest Malaysia circuit: Kuala Lumpur and Genting, then Langkawi and Penang by domestic flight, the Cameron Highlands, and a final day at Sunway Lagoon.',
      'Notre circuit le plus complet en Malaisie : Kuala Lumpur et Genting, puis Langkawi et Penang en vol intérieur, les Cameron Highlands, et une dernière journée à Sunway Lagoon.',
    ),
    days: 14,
    nights: 13,
    travellers: null,
    styles: ['family', 'multi-city', 'nature', 'islands', 'theme-parks'],
    route: [
      { city: t('كوالالمبور', 'Kuala Lumpur', 'Kuala Lumpur'), nights: 4 },
      { city: t('لنكاوي', 'Langkawi', 'Langkawi'), nights: 3 },
      { city: t('بينانج', 'Penang', 'Penang'), nights: 2 },
      { city: t('كاميرون هايلاند', 'Cameron Highlands', 'Cameron Highlands'), nights: 2 },
      { city: t('سيلانجور', 'Selangor', 'Selangor'), nights: 2 },
    ],
    highlights: [
      t('كهوف باتو وتلفريك جنتنج', 'Batu Caves & Genting cable car', 'Grottes de Batu et téléphérique de Genting'),
      t('تلفريك لنكاوي والجسر المعلق', 'Langkawi cable car & SkyBridge', 'Téléphérique de Langkawi et SkyBridge'),
      t('هضبة بينانج', 'Penang Hill', 'Penang Hill'),
      t('مزارع الشاي في كاميرون', 'Cameron tea plantations', 'Plantations de thé des Cameron'),
    ],
    itinerary: [
      { day: 1, kind: 'arrival', title: t('الوصول إلى كوالالمبور', 'Arrival in Kuala Lumpur', 'Arrivée à Kuala Lumpur'), body: t('الاستقبال في المطار، واستلام شرائح الإنترنت، وتسجيل الدخول.', 'Airport reception, SIM cards handed over, and check-in.', 'Accueil à l’aéroport, remise des cartes SIM et enregistrement à l’hôtel.') },
      { day: 2, kind: 'tour', title: t('جولة مرتفعات جنتنج', 'Genting Highlands tour', 'Excursion aux Genting Highlands'), body: t('كهوف باتو (المعبد الهندي)، ثم الصعود بالتلفريك إلى أعلى الجبل وزيارة المعبد الصيني.', 'Batu Caves (Hindu temple), then the cable car up the mountain and the Chinese temple.', 'Grottes de Batu (temple hindou), puis montée en téléphérique et visite du temple chinois.') },
      { day: 3, kind: 'tour', title: t('جولة كوالالمبور', 'Kuala Lumpur tour', 'Visite de Kuala Lumpur'), body: t('البرجان التوأم، والأكواريوم (عالم ما تحت البحار)، وبرج المنارة، والسوق الصيني.', 'The Twin Towers, the aquarium, KL Tower and the Chinese market.', 'Les tours jumelles, l’aquarium, la KL Tower et le marché chinois.') },
      { day: 4, kind: 'free', title: t('يوم حر', 'Free day', 'Journée libre'), body: t('يوم حر للراحة والاستجمام والتسوق بدون سائق.', 'A free day to rest and shop, without a driver.', 'Une journée libre pour se reposer et faire du shopping, sans chauffeur.') },
      { day: 5, kind: 'transfer', title: t('الطيران إلى لنكاوي', 'Fly to Langkawi', 'Vol vers Langkawi'), body: t('تسجيل الخروج والسفر عبر الطيران الداخلي إلى جزيرة لنكاوي.', 'Check-out and a domestic flight to Langkawi.', 'Départ de l’hôtel et vol intérieur vers l’île de Langkawi.') },
      { day: 6, kind: 'tour', title: t('جولة جزيرة لنكاوي', 'Langkawi island tour', 'Excursion sur l’île de Langkawi'), body: t('صعود التلفريك، والجسر المعلّق، ومزرعة الفواكه، وحديقة الطيور، وحديقة التماسيح.', 'The cable car, the SkyBridge, a fruit farm, a bird park and a crocodile park.', 'Le téléphérique, le SkyBridge, une ferme fruitière, un parc aux oiseaux et un parc aux crocodiles.') },
      { day: 7, kind: 'tour', title: t('جولة نهر المانغروف', 'Mangrove river tour', 'Excursion dans la mangrove'), body: t('كهف الخفافيش، وإطعام النسور، ومطعم المزرعة السمكية، وجزيرة المرأة الحامل.', 'The bat cave, eagle feeding, a fish-farm restaurant and Pregnant Maiden Island.', 'La grotte aux chauves-souris, le nourrissage des aigles, un restaurant de ferme piscicole et l’île de la Femme enceinte.') },
      { day: 8, kind: 'transfer', title: t('الطيران إلى بينانج', 'Fly to Penang', 'Vol vers Penang'), body: t('تسجيل الخروج والسفر عبر الطيران الداخلي إلى جزيرة بينانج.', 'Check-out and a domestic flight to Penang.', 'Départ de l’hôtel et vol intérieur vers l’île de Penang.') },
      { day: 9, kind: 'tour', title: t('جولة بينانج', 'Penang tour', 'Visite de Penang'), body: t('حديقة الزهور، وركوب القطار الجبلي التاريخي إلى هضبة بينانج، مع محطات أخرى في الجزيرة.', 'The flower garden, the historic funicular up Penang Hill, and further island stops.', 'Le jardin floral, le funiculaire historique jusqu’à Penang Hill, et d’autres arrêts sur l’île.') },
      { day: 10, kind: 'transfer', title: t('إلى مرتفعات كاميرون', 'Drive to the Cameron Highlands', 'Route vers les Cameron Highlands'), body: t('تسجيل الخروج والانتقال بالسيارة إلى مرتفعات كاميرون هايلاند.', 'Check-out and a drive to the Cameron Highlands.', 'Départ de l’hôtel et trajet en voiture vers les Cameron Highlands.') },
      { day: 11, kind: 'tour', title: t('جولة مرتفعات كاميرون', 'Cameron Highlands tour', 'Excursion aux Cameron Highlands'), body: t('مزارع الشاي، ومزارع الفراولة، وسوق كاميرون، وحديقة الفراشات.', 'Tea plantations, strawberry farms, the Cameron market and the butterfly garden.', 'Plantations de thé, fermes de fraises, marché de Cameron et jardin aux papillons.') },
      { day: 12, kind: 'transfer', title: t('شلالات في الطريق إلى سيلانجور', 'Waterfall stop en route to Selangor', 'Arrêt cascade en route vers Selangor'), body: t('تسجيل الخروج من كاميرون، والتوقف عند شلالات إسكندر، ثم تسجيل الدخول قرب صن واي لاجون.', 'Check-out from Cameron, a stop at Lata Iskandar waterfall, then check-in near Sunway Lagoon.', 'Départ de Cameron, arrêt à la cascade de Lata Iskandar, puis enregistrement près de Sunway Lagoon.') },
      { day: 13, kind: 'tour', title: t('يوم صن واي لاجون', 'Sunway Lagoon day', 'Journée à Sunway Lagoon'), body: t('يوم مخصص لمدينة الألعاب: الألعاب المائية والكهربائية وحديقة الحيوانات.', 'A day at the theme park: water rides, amusement rides and the wildlife park.', 'Une journée au parc à thème : attractions aquatiques, manèges et parc animalier.') },
      departureDay(14),
    ],
    accommodation: [
      { city: t('كوالالمبور', 'Kuala Lumpur', 'Kuala Lumpur'), nights: 4, category: t('إقامة فندقية', 'Hotel accommodation', 'Hébergement hôtelier'), room: t('بانتظار التأكيد', 'To be confirmed', 'À confirmer'), meals: t('بانتظار التأكيد', 'To be confirmed', 'À confirmer') },
      { city: t('لنكاوي', 'Langkawi', 'Langkawi'), nights: 3, category: t('إقامة فندقية', 'Hotel accommodation', 'Hébergement hôtelier'), room: t('بانتظار التأكيد', 'To be confirmed', 'À confirmer'), meals: t('بانتظار التأكيد', 'To be confirmed', 'À confirmer') },
      { city: t('بينانج', 'Penang', 'Penang'), nights: 2, category: t('إقامة فندقية', 'Hotel accommodation', 'Hébergement hôtelier'), room: t('بانتظار التأكيد', 'To be confirmed', 'À confirmer'), meals: t('بانتظار التأكيد', 'To be confirmed', 'À confirmer') },
      { city: t('كاميرون هايلاند', 'Cameron Highlands', 'Cameron Highlands'), nights: 2, category: t('إقامة فندقية', 'Hotel accommodation', 'Hébergement hôtelier'), room: t('بانتظار التأكيد', 'To be confirmed', 'À confirmer'), meals: t('بانتظار التأكيد', 'To be confirmed', 'À confirmer') },
      { city: t('سيلانجور', 'Selangor', 'Selangor'), nights: 2, category: t('إقامة فندقية', 'Hotel accommodation', 'Hébergement hôtelier'), room: t('بانتظار التأكيد', 'To be confirmed', 'À confirmer'), meals: t('بانتظار التأكيد', 'To be confirmed', 'À confirmer') },
    ],
    transport: [
      t('رحلتا طيران داخلي: كوالالمبور ← لنكاوي ← بينانج', 'Two domestic flights: Kuala Lumpur → Langkawi → Penang', 'Deux vols intérieurs : Kuala Lumpur → Langkawi → Penang'),
      t('انتقال بري: بينانج ← كاميرون هايلاند ← سيلانجور', 'By road: Penang → Cameron Highlands → Selangor', 'Par la route : Penang → Cameron Highlands → Selangor'),
      t('الاستقبال والتوديع من وإلى المطار', 'Airport pickup and drop-off', 'Accueil et transfert depuis/vers l’aéroport'),
    ],
    includes: [t('شرائح إنترنت عند الوصول', 'SIM cards on arrival', 'Cartes SIM à l’arrivée')],
    excludes: [],
    notes: [t('تفاصيل المشتملات والأسعار قيد التأكيد مع فريق مدى.', 'Inclusions and pricing are being confirmed with the MADA team.', 'Les inclusions et les tarifs sont en cours de confirmation avec l’équipe MADA.')],
    price: { ...unverifiedPrice, basis: t('حسب عدد المسافرين', 'depending on group size', 'selon la taille du groupe') },
    source: 'Client screenshot of a 14-day / 13-night itinerary table (pasted image)',
    flags: [
      { field: 'title', note: 'Brief listed “Kuala Lumpur, Langkawi, Yatang Island, Cameron Highlands, Kuala Lumpur”. Source shows PENANG (بينانج), not “Yatang Island”. Confirm spelling with client.' },
      { field: 'nights-per-city', note: 'Nights per city are inferred from day transitions (KL d1–4, Langkawi d5–7, Penang d8–9, Cameron d10–11, Selangor d12–13). Confirm.' },
      { field: 'travellers', note: 'Number of travellers not visible in the screenshot.' },
      { field: 'includes/excludes/price', note: 'Bottom of the screenshot is cut off. Inclusions, exclusions and price are not visible.' },
      { field: 'itinerary.day2', note: 'Day 2 row is truncated/overlapping in source after “Chinese temple”.' },
      { field: 'itinerary.day6', note: 'Day 6 row truncated after “crocodile park” (possibly a 3D museum).' },
      { field: 'itinerary.day9', note: 'Day 9 truncated. Source says the hill railway dates to the “Portuguese colonial era”; the Penang Hill Railway opened under British rule (1923). Rendered generically as “historic funicular”.' },
      { field: 'accommodation', note: 'Source table lists named hotels for KL, Langkawi, Penang, Cameron and Selangor. Names removed; star level, room and meals not stated.' },
    ],
  },

  /* ───────────────────── Thailand · Phuket 5 days private pool ───────────────────── */
  {
    slug: 'phuket-private-pool-5-days',
    code: 'MD-TH-05',
    status: 'published',
    destination: 'thailand',
    title: t('بوكيت بمسبح خاص — 5 أيام', 'Phuket private-pool escape — 5 days', 'Escapade à Phuket avec piscine privée — 5 jours'),
    summary: t(
      'خمسة أيام لشخصين في بوكيت: ليلتان في فيلا بمسبح خاص، وليلتان في فندق 5 نجوم، مع وجبة الإفطار والاستقبال من المطار وفريق دعم عربي.',
      'Five days in Phuket for two: two nights in a private-pool villa and two in a 5-star hotel, with breakfast, airport transfers and Arabic-speaking support.',
      'Cinq jours à Phuket pour deux : deux nuits dans une villa avec piscine privée et deux nuits dans un hôtel 5 étoiles, avec petit-déjeuner, transferts aéroport et accompagnement arabophone.',
    ),
    days: 5,
    nights: 4,
    travellers: 2,
    styles: ['honeymoon', 'private-pool', 'islands'],
    route: [{ city: t('بوكيت', 'Phuket', 'Phuket'), nights: 4 }],
    highlights: [
      t('فيلا بمسبح خاص', 'Private-pool villa', 'Villa avec piscine privée'),
      t('فندق 5 نجوم مع الإفطار', '5-star hotel with breakfast', 'Hôtel 5 étoiles avec petit-déjeuner'),
      t('شريحتا إنترنت', 'Two internet SIM cards', 'Deux cartes SIM internet'),
    ],
    itinerary: [
      arrivalDay(t('بوكيت', 'Phuket', 'Phuket')),
      { day: 2, kind: 'pending', title: t('برنامج اليوم قيد التأكيد', 'Day plan to be confirmed', 'Programme du jour à confirmer'), body: t('تفاصيل هذا اليوم غير مذكورة في البرنامج حالياً. راسلنا عبر واتساب لنقترح عليك جولات مناسبة.', 'The details of this day are not in the program yet. Message us on WhatsApp and we will suggest suitable tours.', 'Les détails de cette journée ne figurent pas encore au programme. Contactez-nous sur WhatsApp et nous vous proposerons des excursions adaptées.') },
      { day: 3, kind: 'pending', title: t('برنامج اليوم قيد التأكيد', 'Day plan to be confirmed', 'Programme du jour à confirmer'), body: t('تفاصيل هذا اليوم غير مذكورة في البرنامج حالياً. راسلنا عبر واتساب لنقترح عليك جولات مناسبة.', 'The details of this day are not in the program yet. Message us on WhatsApp and we will suggest suitable tours.', 'Les détails de cette journée ne figurent pas encore au programme. Contactez-nous sur WhatsApp et nous vous proposerons des excursions adaptées.') },
      { day: 4, kind: 'pending', title: t('برنامج اليوم قيد التأكيد', 'Day plan to be confirmed', 'Programme du jour à confirmer'), body: t('تفاصيل هذا اليوم غير مذكورة في البرنامج حالياً. راسلنا عبر واتساب لنقترح عليك جولات مناسبة.', 'The details of this day are not in the program yet. Message us on WhatsApp and we will suggest suitable tours.', 'Les détails de cette journée ne figurent pas encore au programme. Contactez-nous sur WhatsApp et nous vous proposerons des excursions adaptées.') },
      departureDay(5),
    ],
    accommodation: [
      { city: t('بوكيت', 'Phuket', 'Phuket'), nights: 2, category: t('فيلا 5 نجوم بمسبح خاص', '5-star villa with private pool', 'Villa 5 étoiles avec piscine privée'), room: t('فيلا بمسبح خاص', 'Private-pool villa', 'Villa avec piscine privée'), meals: t('إفطار', 'Breakfast', 'Petit-déjeuner') },
      { city: t('بوكيت', 'Phuket', 'Phuket'), nights: 2, category: t('فندق 5 نجوم', '5-star hotel', 'Hôtel 5 étoiles'), room: t('غرفة ديلوكس', 'Deluxe room', 'Chambre Deluxe'), meals: t('إفطار', 'Breakfast', 'Petit-déjeuner') },
    ],
    transport: [
      t('الاستقبال من المطار بسيارة خاصة', 'Airport pickup by private car', 'Accueil à l’aéroport en voiture privée'),
      t('التوصيل إلى المطار الدولي يوم المغادرة', 'Transfer to the international airport on departure', 'Transfert vers l’aéroport international le jour du départ'),
    ],
    includes: [
      t('الاستقبال والتوديع من وإلى المطار', 'Airport pickup and drop-off', 'Accueil et transfert depuis/vers l’aéroport'),
      t('الإقامة مع وجبة إفطار بوفيه مفتوح', 'Accommodation with buffet breakfast', 'Hébergement avec petit-déjeuner buffet'),
      t('الوقود وكافة الضرائب', 'Fuel and all taxes', 'Carburant et toutes taxes'),
      t('فريق دعم عربي طوال الرحلة', 'Arabic-speaking support throughout', 'Accompagnement arabophone tout au long du voyage'),
      t('شريحتا إنترنت', 'Two internet SIM cards', 'Deux cartes SIM internet'),
    ],
    excludes: [...commonExcludes, ...thailandExtraExcludes],
    notes: [t('يُرجى قراءة الشروط والأحكام قبل تأكيد الحجز.', 'Please read the terms and conditions before confirming your booking.', 'Veuillez lire les conditions générales avant de confirmer votre réservation.')],
    price: unverifiedPrice,
    source: 'Client PDF “…5….pdf” (5 pages)',
    flags: [
      { field: 'itinerary.days2-4', note: 'Source jumps from Day 1 to Day 5. Days 2–4 missing.' },
      { field: 'price', note: 'No price in source. Preliminary 3,500 MYR for two (2 villa nights + 2 hotel nights + transfers + 3 tours) has the same accommodation split but the source lists no tours. Do not assume; confirm with client.' },
      { field: 'destination', note: 'Brief described this as a generic “five-day private pool” package; source shows PHUKET, Thailand.' },
      { field: 'accommodation', note: 'Two named properties removed (villa resort + hotel).' },
    ],
  },

  /* ───────────────────── Thailand · Phuket 9 days private pool ───────────────────── */
  {
    slug: 'phuket-private-pool-9-days',
    code: 'MD-TH-09',
    status: 'published',
    destination: 'thailand',
    title: t('بوكيت بمسبح خاص — 9 أيام', 'Phuket private pool & adventures — 9 days', 'Phuket, piscine privée et aventures — 9 jours'),
    summary: t(
      'تسعة أيام لشخصين في بوكيت: ليلتان في فيلا بمسبح خاص وست ليالٍ في فندق 5 نجوم، مع جولات الفيلة والبلدة القديمة والمدينة المائية والزيب لاين وكرنفال بوكيت.',
      'Nine days in Phuket for two: two nights in a private-pool villa and six in a 5-star hotel, with elephants, Old Town, a water park, ziplines and the Phuket carnival.',
      'Neuf jours à Phuket pour deux : deux nuits dans une villa avec piscine privée et six dans un hôtel 5 étoiles, avec éléphants, vieille ville, parc aquatique, tyroliennes et carnaval de Phuket.',
    ),
    days: 9,
    nights: 8,
    travellers: 2,
    styles: ['honeymoon', 'private-pool', 'islands', 'theme-parks'],
    route: [{ city: t('بوكيت', 'Phuket', 'Phuket'), nights: 8 }],
    highlights: [
      t('فيلا بمسبح خاص', 'Private-pool villa', 'Villa avec piscine privée'),
      t('حديقة الفيلة والبلدة القديمة', 'Elephant park & Old Town', 'Parc aux éléphants et vieille ville'),
      t('أكبر مدينة مائية في بوكيت', 'Phuket’s largest water park', 'Le plus grand parc aquatique de Phuket'),
      t('الزيب لاين والدراجات الرباعية', 'Ziplines & ATVs', 'Tyroliennes et quads'),
    ],
    itinerary: [
      arrivalDay(t('بوكيت', 'Phuket', 'Phuket')),
      { day: 2, kind: 'tour', title: t('حديقة الفيلة والبلدة القديمة وحلبة الكارتينج', 'Elephant park, Old Town & go-karting', 'Parc aux éléphants, vieille ville et karting'), body: t('لقاء قريب مع الفيلة، ثم حلبة سباق الكارتينج، والتجول في البلدة القديمة بشوارعها الملونة ومبانيها العتيقة.', 'Time with elephants, a go-kart track, then a walk through the colourful streets of the Old Town.', 'Rencontre avec les éléphants, circuit de karting, puis promenade dans les rues colorées et les bâtiments anciens de la vieille ville.') },
      { day: 3, kind: 'tour', title: t('المدينة المائية', 'Water park', 'Parc aquatique'), body: t('نحو ثماني ساعات بين الزحاليق والألعاب المائية في أكبر مدينة مائية في بوكيت.', 'Around eight hours of slides and water rides at Phuket’s largest water park.', 'Environ huit heures de toboggans et d’attractions aquatiques au plus grand parc aquatique de Phuket.') },
      { day: 4, kind: 'free', title: t('يوم حر — جزر في في (اختياري)', 'Free day — Phi Phi Islands (optional)', 'Journée libre — îles Phi Phi (facultatif)'), body: t('يوم حر يمكن تخصيصه لرحلة بحرية إلى جزر في في.', 'A free day that can be spent on a sea trip to the Phi Phi Islands.', 'Une journée libre qui peut être consacrée à une excursion en mer vers les îles Phi Phi.'), optional: t('الرحلة البحرية تعتمد على شراء التذاكر، والانتقال إلى الميناء بحافلة مشتركة.', 'The sea trip depends on purchasing tickets; transfer to the pier is by shared bus.', 'L’excursion en mer dépend de l’achat des billets ; le transfert au port se fait en bus partagé.') },
      { day: 5, kind: 'tour', title: t('حديقة النمور والزيب لاين والدراجات الرباعية', 'Tiger park, zipline & ATVs', 'Parc aux tigres, tyrolienne et quads'), body: t('زيارة حديقة النمور، ثم الانزلاق على الزيب لاين بين الأشجار، وقيادة الدراجات الرباعية في مسارات الغابة.', 'A tiger park visit, a zipline through the trees, then ATV rides on jungle trails.', 'Visite d’un parc aux tigres, tyrolienne à travers les arbres, puis balade en quad sur les sentiers de la jungle.') },
      { day: 6, kind: 'free', title: t('يوم حر — جزيرة جيمس بوند (اختياري)', 'Free day — James Bond Island (optional)', 'Journée libre — île de James Bond (facultatif)'), body: t('يوم حر يمكن تخصيصه لرحلة بحرية إلى جزيرة جيمس بوند.', 'A free day that can be spent on a sea trip to James Bond Island.', 'Une journée libre qui peut être consacrée à une excursion en mer vers l’île de James Bond.'), optional: t('الرحلة البحرية تعتمد على شراء التذاكر، والانتقال إلى الميناء بحافلة مشتركة.', 'The sea trip depends on purchasing tickets; transfer to the pier is by shared bus.', 'L’excursion en mer dépend de l’achat des billets ; le transfert au port se fait en bus partagé.') },
      { day: 7, kind: 'tour', title: t('كرنفال بوكيت والعروض الليلية', 'Phuket carnival & night shows', 'Carnaval de Phuket et spectacles nocturnes'), body: t('أمسية في كرنفال بوكيت أو فانتا سي: عروض مسرحية ومعارض ملونة وألعاب ترفيهية.', 'An evening at the Phuket carnival or FantaSea: stage shows, colourful exhibitions and rides.', 'Une soirée au carnaval de Phuket ou à FantaSea : spectacles, expositions colorées et manèges.') },
      { day: 8, kind: 'free', title: t('يوم حر بدون سيارة', 'Free day (no car)', 'Journée libre (sans voiture)'), body: t('الشواطئ والأسواق والمولات، وأجواء باتونج الليلية.', 'Beaches, markets and malls, and an evening in Patong.', 'Plages, marchés et centres commerciaux, et une soirée à Patong.') },
      departureDay(9),
    ],
    accommodation: [
      { city: t('بوكيت', 'Phuket', 'Phuket'), nights: 2, category: t('فيلا 5 نجوم بمسبح خاص', '5-star villa with private pool', 'Villa 5 étoiles avec piscine privée'), room: t('فيلا بمسبح خاص', 'Private-pool villa', 'Villa avec piscine privée'), meals: t('إفطار', 'Breakfast', 'Petit-déjeuner') },
      { city: t('بوكيت', 'Phuket', 'Phuket'), nights: 6, category: t('فندق 5 نجوم', '5-star hotel', 'Hôtel 5 étoiles'), room: t('غرفة ديلوكس', 'Deluxe room', 'Chambre Deluxe'), meals: t('إفطار', 'Breakfast', 'Petit-déjeuner') },
    ],
    transport: [
      t('سيارة خاصة لكم فقط في أيام الجولات', 'A private car for your party on tour days', 'Une voiture privée pour votre groupe les jours d’excursion'),
      t('حافلة مشتركة إلى الميناء للرحلات البحرية الاختيارية', 'Shared bus to the pier for optional sea trips', 'Bus partagé vers le port pour les excursions en mer facultatives'),
      t('الاستقبال والتوديع من وإلى المطار', 'Airport pickup and drop-off', 'Accueil et transfert depuis/vers l’aéroport'),
    ],
    includes: [
      t('الاستقبال والتوديع من وإلى المطار', 'Airport pickup and drop-off', 'Accueil et transfert depuis/vers l’aéroport'),
      t('سيارة خاصة بكم فقط', 'A private car for your party only', 'Une voiture privée pour votre groupe uniquement'),
      t('جولات سياحية يومية حسب البرنامج', 'Daily tours as per the program', 'Excursions quotidiennes selon le programme'),
      t('الإقامة مع وجبة إفطار بوفيه مفتوح', 'Accommodation with buffet breakfast', 'Hébergement avec petit-déjeuner buffet'),
      t('الوقود وكافة الضرائب', 'Fuel and all taxes', 'Carburant et toutes taxes'),
      t('فريق دعم عربي طوال الرحلة', 'Arabic-speaking support throughout', 'Accompagnement arabophone tout au long du voyage'),
      t('شريحتا إنترنت', 'Two internet SIM cards', 'Deux cartes SIM internet'),
    ],
    excludes: [...commonExcludes, ...thailandExtraExcludes],
    notes: [t('يُرجى قراءة الشروط والأحكام قبل تأكيد الحجز.', 'Please read the terms and conditions before confirming your booking.', 'Veuillez lire les conditions générales avant de confirmer votre réservation.')],
    price: unverifiedPrice,
    source: 'Client PDF “…9….pdf” (12 pages, Phuket)',
    flags: [
      { field: 'price', note: 'No price in source.' },
      { field: 'accommodation', note: 'Two named properties removed.' },
      { field: 'attraction-names', note: 'Day 3 water park is named in source (attraction brand, not a hotel). Rendered generically as “largest water park”.' },
    ],
  },

  /* ───────────────────── Thailand · Phuket + Bangkok 9 days ───────────────────── */
  {
    slug: 'phuket-bangkok-9-days',
    code: 'MD-TH-09B',
    status: 'published',
    destination: 'thailand',
    title: t('بوكيت وبانكوك — 9 أيام', 'Phuket & Bangkok — 9 days', 'Phuket et Bangkok — 9 jours'),
    summary: t(
      'ست ليالٍ على شواطئ بوكيت ثم ليلتان في بانكوك، مع رحلة طيران داخلية، وجولات الفيلة والمدينة المائية وحديقة سيرينات الوطنية وسيام باراجون.',
      'Six nights on Phuket’s beaches, then two in Bangkok via a domestic flight, with elephants, a water park, Sirinat National Park and Siam Paragon.',
      'Six nuits sur les plages de Phuket, puis deux à Bangkok via un vol intérieur, avec éléphants, parc aquatique, parc national de Sirinat et Siam Paragon.',
    ),
    days: 9,
    nights: 8,
    travellers: 2,
    styles: ['honeymoon', 'multi-city', 'islands', 'city'],
    route: [
      { city: t('بوكيت', 'Phuket', 'Phuket'), nights: 6 },
      { city: t('بانكوك', 'Bangkok', 'Bangkok'), nights: 2 },
    ],
    highlights: [
      t('طيران داخلي بوكيت ← بانكوك', 'Domestic flight Phuket → Bangkok', 'Vol intérieur Phuket → Bangkok'),
      t('حديقة سيرينات الوطنية', 'Sirinat National Park', 'Parc national de Sirinat'),
      t('أكبر مدينة مائية في بوكيت', 'Phuket’s largest water park', 'Le plus grand parc aquatique de Phuket'),
      t('سيام باراجون وسي لايف', 'Siam Paragon & Sea Life', 'Siam Paragon et Sea Life'),
    ],
    itinerary: [
      arrivalDay(t('بوكيت', 'Phuket', 'Phuket')),
      { day: 2, kind: 'tour', title: t('حديقة الفيلة والبلدة القديمة وحلبة الكارتينج', 'Elephant park, Old Town & go-karting', 'Parc aux éléphants, vieille ville et karting'), body: t('لقاء قريب مع الفيلة، ثم حلبة سباق الكارتينج، والتجول في البلدة القديمة.', 'Time with elephants, a go-kart track and a walk through the Old Town.', 'Rencontre avec les éléphants, circuit de karting et promenade dans la vieille ville.') },
      { day: 3, kind: 'free', title: t('يوم حر — جزر في في (اختياري)', 'Free day — Phi Phi Islands (optional)', 'Journée libre — îles Phi Phi (facultatif)'), body: t('يوم حر يمكن تخصيصه لرحلة بحرية إلى جزر في في.', 'A free day that can be spent on a sea trip to the Phi Phi Islands.', 'Une journée libre qui peut être consacrée à une excursion en mer vers les îles Phi Phi.'), optional: t('الرحلة البحرية تعتمد على شراء التذاكر، والانتقال إلى الميناء بحافلة مشتركة.', 'The sea trip depends on purchasing tickets; transfer to the pier is by shared bus.', 'L’excursion en mer dépend de l’achat des billets ; le transfert au port se fait en bus partagé.') },
      { day: 4, kind: 'tour', title: t('المدينة المائية', 'Water park', 'Parc aquatique'), body: t('نحو ثماني ساعات بين الزحاليق والألعاب المائية.', 'Around eight hours of slides and water rides.', 'Environ huit heures de toboggans et d’attractions aquatiques.') },
      { day: 5, kind: 'tour', title: t('حديقة سيرينات الوطنية', 'Sirinat National Park', 'Parc national de Sirinat'), body: t('شواطئ برية وغابات كثيفة ومسارات مشي، ومراقبة الطيور، ونزهة عائلية وسط الطبيعة.', 'Wild beaches, dense forest and walking trails, bird watching and a picnic in nature.', 'Plages sauvages, forêt dense et sentiers de randonnée, observation des oiseaux et pique-nique en pleine nature.') },
      { day: 6, kind: 'free', title: t('يوم حر بدون سيارة وسائق', 'Free day (no car)', 'Journée libre (sans voiture)'), body: t('الشواطئ والمولات والأسواق المحلية وأجواء باتونج الليلية.', 'Beaches, malls, local markets and an evening in Patong.', 'Plages, centres commerciaux, marchés locaux et soirée à Patong.') },
      { day: 7, kind: 'transfer', title: t('الطيران إلى بانكوك', 'Fly to Bangkok', 'Vol vers Bangkok'), body: t('بعد الإفطار، التوجه إلى مطار بوكيت لرحلة داخلية إلى بانكوك.', 'After breakfast, a domestic flight from Phuket to Bangkok.', 'Après le petit-déjeuner, vol intérieur de Phuket à Bangkok.') },
      { day: 8, kind: 'tour', title: t('سيام باراجون وسي لايف والتسوق', 'Siam Paragon, Sea Life & shopping', 'Siam Paragon, Sea Life et shopping'), body: t('جولة بالسيارة الخاصة إلى سيام باراجون وعالم سي لايف البحري، ثم التسوق في مركز إم بي كي.', 'By private car to Siam Paragon and the Sea Life aquarium, then shopping at MBK Center.', 'En voiture privée vers Siam Paragon et l’aquarium Sea Life, puis shopping au MBK Center.') },
      departureDay(9),
    ],
    accommodation: [
      { city: t('بوكيت', 'Phuket', 'Phuket'), nights: 6, category: t('فندق 5 نجوم', '5-star hotel', 'Hôtel 5 étoiles'), room: t('غرفة ديلوكس', 'Deluxe room', 'Chambre Deluxe'), meals: t('إفطار', 'Breakfast', 'Petit-déjeuner') },
      { city: t('بانكوك', 'Bangkok', 'Bangkok'), nights: 2, category: t('فندق 5 نجوم', '5-star hotel', 'Hôtel 5 étoiles'), room: t('غرفة سوبيريور بسرير كينج', 'Superior room, one king bed', 'Chambre Supérieure, lit king-size'), meals: t('إفطار', 'Breakfast', 'Petit-déjeuner') },
    ],
    transport: [
      t('سيارة خاصة لكم فقط في أيام الجولات', 'A private car for your party on tour days', 'Une voiture privée pour votre groupe les jours d’excursion'),
      t('رحلة طيران داخلي بوكيت ← بانكوك', 'Domestic flight Phuket → Bangkok', 'Vol intérieur Phuket → Bangkok'),
      t('الاستقبال والتوديع من وإلى المطار', 'Airport pickup and drop-off', 'Accueil et transfert depuis/vers l’aéroport'),
    ],
    includes: [
      t('الاستقبال والتوديع من وإلى المطار', 'Airport pickup and drop-off', 'Accueil et transfert depuis/vers l’aéroport'),
      t('سيارة خاصة بكم فقط', 'A private car for your party only', 'Une voiture privée pour votre groupe uniquement'),
      t('جولات سياحية يومية حسب البرنامج', 'Daily tours as per the program', 'Excursions quotidiennes selon le programme'),
      t('الإقامة مع وجبة إفطار بوفيه مفتوح', 'Accommodation with buffet breakfast', 'Hébergement avec petit-déjeuner buffet'),
      t('الوقود وكافة الضرائب', 'Fuel and all taxes', 'Carburant et toutes taxes'),
      t('فريق دعم عربي طوال الرحلة', 'Arabic-speaking support throughout', 'Accompagnement arabophone tout au long du voyage'),
      t('شريحتا إنترنت', 'Two internet SIM cards', 'Deux cartes SIM internet'),
      t('الطيران الداخلي', 'Domestic flight', 'Vol intérieur'),
    ],
    excludes: [
      ...commonExcludes,
      ...thailandExtraExcludes,
      t('ضريبة المدينة تُدفع مباشرة للفندق', 'City tax, paid directly to the hotel', 'Taxe de séjour, payée directement à l’hôtel'),
    ],
    notes: [t('يُرجى قراءة الشروط والأحكام قبل تأكيد الحجز.', 'Please read the terms and conditions before confirming your booking.', 'Veuillez lire les conditions générales avant de confirmer votre réservation.')],
    price: unverifiedPrice,
    source: 'Client PDF “…9…compressed.pdf” (12 pages, Phuket + Bangkok)',
    flags: [
      { field: 'title', note: 'Brief called this “Malaysia + Bangkok”. Source is PHUKET + BANGKOK (both Thailand).' },
      { field: 'price', note: 'No price in source. Preliminary 7,700 MYR (domestic flight + 20 kg baggage) might relate here or to MD-MY-11.' },
      { field: 'baggage', note: 'Baggage allowance not stated in source.' },
      { field: 'accommodation', note: 'Two named hotels removed.' },
    ],
  },
];

/** Client-mentioned preliminary prices that are not yet linked to a specific package. Admin only. */
export const pricingInbox: PricingInboxItem[] = [
  { id: 'pi-a', amount: 3500, currency: 'MYR', travellers: 2, description: '2 nights villa + 2 nights hotel, airport transfers, 3 tours', status: 'unassigned', assignedTo: null, source: 'Client brief — “Package information A”' },
  { id: 'pi-b', amount: 5000, currency: 'MYR', travellers: 2, description: 'Details not confirmed. Not a confirmed correction of A, and not a confirmed separate package.', status: 'unassigned', assignedTo: null, source: 'Client brief — “Another mentioned amount”' },
  { id: 'pi-c', amount: 7700, currency: 'MYR', travellers: 2, description: 'Domestic flight, 20 kg baggage per person, tours, airport transfers, hotels with breakfast', status: 'unassigned', assignedTo: null, source: 'Client brief — “Package information B”' },
];

/** Public projection: internal provenance (`source`) and review notes (`flags`) never leave the server. */
export const toPublic = (p: TravelPackage): TravelPackage => ({ ...p, source: '', flags: [] });

export const publishedPackages = () =>
  packages
    .filter((p) => p.status === 'published')
    .sort((a, b) => (a.destination === 'malaysia' ? -1 : 0) - (b.destination === 'malaysia' ? -1 : 0))
    .map(toPublic);

export const packageBySlug = (slug: string) => packages.find((p) => p.slug === slug);