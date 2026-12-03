import React, { createContext, useContext, useState } from 'react';
import {
  AppNotification,
  CartItem,
  ChatThread,
  Order,
  Product,
  ProductReview,
  UserProfile
} from '../types';
import { PRODUCTS as INITIAL_PRODUCTS } from '../data/products';
import {
  INITIAL_CHATS,
  INITIAL_NOTIFICATIONS,
  INITIAL_ORDERS,
  INITIAL_USER
} from '../data/mockUserData';
import { useLocalStorage } from '../hooks/useLocalStorage';

interface ToastMessage {
  id: string;
  text: string;
}

interface StoreContextType {
  products: Product[];
  cart: CartItem[];
  favorites: string[];
  compareIds: string[];
  orders: Order[];
  chats: ChatThread[];
  notifications: AppNotification[];
  user: UserProfile | null;
  isAuthenticated: boolean;
  toasts: ToastMessage[];
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  cartTotalCount: number;
  cartTotalPrice: number;
  toggleFavorite: (productId: string) => void;
  isFavorite: (productId: string) => boolean;
  toggleCompare: (productId: string) => void;
  removeFromCompare: (productId: string) => void;
  clearCompare: () => void;
  isCompared: (productId: string) => boolean;
  createOrder: (orderData: Omit<Order, 'id' | 'date' | 'status' | 'trackingNumber'>) => Order;
  addReview: (productId: string, review: Omit<ProductReview, 'id' | 'date'>) => void;
  sendMessage: (chatId: string, text: string) => void;
  startChatWithSeller: (sellerId: string, sellerName: string, productTitle: string, productImage: string) => string;
  markChatAsRead: (chatId: string) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  clearNotifications: () => void;
  updateUserProfile: (updated: UserProfile) => void;
  loginDemo: (email?: string, name?: string) => void;
  logoutDemo: () => void;
  showToast: (text: string) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useLocalStorage<Product[]>('vexa_products_v1', INITIAL_PRODUCTS);
  const [cart, setCart] = useLocalStorage<CartItem[]>('vexa_cart_v1', [
    { product: INITIAL_PRODUCTS[2], quantity: 1 }
  ]);
  const [favorites, setFavorites] = useLocalStorage<string[]>('vexa_favorites_v1', ['prod-1', 'prod-2']);
  const [compareIds, setCompareIds] = useLocalStorage<string[]>('vexa_compare_v1', ['prod-1', 'prod-4']);
  const [orders, setOrders] = useLocalStorage<Order[]>('vexa_orders_v1', INITIAL_ORDERS);
  const [chats, setChats] = useLocalStorage<ChatThread[]>('vexa_chats_v1', INITIAL_CHATS);
  const [notifications, setNotifications] = useLocalStorage<AppNotification[]>('vexa_notifications_v1', INITIAL_NOTIFICATIONS);
  const [user, setUser] = useLocalStorage<UserProfile | null>('vexa_user_v1', INITIAL_USER);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const showToast = (text: string) => {
    const id = Date.now().toString() + Math.random().toString(36).slice(2, 6);
    setToasts((prev) => [...prev, { id, text }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  };

  const addToCart = (product: Product, quantity = 1) => {
    if (!product.inStock) {
      showToast('На жаль, цього товару немає в наявності');
      return;
    }
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: Math.min(item.quantity + quantity, product.stockCount || 99) }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
    showToast(`«${product.title.slice(0, 34)}...» додано до кошика`);
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
    showToast('Товар видалено з кошика');
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.product.id === productId ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => setCart([]);

  const cartTotalCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const cartTotalPrice = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  const toggleFavorite = (productId: string) => {
    setFavorites((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        showToast('Видалено з обраного');
        return prev.filter((id) => id !== productId);
      } else {
        showToast('Додано до обраного');
        return [...prev, productId];
      }
    });
  };

  const isFavorite = (productId: string) => favorites.includes(productId);

  const toggleCompare = (productId: string) => {
    setCompareIds((prev) => {
      if (prev.includes(productId)) {
        showToast('Видалено зі списку порівняння');
        return prev.filter((id) => id !== productId);
      }
      if (prev.length >= 4) {
        showToast('Можна порівнювати не більше 4 товарів одночасно');
        return prev;
      }
      showToast('Додано до порівняння');
      return [...prev, productId];
    });
  };

  const removeFromCompare = (productId: string) => {
    setCompareIds((prev) => prev.filter((id) => id !== productId));
  };

  const clearCompare = () => setCompareIds([]);

  const isCompared = (productId: string) => compareIds.includes(productId);

  const createOrder = (orderData: Omit<Order, 'id' | 'date' | 'status' | 'trackingNumber'>): Order => {
    const newOrder: Order = {
      ...orderData,
      id: `VX-${Math.floor(10000 + Math.random() * 90000)}`,
      date: new Date().toLocaleDateString('uk-UA', { day: '2-digit', month: 'long', year: 'numeric' }),
      status: 'Обробляється',
      trackingNumber: `20450${Math.floor(100000000 + Math.random() * 900000000)}`
    };
    setOrders((prev) => [newOrder, ...prev]);
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        title: `Замовлення #${newOrder.id} успішно оформлено`,
        message: `Сума замовлення: ${newOrder.total.toLocaleString('uk-UA')} ₴. Очікуйте підтвердження.`,
        date: 'Щойно',
        read: false,
        type: 'order',
        link: '/orders'
      },
      ...prev
    ]);
    clearCart();
    return newOrder;
  };

  const addReview = (productId: string, review: Omit<ProductReview, 'id' | 'date'>) => {
    const newReview: ProductReview = {
      ...review,
      id: `rev-${Date.now()}`,
      date: new Date().toLocaleDateString('uk-UA', { day: '2-digit', month: 'long', year: 'numeric' })
    };
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id !== productId) return p;
        const updatedReviews = [newReview, ...p.reviews];
        const newCount = p.reviewsCount + 1;
        const newRating = Number(((p.rating * p.reviewsCount + review.rating) / newCount).toFixed(1));
        return {
          ...p,
          reviews: updatedReviews,
          reviewsCount: newCount,
          rating: newRating
        };
      })
    );
    showToast('Дякуємо! Ваш відгук опубліковано');
  };

  const sendMessage = (chatId: string, text: string) => {
    const time = new Date().toLocaleTimeString('uk-UA', { hour: '2-digit', minute: '2-digit' });
    setChats((prev) =>
      prev.map((chat) =>
        chat.id === chatId
          ? {
              ...chat,
              messages: [
                ...chat.messages,
                { id: `msg-${Date.now()}`, sender: 'user', text, timestamp: time }
              ]
            }
          : chat
      )
    );

    setTimeout(() => {
      const replyTime = new Date().toLocaleTimeString('uk-UA', { hour: '2-digit', minute: '2-digit' });
      setChats((prev) =>
        prev.map((chat) =>
          chat.id === chatId
            ? {
                ...chat,
                messages: [
                  ...chat.messages,
                  {
                    id: `msg-${Date.now() + 1}`,
                    sender: 'seller',
                    text: 'Дякуємо за звернення! Менеджер вже перевіряє інформацію щодо вашого запиту.',
                    timestamp: replyTime
                  }
                ]
              }
            : chat
        )
      );
    }, 900);
  };

  const startChatWithSeller = (
    sellerId: string,
    sellerName: string,
    productTitle: string,
    productImage: string
  ): string => {
    const existing = chats.find((c) => c.sellerId === sellerId && c.productTitle === productTitle);
    if (existing) return existing.id;

    const newChat: ChatThread = {
      id: `chat-${Date.now()}`,
      sellerId,
      sellerName,
      productTitle,
      productImage,
      unreadCount: 0,
      messages: [
        {
          id: `msg-init-${Date.now()}`,
          sender: 'seller',
          text: `Вітаємо! Чим можемо допомогти щодо товару «${productTitle}»?`,
          timestamp: 'Щойно'
        }
      ]
    };
    setChats((prev) => [newChat, ...prev]);
    return newChat.id;
  };

  const markChatAsRead = (chatId: string) => {
    setChats((prev) => prev.map((c) => (c.id === chatId ? { ...c, unreadCount: 0 } : c)));
  };

  const markNotificationRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    showToast('Усі сповіщення позначено як прочитані');
  };

  const clearNotifications = () => {
    setNotifications([]);
    showToast('Список сповіщень очищено');
  };

  const updateUserProfile = (updated: UserProfile) => {
    setUser(updated);
    showToast('Зміни профілю збережено');
  };

  const loginDemo = (email?: string, name?: string) => {
    setUser({
      ...INITIAL_USER,
      email: email || INITIAL_USER.email,
      name: name || INITIAL_USER.name
    });
    showToast('Ви успішно увійшли в акаунт');
  };

  const logoutDemo = () => {
    setUser(null);
    showToast('Ви вийшли з демонстраційного акаунта');
  };

  return (
    <StoreContext.Provider
      value={{
        products,
        cart,
        favorites,
        compareIds,
        orders,
        chats,
        notifications,
        user,
        isAuthenticated: Boolean(user),
        toasts,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        cartTotalCount,
        cartTotalPrice,
        toggleFavorite,
        isFavorite,
        toggleCompare,
        removeFromCompare,
        clearCompare,
        isCompared,
        createOrder,
        addReview,
        sendMessage,
        startChatWithSeller,
        markChatAsRead,
        markNotificationRead,
        markAllNotificationsRead,
        clearNotifications,
        updateUserProfile,
        loginDemo,
        logoutDemo,
        showToast
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = (): StoreContextType => {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
};
