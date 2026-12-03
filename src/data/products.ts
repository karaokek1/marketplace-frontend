import { Product } from '../types';

export const PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    title: 'Смартфон Apple iPhone 16 Pro 256GB Natural Titanium',
    brand: 'Apple',
    categorySlug: 'smartphones-electronics',
    categoryName: 'Смартфони та електроніка',
    subcategoryName: 'Смартфони',
    price: 54999,
    oldPrice: 58999,
    rating: 4.9,
    reviewsCount: 142,
    inStock: true,
    stockCount: 18,
    badge: 'Хіт',
    isPopular: true,
    isRecommended: true,
    images: [
      'https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=900&q=80'
    ],
    shortDescription: 'Титановий корпус Grade 5, дисплей Super Retina XDR 6.3" 120 Гц, процесор A18 Pro та система камер Pro 48 Мп.',
    description: 'Apple iPhone 16 Pro поєднує надміцний титановий корпус із новітнім чипом A18 Pro, створеним для максимальної продуктивності, мобільного геймінгу та професійної зйомки відео у форматі 4K 120 кадрів/с. Нова кнопка Camera Control надає миттєвий доступ до налаштувань зуму та експозиції.',
    specs: [
      { label: 'Діагональ екрана', value: '6.3" OLED Super Retina XDR' },
      { label: 'Процесор', value: 'Apple A18 Pro (3 нм)' },
      { label: 'Вбудована пам’ять', value: '256 ГБ' },
      { label: 'Основна камера', value: '48 Мп + 48 Мп + 12 Мп (5x оптичний зум)' },
      { label: 'Захист корпусу', value: 'IP68, титанова рамка' },
      { label: 'Роз’єм', value: 'USB Type-C (USB 3)' }
    ],
    seller: {
      id: 'sel-1',
      name: 'VEXA Official Store',
      rating: 4.95,
      reviewsCount: 3420,
      responseTime: 'до 15 хв',
      verified: true
    },
    reviews: [
      {
        id: 'rev-101',
        author: 'Олександр К.',
        rating: 5,
        date: '14 листопада 2026',
        comment: 'Неймовірна автономність і камера. Титановий колір виглядає дуже стримано та преміально.',
        pros: 'Екран 120 Гц, швидкість роботи, оптичний зум 5x',
        cons: 'Не виявлено'
      },
      {
        id: 'rev-102',
        author: 'Ірина Мельник',
        rating: 5,
        date: '09 листопада 2026',
        comment: 'Швидка доставка за 1 день. Оригінальний телефон з офіційною гарантією.',
        pros: 'Оригінал, чудова ергономіка'
      }
    ]
  },
  {
    id: 'prod-2',
    title: 'Ноутбук Apple MacBook Air 13.6" M3 16GB/512GB Space Gray',
    brand: 'Apple',
    categorySlug: 'laptops-computers',
    categoryName: 'Ноутбуки та комп’ютери',
    subcategoryName: 'Ноутбуки',
    price: 59499,
    oldPrice: 63999,
    rating: 4.9,
    reviewsCount: 98,
    inStock: true,
    stockCount: 11,
    badge: 'Топ вибір',
    isPopular: true,
    isRecommended: true,
    images: [
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=80'
    ],
    shortDescription: 'Надтонкий алюмінієвий ультрабук з чипом Apple M3, 16 ГБ об’єднаної пам’яті та до 18 годин автономної роботи.',
    description: 'MacBook Air на базі чипа M3 забезпечує блискавичну роботу у професійних програмах, монтажі відео та багатозадачності без жодного шуму, адже корпус не має вентиляторів. Вага всього 1.24 кг дозволяє брати його всюди.',
    specs: [
      { label: 'Екран', value: '13.6" Liquid Retina (2560x1664)' },
      { label: 'Процесор', value: 'Apple M3 (8 ядер CPU / 10 ядер GPU)' },
      { label: 'Оперативна пам’ять', value: '16 ГБ' },
      { label: 'Накопичувач SSD', value: '512 ГБ' },
      { label: 'Автономність', value: 'До 18 годин' },
      { label: 'Вага', value: '1.24 кг' }
    ],
    seller: {
      id: 'sel-1',
      name: 'VEXA Official Store',
      rating: 4.95,
      reviewsCount: 3420,
      responseTime: 'до 15 хв',
      verified: true
    },
    reviews: [
      {
        id: 'rev-201',
        author: 'Дмитро Савченко',
        rating: 5,
        date: '19 листопада 2026',
        comment: 'Ідеальний для розробки та поїздок. Батарея тримає повний робочий день із запасом.',
        pros: 'Тихий, легкий, 16 ГБ ОЗП у базі'
      }
    ]
  },
  {
    id: 'prod-3',
    title: 'Бездротові навушники Sony WH-1000XM5 Black',
    brand: 'Sony',
    categorySlug: 'smartphones-electronics',
    categoryName: 'Смартфони та електроніка',
    subcategoryName: 'Навушники та аудіо',
    price: 13499,
    oldPrice: 15999,
    rating: 4.8,
    reviewsCount: 215,
    inStock: true,
    stockCount: 27,
    badge: 'Знижка',
    isPopular: true,
    isRecommended: false,
    images: [
      'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80'
    ],
    shortDescription: 'Флагманські повнорозмірні навушники з еталонним активним шумозаглушенням (ANC), кодеком LDAC та 30 годинами роботи.',
    description: 'Sony WH-1000XM5 оснащені двома процесорами та вісьмома мікрофонами для інтелектуального приглушення зовнішніх шумів у транспорті, офісі чи літаку. Підтримують одночасне підключення до двох пристроїв (Multipoint).',
    specs: [
      { label: 'Тип конструкції', value: 'Повнорозмірні закриті' },
      { label: 'Шумозаглушення', value: 'Активне (ANC) з 8 мікрофонами' },
      { label: 'Кодеки Bluetooth', value: 'LDAC, AAC, SBC' },
      { label: 'Час роботи', value: 'До 30 годин з ANC' },
      { label: 'Вага', value: '250 г' }
    ],
    seller: {
      id: 'sel-2',
      name: 'AudioPro Ukraine',
      rating: 4.88,
      reviewsCount: 1120,
      responseTime: 'до 30 хв',
      verified: true
    },
    reviews: [
      {
        id: 'rev-301',
        author: 'Марія Ковальчук',
        rating: 5,
        date: '10 листопада 2026',
        comment: 'Шумодав просто магія — у метро чути лише музику. Дуже м’які амбушури.',
        pros: 'Звук, ANC, легка вага'
      }
    ]
  },
  {
    id: 'prod-4',
    title: 'Смартфон Samsung Galaxy S24 Ultra 12/512GB Titanium Black',
    brand: 'Samsung',
    categorySlug: 'smartphones-electronics',
    categoryName: 'Смартфони та електроніка',
    subcategoryName: 'Смартфони',
    price: 49999,
    oldPrice: 54999,
    rating: 4.9,
    reviewsCount: 184,
    inStock: true,
    stockCount: 9,
    badge: 'Хіт',
    isPopular: true,
    isRecommended: true,
    images: [
      'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1585060544812-6b45742d762f?auto=format&fit=crop&w=900&q=80'
    ],
    shortDescription: 'Екран Dynamic AMOLED 2X 6.8" з антивідблисковим склом, стилус S Pen, камера 200 Мп та процесор Snapdragon 8 Gen 3.',
    description: 'Galaxy S24 Ultra відкриває нову еру мобільної продуктивності з інтегрованим стилусом S Pen, плоским дисплеєм з рекордною яскравістю 2600 ніт та функціями Galaxy AI для миттєвого перекладу та обробки фото.',
    specs: [
      { label: 'Діагональ екрана', value: '6.8" Dynamic AMOLED 2X (3120x1440)' },
      { label: 'Процесор', value: 'Qualcomm Snapdragon 8 Gen 3 for Galaxy' },
      { label: 'Пам’ять', value: '12 ГБ ОЗП / 512 ГБ ПЗП' },
      { label: 'Камера', value: '200 Мп + 50 Мп + 12 Мп + 10 Мп' },
      { label: 'Акумулятор', value: '5000 мА·год, швидка зарядка 45 Вт' }
    ],
    seller: {
      id: 'sel-1',
      name: 'VEXA Official Store',
      rating: 4.95,
      reviewsCount: 3420,
      responseTime: 'до 15 хв',
      verified: true
    },
    reviews: []
  },
  {
    id: 'prod-5',
    title: 'Ігрова консоль Sony PlayStation 5 Slim 1TB (Дискова версія)',
    brand: 'Sony',
    categorySlug: 'gaming',
    categoryName: 'Ігри та консолі',
    subcategoryName: 'Ігрові приставки',
    price: 22999,
    oldPrice: 24999,
    rating: 4.9,
    reviewsCount: 310,
    inStock: true,
    stockCount: 15,
    badge: 'Хіт',
    isPopular: true,
    isRecommended: true,
    images: [
      'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1622297845775-5ff3fef71d13?auto=format&fit=crop&w=900&q=80'
    ],
    shortDescription: 'Оновлена компактна версія PS5 зі швидкісним SSD на 1 ТБ, трасуванням променів, 4K 120 Гц та геймпадом DualSense.',
    description: 'PlayStation 5 Slim пропонує всю потужність нового покоління ігор у тоншому корпусі зі збільшеним сховищем на 1 ТБ. Тактильна віддача та адаптивні тригери контролера DualSense занурюють у кожен ігровий момент.',
    specs: [
      { label: 'Накопичувач', value: '1 ТБ надшвидкий SSD' },
      { label: 'Роздільна здатність', value: 'До 4K при 120 Гц, підтримка HDR' },
      { label: 'Привід', value: 'Ultra HD Blu-ray' },
      { label: 'Комплектація', value: 'Консоль, геймпад DualSense, кабелі HDMI/USB' }
    ],
    seller: {
      id: 'sel-3',
      name: 'GameZone UA',
      rating: 4.91,
      reviewsCount: 890,
      responseTime: 'до 20 хв',
      verified: true
    },
    reviews: [
      {
        id: 'rev-501',
        author: 'Артем Бондаренко',
        rating: 5,
        date: '02 листопада 2026',
        comment: 'Працює дуже тихо, ігри завантажуються за лічені секунди.',
        pros: '1 ТБ пам’яті, компактніша за першу ревізію'
      }
    ]
  },
  {
    id: 'prod-6',
    title: 'Кросівки чоловічі Nike Air Max 270 Black/Anthracite',
    brand: 'Nike',
    categorySlug: 'clothes-shoes',
    categoryName: 'Одяг та взуття',
    subcategoryName: 'Взуття',
    price: 5499,
    oldPrice: 6799,
    rating: 4.7,
    reviewsCount: 76,
    inStock: true,
    stockCount: 34,
    badge: 'Знижка',
    isPopular: false,
    isRecommended: true,
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=900&q=80'
    ],
    shortDescription: 'Легкі повсякденні кросівки з великою повітряною вставкою Max Air 270 та дихаючим текстильним верхом.',
    description: 'Nike Air Max 270 створені для щоденного комфорту в місті. Вставка Max Air висотою 32 мм забезпечує м’яку амортизацію при кожному кроці, а еластична внутрішня конструкція щільно фіксує стопу.',
    specs: [
      { label: 'Матеріал верху', value: 'Дихаючий сітчастий текстиль' },
      { label: 'Підошва', value: 'Піноматеріал + балон Max Air 270' },
      { label: 'Сезон', value: 'Весна / Літо / Осінь' },
      { label: 'Доступні розміри', value: '40, 41, 42, 43, 44, 45' }
    ],
    seller: {
      id: 'sel-4',
      name: 'UrbanStep Store',
      rating: 4.82,
      reviewsCount: 640,
      responseTime: 'до 40 хв',
      verified: true
    },
    reviews: []
  },
  {
    id: 'prod-7',
    title: 'Кавомашина автоматична DeLonghi Magnifica Evo ECAM290.81.TB',
    brand: 'DeLonghi',
    categorySlug: 'home-appliances',
    categoryName: 'Побутова техніка',
    subcategoryName: 'Техніка для кухні',
    price: 21499,
    oldPrice: 25999,
    rating: 4.9,
    reviewsCount: 163,
    inStock: true,
    stockCount: 8,
    badge: 'Топ вибір',
    isPopular: true,
    isRecommended: true,
    images: [
      'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80'
    ],
    shortDescription: 'Автоматична кавомашина з системою LatteCrema Hot, вбудованою кавомолкою на 13 ступенів помелу та 7 рецептами в один дотик.',
    description: 'DeLonghi Magnifica Evo готує еспресо, американо, капучино та лате макіато зі свіжозмелених зерен одним натисканням на сенсорну панель. Автоматичне очищення молочного глечика парою економить час щодня.',
    specs: [
      { label: 'Тиск помпи', value: '15 бар' },
      { label: 'Капучинатор', value: 'Автоматичний LatteCrema Hot' },
      { label: 'Тип кави', value: 'Зернова та мелена' },
      { label: 'Об’єм резервуара для води', value: '1.8 л' },
      { label: 'Потужність', value: '1450 Вт' }
    ],
    seller: {
      id: 'sel-5',
      name: 'HomeTech Expert',
      rating: 4.93,
      reviewsCount: 1540,
      responseTime: 'до 25 хв',
      verified: true
    },
    reviews: []
  },
  {
    id: 'prod-8',
    title: 'Ігровий ноутбук ASUS ROG Strix G16 (2025) RTX 4070 / i7-14650HX',
    brand: 'ASUS',
    categorySlug: 'laptops-computers',
    categoryName: 'Ноутбуки та комп’ютери',
    subcategoryName: 'Ноутбуки',
    price: 68999,
    oldPrice: 74999,
    rating: 4.8,
    reviewsCount: 54,
    inStock: true,
    stockCount: 5,
    badge: 'Новинка',
    isPopular: false,
    isRecommended: true,
    images: [
      'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&w=900&q=80'
    ],
    shortDescription: '16-дюймовий екран FHD+ 165 Гц, процесор Intel Core i7-14650HX, відеокарта NVIDIA GeForce RTX 4070 8 ГБ та 32 ГБ DDR5.',
    description: 'ASUS ROG Strix G16 створений для кіберспорту та важких 3D-задач. Система охолодження Tri-Fan із рідким металом Conductonaut Extreme стабільно утримує високі частоти під тривалим навантаженням.',
    specs: [
      { label: 'Дисплей', value: '16" IPS 1920x1200, 165 Гц, 100% sRGB' },
      { label: 'Процесор', value: 'Intel Core i7-14650HX (16 ядер)' },
      { label: 'Відеокарта', value: 'NVIDIA GeForce RTX 4070 8 ГБ (140 Вт)' },
      { label: 'ОЗП / SSD', value: '32 ГБ DDR5 / 1 ТБ NVMe PCIe 4.0' }
    ],
    seller: {
      id: 'sel-3',
      name: 'GameZone UA',
      rating: 4.91,
      reviewsCount: 890,
      responseTime: 'до 20 хв',
      verified: true
    },
    reviews: []
  },
  {
    id: 'prod-9',
    title: 'Міський рюкзак для ноутбука 16" Thule Subterra 2 27L Black',
    brand: 'Thule',
    categorySlug: 'accessories-watches',
    categoryName: 'Аксесуари та рюкзаки',
    subcategoryName: 'Рюкзаки та сумки',
    price: 6299,
    rating: 4.9,
    reviewsCount: 41,
    inStock: true,
    stockCount: 19,
    badge: 'Новинка',
    isPopular: false,
    isRecommended: true,
    images: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1581605405669-fcdf81165afa?auto=format&fit=crop&w=900&q=80'
    ],
    shortDescription: 'Водовідштовхувальний рюкзак преміумкласу із захищеним відділенням SafeEdge для ноутбука до 16" та органайзером для кабелів.',
    description: 'Thule Subterra 2 об’ємом 27 літрів поєднує мінімалістичний міський стиль і продуману ергономіку. Має приховану кишеню на спинці для документів та ремінь для кріплення на ручку валізи.',
    specs: [
      { label: 'Об’єм', value: '27 л' },
      { label: 'Відділення для ноутбука', value: 'До 16 дюймів (з м’якою підкладкою)' },
      { label: 'Матеріал', value: 'Нейлон 800D з водовідштовхувальним просоченням' },
      { label: 'Вага', value: '0.95 кг' }
    ],
    seller: {
      id: 'sel-4',
      name: 'UrbanStep Store',
      rating: 4.82,
      reviewsCount: 640,
      responseTime: 'до 40 хв',
      verified: true
    },
    reviews: []
  },
  {
    id: 'prod-10',
    title: 'Робот-пилосос Roborock Qrevo S з док-станцією самоочищення',
    brand: 'Roborock',
    categorySlug: 'home-appliances',
    categoryName: 'Побутова техніка',
    subcategoryName: 'Догляд за домом',
    price: 27999,
    oldPrice: 31999,
    rating: 4.9,
    reviewsCount: 89,
    inStock: true,
    stockCount: 7,
    badge: 'Хіт',
    isPopular: true,
    isRecommended: false,
    images: [
      'https://images.unsplash.com/photo-1558317374-067fb5f30001?auto=format&fit=crop&w=900&q=80'
    ],
    shortDescription: 'Сила всмоктування 7000 Па, обертові диски для вологого прибирання, лідар PreciSense та станція миття і сушіння мопів.',
    description: 'Roborock Qrevo S повністю автоматизує прибирання: станція самостійно вивантажує сміття у мішок, промиває серветки чистою водою та сушить їх теплим повітрям. При заїзді на килим мопи піднімаються на 10 мм.',
    specs: [
      { label: 'Потужність всмоктування', value: '7000 Па' },
      { label: 'Навігація', value: 'LiDAR PreciSense + розпізнавання перешкод' },
      { label: 'Функції станції', value: 'Вивантаження пилу, прання та сушіння мопів' },
      { label: 'Час роботи', value: 'До 180 хв' }
    ],
    seller: {
      id: 'sel-5',
      name: 'HomeTech Expert',
      rating: 4.93,
      reviewsCount: 1540,
      responseTime: 'до 25 хв',
      verified: true
    },
    reviews: []
  },
  {
    id: 'prod-11',
    title: 'Смарт-годинник Apple Watch Series 10 GPS 46mm Jet Black',
    brand: 'Apple',
    categorySlug: 'smartphones-electronics',
    categoryName: 'Смартфони та електроніка',
    subcategoryName: 'Смарт-годинники та гаджети',
    price: 19499,
    oldPrice: 20999,
    rating: 4.8,
    reviewsCount: 64,
    inStock: true,
    stockCount: 14,
    badge: 'Новинка',
    isPopular: false,
    isRecommended: true,
    images: [
      'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=900&q=80'
    ],
    shortDescription: 'Найтонший корпус в історії Apple Watch, ширококутний OLED-дисплей, ЕКГ, моніторинг сну та швидка зарядка до 80% за 30 хв.',
    description: 'Apple Watch Series 10 отримав збільшений дисплей із кращою читабельністю під кутом, новий датчик температури води та глибиномір для плавання.',
    specs: [
      { label: 'Розмір корпусу', value: '46 мм (алюміній Jet Black)' },
      { label: 'Дисплей', value: 'Always-On Retina LTPO3 OLED' },
      { label: 'Водонепроникність', value: 'WR50 (плавання до 50 м)' },
      { label: 'Датчики', value: 'Пульс, ЕКГ, SpO2, температура, глибиномір' }
    ],
    seller: {
      id: 'sel-1',
      name: 'VEXA Official Store',
      rating: 4.95,
      reviewsCount: 3420,
      responseTime: 'до 15 хв',
      verified: true
    },
    reviews: []
  },
  {
    id: 'prod-12',
    title: 'Куртка-парка утеплена The North Face McMurdo Parka Black',
    brand: 'The North Face',
    categorySlug: 'clothes-shoes',
    categoryName: 'Одяг та взуття',
    subcategoryName: 'Чоловічий одяг',
    price: 14999,
    oldPrice: 17999,
    rating: 4.9,
    reviewsCount: 38,
    inStock: true,
    stockCount: 6,
    badge: 'Знижка',
    isPopular: false,
    isRecommended: false,
    images: [
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=80'
    ],
    shortDescription: 'Мембранна зимова парка DryVent 2L з натуральним гусячим пухом 600 fill для захисту від вітру, снігу та морозу до -25°C.',
    description: 'Легендарна парка McMurdo поєднує водонепроникну мембрану DryVent із сертифікованим пуховим утеплювачем RDS. Знімне штучне хутро на капюшоні та 7 функціональних кишень.',
    specs: [
      { label: 'Мембрана', value: 'DryVent™ 2L (водонепроникна та дихаюча)' },
      { label: 'Утеплювач', value: 'Гусячий пух 600 Fill (RDS)' },
      { label: 'Температурний режим', value: 'До -25 °C' },
      { label: 'Розміри', value: 'S, M, L, XL' }
    ],
    seller: {
      id: 'sel-4',
      name: 'UrbanStep Store',
      rating: 4.82,
      reviewsCount: 640,
      responseTime: 'до 40 хв',
      verified: true
    },
    reviews: []
  },
  {
    id: 'prod-13',
    title: 'Фен-стайлер Dyson Supersonic HD07 Prussian Blue/Rich Copper',
    brand: 'Dyson',
    categorySlug: 'beauty-health',
    categoryName: 'Краса та здоров’я',
    subcategoryName: 'Догляд за волоссям',
    price: 18499,
    oldPrice: 20499,
    rating: 4.9,
    reviewsCount: 129,
    inStock: true,
    stockCount: 12,
    badge: 'Хіт',
    isPopular: true,
    isRecommended: true,
    images: [
      'https://images.unsplash.com/photo-1522338140262-f46f5913618a?auto=format&fit=crop&w=900&q=80'
    ],
    shortDescription: 'Інтелектуальний контроль температури 40 разів на секунду для захисту волосся від перегріву, 5 магнітних насадок у комплекті.',
    description: 'Двигун Dyson V9 із цифровим керуванням обертається зі швидкістю до 110 000 об/хв, створюючи потужний контрольований потік повітря для швидкого сушіння без пошкодження структури волосся.',
    specs: [
      { label: 'Потужність', value: '1600 Вт' },
      { label: 'Кількість насадок', value: '5 магнітних насадок (включно з Flyaway)' },
      { label: 'Режими температури', value: '4 рівні (100°C, 80°C, 60°C, холодний обдув)' },
      { label: 'Довжина кабелю', value: '2.8 м' }
    ],
    seller: {
      id: 'sel-1',
      name: 'VEXA Official Store',
      rating: 4.95,
      reviewsCount: 3420,
      responseTime: 'до 15 хв',
      verified: true
    },
    reviews: []
  },
  {
    id: 'prod-14',
    title: 'Механічна клавіатура Keychron Q1 Pro QMK/VIA Wireless Carbon Black',
    brand: 'Keychron',
    categorySlug: 'laptops-computers',
    categoryName: 'Ноутбуки та комп’ютери',
    subcategoryName: 'Монітори та периферія',
    price: 7899,
    rating: 4.8,
    reviewsCount: 47,
    inStock: true,
    stockCount: 16,
    badge: 'Топ вибір',
    isPopular: false,
    isRecommended: false,
    images: [
      'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=900&q=80'
    ],
    shortDescription: 'Повністю алюмінієвий корпус формату 75%, конструкція Double-Gasket, гаряча заміна свічів (Hot-Swap) та Bluetooth 5.1.',
    description: 'Keychron Q1 Pro — кастомна бездротова механічна клавіатура для Windows та macOS з підтримкою QMK/VIA для перепризначення будь-якої клавіші та макросів.',
    specs: [
      { label: 'Форм-фактор', value: '75% (82 клавіші + енкодер)' },
      { label: 'Перемикачі', value: 'Keychron K Pro Banana (Hot-Swap)' },
      { label: 'Підключення', value: 'Bluetooth 5.1 / USB Type-C' },
      { label: 'Матеріал корпусу', value: 'Фрезерований алюміній 6063' }
    ],
    seller: {
      id: 'sel-3',
      name: 'GameZone UA',
      rating: 4.91,
      reviewsCount: 890,
      responseTime: 'до 20 хв',
      verified: true
    },
    reviews: []
  },
  {
    id: 'prod-15',
    title: 'Конструктор LEGO Technic Lamborghini Huracán Tecnica (42161)',
    brand: 'LEGO',
    categorySlug: 'kids-toys',
    categoryName: 'Дитячі товари та хобі',
    subcategoryName: 'Конструктори та іграшки',
    price: 2399,
    oldPrice: 2799,
    rating: 4.9,
    reviewsCount: 92,
    inStock: true,
    stockCount: 31,
    badge: 'Знижка',
    isPopular: false,
    isRecommended: true,
    images: [
      'https://images.unsplash.com/photo-1585366119957-e9730b6d0f60?auto=format&fit=crop&w=900&q=80'
    ],
    shortDescription: 'Деталізована модель суперкара з 806 деталей, рухомим двигуном V10, рульовим керуванням та дверима, що відкриваються.',
    description: 'Автентична копія суперкара Lamborghini Huracán Tecnica серії LEGO Technic стане чудовим подарунком для шанувальників автоспорту та інженерії від 9 років.',
    specs: [
      { label: 'Кількість деталей', value: '806 шт.' },
      { label: 'Вік', value: 'Від 9 років' },
      { label: 'Розміри моделі', value: '8 х 28 х 12 см' }
    ],
    seller: {
      id: 'sel-6',
      name: 'KidsWorld Україна',
      rating: 4.94,
      reviewsCount: 780,
      responseTime: 'до 20 хв',
      verified: true
    },
    reviews: []
  },
  {
    id: 'prod-16',
    title: 'Акумуляторний шуруповерт Bosch Professional GSR 18V-55 (2x2.0Ah)',
    brand: 'Bosch',
    categorySlug: 'tools-auto',
    categoryName: 'Інструменти та автотовари',
    subcategoryName: 'Електроінструмент',
    price: 8999,
    oldPrice: 10499,
    rating: 4.8,
    reviewsCount: 53,
    inStock: false,
    stockCount: 0,
    isPopular: false,
    isRecommended: false,
    images: [
      'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=900&q=80'
    ],
    shortDescription: 'Безщітковий двигун з крутним моментом 55 Нм, металевий патрон Roehm 13 мм, 2 акумулятори та кейс L-BOXX.',
    description: 'Надійний професійний дриль-шуруповерт Bosch GSR 18V-55 із безщітковим двигуном для тривалої експлуатації та високої продуктивності під час свердління дерева та металу.',
    specs: [
      { label: 'Максимальний крутний момент', value: '55 Нм' },
      { label: 'Тип двигуна', value: 'Безщітковий (Brushless)' },
      { label: 'Акумулятори в комплекті', value: '2 x 18V 2.0 А·год Li-Ion' }
    ],
    seller: {
      id: 'sel-7',
      name: 'ProTool Center',
      rating: 4.87,
      reviewsCount: 410,
      responseTime: 'до 35 хв',
      verified: true
    },
    reviews: []
  }
];
