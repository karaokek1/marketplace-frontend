import { AppNotification, ChatThread, Order, UserProfile } from '../types';

export const INITIAL_USER: UserProfile = {
  name: 'Марія Чуйченко',
  email: 'm.chuichenko@example.ua',
  phone: '+38 (067) 482-19-30',
  addresses: [
    {
      id: 'addr-1',
      label: 'Дім (Київ)',
      city: 'Київ',
      street: 'вул. Велика Васильківська, 72, кв. 45',
      isDefault: true
    },
    {
      id: 'addr-2',
      label: 'Нова Пошта №24',
      city: 'Київ',
      street: 'Відділення НП №24 (вул. Антоновича, 165)',
      isDefault: false
    }
  ],
  notificationsEnabled: true,
  emailPromoEnabled: true
};

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'VX-89412',
    date: '18 листопада 2026',
    status: 'В дорозі',
    total: 13499,
    deliveryMethod: 'Нова Пошта (у відділення)',
    paymentMethod: 'Оплата карткою онлайн',
    address: 'Київ, Відділення НП №24',
    trackingNumber: '20450981234567',
    items: [
      {
        productId: 'prod-3',
        title: 'Бездротові навушники Sony WH-1000XM5 Black',
        image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=300&q=80',
        price: 13499,
        quantity: 1
      }
    ]
  },
  {
    id: 'VX-87105',
    date: '02 листопада 2026',
    status: 'Доставлено',
    total: 54999,
    deliveryMethod: 'Кур’єрська доставка VEXA',
    paymentMethod: 'Apple Pay / Google Pay',
    address: 'Київ, вул. Велика Васильківська, 72, кв. 45',
    trackingNumber: '20450911223344',
    items: [
      {
        productId: 'prod-1',
        title: 'Смартфон Apple iPhone 16 Pro 256GB Natural Titanium',
        image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=300&q=80',
        price: 54999,
        quantity: 1
      }
    ]
  }
];

export const INITIAL_CHATS: ChatThread[] = [
  {
    id: 'chat-1',
    sellerId: 'sel-1',
    sellerName: 'VEXA Official Store',
    productTitle: 'Apple iPhone 16 Pro 256GB Natural Titanium',
    productImage: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=200&q=80',
    unreadCount: 1,
    messages: [
      {
        id: 'm-1',
        sender: 'user',
        text: 'Доброго дня! Підкажіть, будь ласка, чи є офіційна гарантія 12 місяців на цю модель?',
        timestamp: '10:15'
      },
      {
        id: 'm-2',
        sender: 'seller',
        text: 'Вітаємо! Так, надається офіційна гарантія 12 місяців від виробника та фіскальний чек. Відправка сьогодні до 18:00.',
        timestamp: '10:18'
      }
    ]
  },
  {
    id: 'chat-2',
    sellerId: 'sel-2',
    sellerName: 'AudioPro Ukraine',
    productTitle: 'Sony WH-1000XM5 Black',
    productImage: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=200&q=80',
    unreadCount: 0,
    messages: [
      {
        id: 'm-3',
        sender: 'seller',
        text: 'Дякуємо за замовлення! ТТН вже сформовано та додано в деталі доставки.',
        timestamp: 'Вчора'
      }
    ]
  }
];

export const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'notif-1',
    title: 'Замовлення #VX-89412 прямує до вас',
    message: 'Посилку передано службі доставки Нова Пошта. Очікувана дата прибуття — завтра.',
    date: 'Сьогодні, 11:20',
    read: false,
    type: 'order',
    link: '/orders'
  },
  {
    id: 'notif-2',
    title: 'Нове повідомлення від VEXA Official Store',
    message: 'Продавець відповів на ваше запитання щодо Apple iPhone 16 Pro.',
    date: 'Сьогодні, 10:18',
    read: false,
    type: 'message',
    link: '/messages'
  },
  {
    id: 'notif-3',
    title: 'Знижки до -20% на техніку для дому',
    message: 'Встигніть придбати роботи-пилососи та кавомашини за спеціальними цінами.',
    date: '2 дні тому',
    read: true,
    type: 'promo',
    link: '/catalog/home-appliances'
  }
];
