import { CategoryNode } from '../types';

export const CATEGORIES: CategoryNode[] = [
  {
    slug: 'smartphones-electronics',
    name: 'Смартфони та електроніка',
    iconName: 'Smartphone',
    subcategories: [
      { slug: 'smartphones', name: 'Смартфони', items: ['Apple iPhone', 'Samsung Galaxy', 'Google Pixel', 'Xiaomi'] },
      { slug: 'headphones', name: 'Навушники та аудіо', items: ['TWS-навушники', 'Повнорозмірні', 'Портативна акустика'] },
      { slug: 'smartwatches', name: 'Смарт-годинники та гаджети', items: ['Фітнес-браслети', 'Смарт-годинники', 'Зарядні станції'] }
    ]
  },
  {
    slug: 'laptops-computers',
    name: 'Ноутбуки та комп’ютери',
    iconName: 'Laptop',
    subcategories: [
      { slug: 'laptops', name: 'Ноутбуки', items: ['Ультрабуки', 'Ігрові ноутбуки', 'Для роботи та навчання'] },
      { slug: 'monitors', name: 'Монітори та периферія', items: ['Ігрові монітори', 'Клавіатури', 'Миші'] },
      { slug: 'components', name: 'Комплектуючі', items: ['SSD-накопичувачі', 'Відеокарти', 'Оперативна пам’ять'] }
    ]
  },
  {
    slug: 'home-appliances',
    name: 'Побутова техніка',
    iconName: 'Home',
    subcategories: [
      { slug: 'kitchen', name: 'Техніка для кухні', items: ['Кавомашини', 'Блендери', 'Мультипечі'] },
      { slug: 'cleaning', name: 'Догляд за домом', items: ['Роботи-пилососи', 'Акумуляторні пилососи', 'Очищувачі повітря'] }
    ]
  },
  {
    slug: 'clothes-shoes',
    name: 'Одяг та взуття',
    iconName: 'Shirt',
    subcategories: [
      { slug: 'menswear', name: 'Чоловічий одяг', items: ['Куртки та парки', 'Худі та світшоти', 'Джинси'] },
      { slug: 'womenswear', name: 'Жіночий одяг', items: ['Пальта', 'Сукні', 'Спортивні костюми'] },
      { slug: 'shoes', name: 'Взуття', items: ['Кросівки', 'Черевики', 'Кеди'] }
    ]
  },
  {
    slug: 'gaming',
    name: 'Ігри та консолі',
    iconName: 'Gamepad2',
    subcategories: [
      { slug: 'consoles', name: 'Ігрові приставки', items: ['PlayStation 5', 'Nintendo Switch', 'Steam Deck'] },
      { slug: 'accessories-gaming', name: 'Геймерські аксесуари', items: ['Геймпади', 'Ігрові гарнітури', 'Крісла'] }
    ]
  },
  {
    slug: 'accessories-watches',
    name: 'Аксесуари та рюкзаки',
    iconName: 'Watch',
    subcategories: [
      { slug: 'bags', name: 'Рюкзаки та сумки', items: ['Міські рюкзаки', 'Сумки для ноутбуків', 'Дорожні валізи'] },
      { slug: 'eyewear', name: 'Окуляри та годинники', items: ['Сонцезахисні окуляри', 'Наручні годинники'] }
    ]
  },
  {
    slug: 'beauty-health',
    name: 'Краса та здоров’я',
    iconName: 'Sparkles',
    subcategories: [
      { slug: 'hair-care', name: 'Догляд за волоссям', items: ['Фени та стайлери', 'Шампуні та маски'] },
      { slug: 'personal-care', name: 'Персональний догляд', items: ['Електробритви', 'Електричні зубні щітки', 'Масажери'] }
    ]
  },
  {
    slug: 'sport-outdoor',
    name: 'Спорт та відпочинок',
    iconName: 'Dumbbell',
    subcategories: [
      { slug: 'fitness', name: 'Фітнес та тренування', items: ['Гантелі', 'Килимки для йоги', 'Фітнес-резинки'] },
      { slug: 'cycling', name: 'Велоспорт та туризм', items: ['Велосипеди', 'Термоси', 'Намети'] }
    ]
  },
  {
    slug: 'tools-auto',
    name: 'Інструменти та автотовари',
    iconName: 'Wrench',
    subcategories: [
      { slug: 'power-tools', name: 'Електроінструмент', items: ['Шуруповерти', 'Перфоратори', 'Набори ключів'] },
      { slug: 'auto', name: 'Автоелектроніка', items: ['Відеореєстратори', 'Автокомпресори', 'Пускові пристрої'] }
    ]
  },
  {
    slug: 'kids-toys',
    name: 'Дитячі товари та хобі',
    iconName: 'Gift',
    subcategories: [
      { slug: 'toys', name: 'Конструктори та іграшки', items: ['LEGO', 'Настільні ігри', 'Радіокеровані моделі'] },
      { slug: 'books', name: 'Книги та творчість', items: ['Художня література', 'Комікси', 'Набори для малювання'] }
    ]
  }
];
