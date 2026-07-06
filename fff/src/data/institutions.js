export const institutions = [
  {
    id: "1",
    name: "Cambridge International School Tashkent",
    type: "school",
    district: "Мирзо-Улугбекский",
    address: "ул. Сайрам, 22",
    coordinates: { lat: 41.332, lng: 69.314 },
    phone: "+998 71 200 00 11",
    website: "https://cambridge.uz",
    socials: { telegram: "@cambridge_uz", instagram: "@cambridge.tashkent" },
    hours: "Пн-Пт: 08:30 - 17:00",
    ageGroups: "Классы 1-11",
    language: "Английский, Русский",
    priceRange: 4500000,
    shortDescription: "Британская программа образования с международной сертификацией.",
    description: "Cambridge International School Tashkent предлагает обучение по Кембриджской программе. Мы готовим учеников к поступлению в лучшие университеты мира. У нас работают высококвалифицированные преподаватели, имеется современная инфраструктура, включая бассейн, спортивные залы и научные лаборатории.",
    features: ["Бассейн", "Охрана 24/7", "Трехразовое питание", "Развозка", "Носители языка"],
    gallery: [
      "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=800"
    ],
    reviews: [
      { id: "r1_1", author: "Азиза М.", rating: 5, text: "Отличная школа, ребенок в восторге от учителей. Английский подтянули очень быстро.", date: "2023-11-15T10:00:00Z", verified: true, source: "mock" },
      { id: "r1_2", author: "Тимур", rating: 4, text: "Хорошая инфраструктура, но дороговато. Однако знания дают качественные.", date: "2023-12-05T14:20:00Z", verified: false, source: "mock" },
      { id: "r1_3", author: "Камила", rating: 5, text: "Лучшая международная школа в городе. Питание тоже на высоте.", date: "2024-01-20T09:15:00Z", verified: true, source: "mock" }
    ]
  },
  {
    id: "2",
    name: "Wunderkind Kindergarten",
    type: "kindergarten",
    district: "Юнусабадский",
    address: "Юнусабад 4-й квартал, 12",
    coordinates: { lat: 41.365, lng: 69.288 },
    phone: "+998 90 123 45 67",
    website: "",
    socials: { instagram: "@wunderkind_kids" },
    hours: "Пн-Пт: 08:00 - 18:00",
    ageGroups: "1.5 - 7 лет",
    language: "Русский, Узбекский",
    priceRange: 2500000,
    shortDescription: "Развивающий детский сад с упором на творчество и логику.",
    description: "Детский сад Wunderkind предлагает уютную атмосферу, где каждый ребенок чувствует себя как дома. У нас небольшие группы до 15 человек, логопед, психолог, пятиразовое питание и ежедневные развивающие занятия. Мы готовим детей к школе в игровой форме.",
    features: ["Пятиразовое питание", "Логопед", "Психолог", "Видеонаблюдение", "Подготовка к школе"],
    gallery: [
      "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1587691592099-24045742c181?auto=format&fit=crop&q=80&w=800"
    ],
    reviews: [
      { id: "r2_1", author: "Дилноза", rating: 5, text: "Воспитатели просто чудесные! Ребенок идет в садик с удовольствием.", date: "2024-02-10T11:00:00Z", verified: true, source: "mock" },
      { id: "r2_2", author: "Руслан", rating: 5, text: "Очень чисто, вкусная еда. Жена довольна, дочка тоже.", date: "2024-03-01T16:45:00Z", verified: true, source: "mock" }
    ]
  },
  {
    id: "3",
    name: "Erudit School",
    type: "school",
    district: "Мирабадский",
    address: "ул. Нукусская, 89",
    coordinates: { lat: 41.295, lng: 69.278 },
    phone: "+998 71 255 33 44",
    website: "https://erudit.uz",
    socials: { telegram: "@erudit_school" },
    hours: "Пн-Пт: 08:30 - 16:30",
    ageGroups: "Классы 1-11",
    language: "Русский",
    priceRange: 3200000,
    shortDescription: "Школа с углубленным изучением математики и IT.",
    description: "Школа 'Эрудит' фокусируется на точных науках и раннем IT-образовании. Наши выпускники регулярно побеждают в республиканских олимпиадах. В школе внедрена современная STEM-лаборатория.",
    features: ["Углубленная математика", "Робототехника", "Охрана", "Спортивные секции"],
    gallery: [
      "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&q=80&w=800"
    ],
    reviews: [
      { id: "r3_1", author: "Искандер", rating: 4, text: "Сильная программа по математике. Нагрузка большая, но оно того стоит.", date: "2023-10-22T08:30:00Z", verified: true, source: "mock" },
      { id: "r3_2", author: "Оксана", rating: 3, text: "Еда могла бы быть лучше, но учителя золотые.", date: "2024-01-12T14:10:00Z", verified: false, source: "mock" }
    ]
  },
  {
    id: "4",
    name: "Happy Kids",
    type: "kindergarten",
    district: "Чиланзарский",
    address: "Чиланзар 3-й квартал, 45",
    coordinates: { lat: 41.282, lng: 69.215 },
    phone: "+998 97 777 88 99",
    website: "",
    socials: { instagram: "@happykids_uz" },
    hours: "Пн-Пт: 08:00 - 19:00",
    ageGroups: "2 - 7 лет",
    language: "Узбекский, Русский",
    priceRange: 1800000,
    shortDescription: "Билингвальный детский сад с продленкой.",
    description: "Детский сад, где дети растут в любви и заботе. Удобный график для работающих родителей (до 19:00). Проводятся занятия по музыке, танцам и английскому языку.",
    features: ["Продленка", "Хореография", "Музыка", "Видеонаблюдение онлайн"],
    gallery: [
      "https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&q=80&w=800"
    ],
    reviews: [
      { id: "r4_1", author: "Нигора", rating: 5, text: "Очень выручает, что сад работает до 19:00. Спасибо воспитателям!", date: "2024-03-15T18:00:00Z", verified: true, source: "mock" }
    ]
  },
  {
    id: "5",
    name: "International School of Tashkent (TIS)",
    type: "school",
    district: "Мирабадский",
    address: "ул. Сарыкульская, 38",
    coordinates: { lat: 41.288, lng: 69.281 },
    phone: "+998 71 291 25 25",
    website: "https://tashschool.org",
    socials: { instagram: "@tashkentschool" },
    hours: "Пн-Пт: 08:00 - 15:30",
    ageGroups: "Классы 1-12",
    language: "Английский",
    priceRange: 12000000,
    shortDescription: "Престижная международная школа с программой IB.",
    description: "TIS предлагает обучение по программе International Baccalaureate (IB) для детей экспатов и местных жителей. Школа с богатой историей, огромной зеленой территорией и международным составом преподавателей.",
    features: ["Программа IB", "Международные преподаватели", "Огромная территория", "Искусство и спорт"],
    gallery: [
      "https://images.unsplash.com/photo-1522661067900-ab829854a57f?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1498075702571-ecb018f3752d?auto=format&fit=crop&q=80&w=800"
    ],
    reviews: [
      { id: "r5_1", author: "John D.", rating: 5, text: "The best international school in Uzbekistan. A true global community.", date: "2023-09-01T10:00:00Z", verified: true, source: "mock" },
      { id: "r5_2", author: "Alisher", rating: 5, text: "Фантастическая инфраструктура, но цена кусается. Для тех, кто планирует отправлять детей за границу.", date: "2024-02-28T09:15:00Z", verified: true, source: "mock" }
    ]
  },
  {
    id: "6",
    name: "Next Gen Kindergarten",
    type: "kindergarten",
    district: "Яккасарайский",
    address: "ул. Шота Руставели, 55",
    coordinates: { lat: 41.279, lng: 69.255 },
    phone: "+998 90 999 11 22",
    website: "",
    socials: { instagram: "@nextgen_kids" },
    hours: "Пн-Пт: 08:30 - 18:30",
    ageGroups: "2 - 7 лет",
    language: "Русский, Английский",
    priceRange: 3000000,
    shortDescription: "Современный садик с акцентом на эмоциональный интеллект.",
    description: "Мы развиваем в детях эмоциональный интеллект (EQ), креативность и навыки коммуникации. У нас нет скучных занятий — только интерактивные игры, проекты и много свежего воздуха на обустроенной площадке.",
    features: ["Развитие EQ", "Новое здание", "Английский с носителем", "Эко-питание"],
    gallery: [
      "https://images.unsplash.com/photo-1564429238817-393bd4286b2d?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1588075592446-265fd1e6e76f?auto=format&fit=crop&q=80&w=800"
    ],
    reviews: [
      { id: "r6_1", author: "Зарина", rating: 5, text: "Интерьер просто вау! Дети в восторге от игрушек и воспитателей.", date: "2024-04-05T12:00:00Z", verified: true, source: "mock" }
    ]
  },
  {
    id: "7",
    name: "Al-Xorazmiy IT School",
    type: "school",
    district: "Яшнабадский",
    address: "Массив Тузель-2, 14",
    coordinates: { lat: 41.291, lng: 69.345 },
    phone: "+998 71 280 44 55",
    website: "https://alxorazmiy.uz",
    socials: { telegram: "@alxorazmiy_school" },
    hours: "Пн-Сб: 08:00 - 16:00",
    ageGroups: "Классы 5-11",
    language: "Узбекский, Русский",
    priceRange: 2000000,
    shortDescription: "Специализированная IT-школа для одаренных детей.",
    description: "Школа создана для подготовки будущих специалистов в сфере информационных технологий. Усиленная программа по математике, физике и информатике. Школа оснащена мощными компьютерами и лабораториями робототехники.",
    features: ["Программирование", "Математический уклон", "Лаборатории", "Развозка"],
    gallery: [
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=800"
    ],
    reviews: [
      { id: "r7_1", author: "Улугбек", rating: 4, text: "Отличная база для тех, кто хочет в IT. Принимают не всех, нужно сдавать экзамены.", date: "2023-11-20T15:30:00Z", verified: true, source: "mock" }
    ]
  },
  {
    id: "8",
    name: "Smart Kids Academy",
    type: "kindergarten",
    district: "Шайхантахурский",
    address: "ул. Навои, 33",
    coordinates: { lat: 41.320, lng: 69.255 },
    phone: "+998 90 333 22 11",
    website: "https://smartkids.uz",
    socials: { instagram: "@smartkids.uz" },
    hours: "Пн-Пт: 08:00 - 18:00",
    ageGroups: "2 - 6 лет",
    language: "Русский, Английский",
    priceRange: 2800000,
    shortDescription: "Садик с акцентом на раннее интеллектуальное развитие.",
    description: "Smart Kids Academy предлагает программу, направленную на раннее развитие. Ментальная арифметика, шахматы, творческие мастер-классы и много другое. Безопасная территория и сбалансированное питание.",
    features: ["Шахматы", "Ментальная арифметика", "Видеонаблюдение", "Творчество"],
    gallery: [
      "https://images.unsplash.com/photo-1587691592099-24045742c181?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800"
    ],
    reviews: [
      { id: "r8_1", author: "Мадина", rating: 5, text: "Сын в 5 лет уже решает задачки. Спасибо воспитателям за труд!", date: "2024-01-05T10:00:00Z", verified: true, source: "mock" }
    ]
  },
  {
    id: "9",
    name: "VOSIQ International School",
    type: "school",
    district: "Учтепинский",
    address: "Учтепа, 24 квартал, 15",
    coordinates: { lat: 41.285, lng: 69.175 },
    phone: "+998 71 207 00 88",
    website: "https://vosiq.uz",
    socials: { instagram: "@vosiq_school" },
    hours: "Пн-Пт: 08:30 - 17:00",
    ageGroups: "Классы 1-11",
    language: "Русский, Узбекский, Английский",
    priceRange: 3800000,
    shortDescription: "Международная школа и детский сад с комплексным подходом.",
    description: "Комплекс VOSIQ включает в себя детский сад и школу. Мы сотрудничаем с ведущими зарубежными образовательными центрами. В школе есть большой бассейн, спортивные залы и современные учебные кабинеты.",
    features: ["Бассейн", "Спортивный комплекс", "Корейский язык", "Международные сертификаты"],
    gallery: [
      "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=800"
    ],
    reviews: [
      { id: "r9_1", author: "Феруза", rating: 4, text: "Школа огромная, много возможностей. Ребенок ходит на тхэквондо и плавание.", date: "2023-12-12T14:30:00Z", verified: true, source: "mock" }
    ]
  },
  {
    id: "10",
    name: "Sunlight Kids",
    type: "kindergarten",
    district: "Алмазарский",
    address: "ул. Каракамыш, 2/4",
    coordinates: { lat: 41.360, lng: 69.215 },
    phone: "+998 94 444 55 66",
    website: "",
    socials: { telegram: "@sunlight_kids" },
    hours: "Пн-Пт: 08:00 - 18:30",
    ageGroups: "1.5 - 7 лет",
    language: "Русский",
    priceRange: 2100000,
    shortDescription: "Уютный домашний детский сад с индивидуальным подходом.",
    description: "Sunlight Kids - это место, где царит любовь и забота. Маленькие группы (до 12 человек), домашнее питание, ежедневные прогулки и развивающие занятия.",
    features: ["Маленькие группы", "Домашнее питание", "Логопед"],
    gallery: [
      "https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&q=80&w=800"
    ],
    reviews: [
      { id: "r10_1", author: "Елена", rating: 5, text: "Очень душевный садик. Воспитатели как вторые мамы.", date: "2024-02-20T09:00:00Z", verified: true, source: "mock" }
    ]
  },
  {
    id: "11",
    name: "Leader School",
    type: "school",
    district: "Юнусабадский",
    address: "Юнусабад 13-й квартал, 55",
    coordinates: { lat: 41.370, lng: 69.295 },
    phone: "+998 71 222 11 33",
    website: "",
    socials: { instagram: "@leader_school_uz" },
    hours: "Пн-Пт: 08:30 - 17:30",
    ageGroups: "Классы 1-11",
    language: "Русский, Узбекский",
    priceRange: 3500000,
    shortDescription: "Школа развития лидерских качеств и проектного мышления.",
    description: "Мы учим детей не только предметным знаниям, но и умению работать в команде, защищать свои проекты и мыслить критически. В школе работает клуб дебатов и бизнес-инкубатор для старшеклассников.",
    features: ["Клуб дебатов", "Проектное обучение", "Бизнес-инкубатор", "Трехразовое питание"],
    gallery: [
      "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&q=80&w=800"
    ],
    reviews: [
      { id: "r11_1", author: "Санжар", rating: 5, text: "Отличный подход к обучению. Сын стал гораздо увереннее в себе.", date: "2023-11-05T11:20:00Z", verified: true, source: "mock" }
    ]
  },
  {
    id: "12",
    name: "Montessori Kids",
    type: "kindergarten",
    district: "Мирзо-Улугбекский",
    address: "ул. Паркентская, 110",
    coordinates: { lat: 41.315, lng: 69.330 },
    phone: "+998 90 555 66 77",
    website: "https://montessori.uz",
    socials: { instagram: "@montessori_tashkent" },
    hours: "Пн-Пт: 08:30 - 18:00",
    ageGroups: "3 - 6 лет",
    language: "Русский, Английский",
    priceRange: 4000000,
    shortDescription: "Единственный лицензированный Монтессори-сад в районе.",
    description: "В нашем саду дети развиваются в специально подготовленной Монтессори-среде. Мы уважаем выбор каждого ребенка и помогаем ему раскрыть свой потенциал в собственном темпе.",
    features: ["Система Монтессори", "Свобода выбора", "Эко-игрушки", "Иностранные педагоги"],
    gallery: [
      "https://images.unsplash.com/photo-1588075592446-265fd1e6e76f?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800"
    ],
    reviews: [
      { id: "r12_1", author: "Юлия", rating: 5, text: "Ребенок сам одевается, убирает за собой и с радостью делает задания. Метод работает!", date: "2024-03-22T16:00:00Z", verified: true, source: "mock" }
    ]
  },
  {
    id: "13",
    name: "Art & Music School",
    type: "school",
    district: "Яккасарайский",
    address: "ул. Бобура, 40",
    coordinates: { lat: 41.285, lng: 69.245 },
    phone: "+998 71 250 88 99",
    website: "",
    socials: { telegram: "@artmusic_school" },
    hours: "Пн-Пт: 08:30 - 16:30",
    ageGroups: "Классы 1-9",
    language: "Русский",
    priceRange: 2800000,
    shortDescription: "Общеобразовательная школа с художественно-музыкальным уклоном.",
    description: "Вместе с базовой школьной программой дети углубленно изучают живопись, музыку, театральное искусство. Идеально для творческих детей.",
    features: ["Арт-студия", "Музыкальные классы", "Театр", "Выставки учеников"],
    gallery: [
      "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&q=80&w=800"
    ],
    reviews: [
      { id: "r13_1", author: "Лайло", rating: 4, text: "Дочь обожает уроки рисования. Но по математике слабовато.", date: "2023-12-10T09:45:00Z", verified: false, source: "mock" }
    ]
  },
  {
    id: "14",
    name: "Olympic Kids",
    type: "kindergarten",
    district: "Сергелийский",
    address: "Сергели 5-й квартал, 22",
    coordinates: { lat: 41.220, lng: 69.200 },
    phone: "+998 99 111 22 33",
    website: "",
    socials: { instagram: "@olymp_kids" },
    hours: "Пн-Пт: 08:00 - 18:30",
    ageGroups: "2 - 7 лет",
    language: "Узбекский, Русский",
    priceRange: 1500000,
    shortDescription: "Садик со спортивным уклоном для будущих чемпионов.",
    description: "Большая территория с детскими спортивными площадками, бассейном и залом для гимнастики. Ежедневные тренировки адаптированы под возраст детей.",
    features: ["Спортивный уклон", "Бассейн", "Гимнастика", "Большая территория"],
    gallery: [
      "https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&q=80&w=800"
    ],
    reviews: [
      { id: "r14_1", author: "Рустам", rating: 5, text: "Сын стал намного крепче, перестал болеть. Отличный садик!", date: "2024-04-01T15:10:00Z", verified: true, source: "mock" }
    ]
  },
  {
    id: "15",
    name: "Oxford International School",
    type: "school",
    district: "Шайхантахурский",
    address: "ул. Абая, 14",
    coordinates: { lat: 41.315, lng: 69.260 },
    phone: "+998 71 244 55 66",
    website: "https://oxford.uz",
    socials: { instagram: "@oxford_tashkent" },
    hours: "Пн-Пт: 08:00 - 17:00",
    ageGroups: "Классы 1-11",
    language: "Английский",
    priceRange: 5000000,
    shortDescription: "Передовая школа с британской системой обучения.",
    description: "Мы предоставляем премиальное образование по британским стандартам. Современный кампус, носители языка, лаборатории, робототехника и 3D-моделирование.",
    features: ["Британская программа", "Носители языка", "Робототехника", "Спортивный комплекс"],
    gallery: [
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&q=80&w=800"
    ],
    reviews: [
      { id: "r15_1", author: "Шерзод", rating: 5, text: "Уровень образования действительно высокий. Но стоит недешево.", date: "2023-10-15T12:00:00Z", verified: true, source: "mock" },
      { id: "r15_2", author: "Анна", rating: 5, text: "Ребенок с удовольствием идет в школу каждый день.", date: "2024-01-25T08:30:00Z", verified: true, source: "mock" }
    ]
  }
];
