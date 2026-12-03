export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductReview {
  id: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
  pros?: string;
  cons?: string;
}

export interface SellerInfo {
  id: string;
  name: string;
  rating: number;
  reviewsCount: number;
  responseTime: string;
  verified: boolean;
}

export interface Product {
  id: string;
  title: string;
  brand: string;
  categorySlug: string;
  categoryName: string;
  subcategoryName: string;
  price: number;
  oldPrice?: number;
  rating: number;
  reviewsCount: number;
  inStock: boolean;
  stockCount: number;
  badge?: 'Хіт' | 'Новинка' | 'Знижка' | 'Топ вибір';
  images: string[];
  shortDescription: string;
  description: string;
  specs: ProductSpec[];
  seller: SellerInfo;
  reviews: ProductReview[];
  isPopular?: boolean;
  isRecommended?: boolean;
}

export interface CategoryNode {
  slug: string;
  name: string;
  iconName: string;
  subcategories: {
    slug: string;
    name: string;
    items?: string[];
  }[];
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface OrderItem {
  productId: string;
  title: string;
  image: string;
  price: number;
  quantity: number;
}

export interface Order {
  id: string;
  date: string;
  status: 'Обробляється' | 'В дорозі' | 'Доставлено' | 'Скасовано';
  total: number;
  deliveryMethod: string;
  paymentMethod: string;
  address: string;
  trackingNumber: string;
  items: OrderItem[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'seller';
  text: string;
  timestamp: string;
}

export interface ChatThread {
  id: string;
  sellerId: string;
  sellerName: string;
  productTitle: string;
  productImage: string;
  unreadCount: number;
  messages: ChatMessage[];
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  date: string;
  read: boolean;
  type: 'order' | 'promo' | 'message' | 'system';
  link?: string;
}

export interface UserAddress {
  id: string;
  label: string;
  city: string;
  street: string;
  isDefault: boolean;
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  avatar?: string;
  addresses: UserAddress[];
  notificationsEnabled: boolean;
  emailPromoEnabled: boolean;
}
