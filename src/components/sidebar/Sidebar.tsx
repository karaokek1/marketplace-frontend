import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  Bell,
  ChevronDown,
  ChevronRight,
  Dumbbell,
  Gamepad2,
  Gift,
  Heart,
  Home,
  LayoutGrid,
  Laptop,
  MessageSquare,
  Package,
  Scale,
  Shirt,
  ShoppingCart,
  Smartphone,
  Sparkles,
  User,
  Watch,
  Wrench,
  X
} from 'lucide-react';
import { CATEGORIES } from '../../data/categories';
import { useStore } from '../../context/StoreContext';
import './Sidebar.css';

interface SidebarProps {
  isOpenMobile: boolean;
  onCloseMobile: () => void;
}

const iconMap: Record<string, React.ReactNode> = {
  Smartphone: <Smartphone size={17} />,
  Laptop: <Laptop size={17} />,
  Home: <Home size={17} />,
  Shirt: <Shirt size={17} />,
  Gamepad2: <Gamepad2 size={17} />,
  Watch: <Watch size={17} />,
  Sparkles: <Sparkles size={17} />,
  Dumbbell: <Dumbbell size={17} />,
  Wrench: <Wrench size={17} />,
  Gift: <Gift size={17} />
};

export const Sidebar: React.FC<SidebarProps> = ({ isOpenMobile, onCloseMobile }) => {
  const [expandedSlug, setExpandedSlug] = useState<string | null>('smartphones-electronics');
  const { user, isAuthenticated, cartTotalCount, favorites, compareIds, chats, notifications } =
    useStore();

  const unreadChats = chats.reduce((acc, c) => acc + c.unreadCount, 0);
  const unreadNotifs = notifications.filter((n) => !n.read).length;

  const toggleCategory = (slug: string) => {
    setExpandedSlug((prev) => (prev === slug ? null : slug));
  };

  return (
    <>
      {isOpenMobile && <div className="mobile-drawer-backdrop" onClick={onCloseMobile} />}
      <aside className={`left-sidebar ${isOpenMobile ? 'open' : ''}`} aria-label="Навігація сайту">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Link
            to={isAuthenticated ? '/account' : '/auth'}
            className="sidebar-profile-card"
            style={{ flex: 1 }}
            onClick={onCloseMobile}
          >
            <div className="sidebar-avatar">
              {isAuthenticated && user ? user.name.charAt(0).toUpperCase() : 'Г'}
            </div>
            <div className="sidebar-user-info">
              <div className="sidebar-user-name">
                {isAuthenticated && user ? user.name : 'Гість маркетплейсу'}
              </div>
              <div className="sidebar-user-sub">
                {isAuthenticated ? 'Особистий кабінет' : 'Увійти або реєстрація'}
              </div>
            </div>
          </Link>
          {isOpenMobile && (
            <button
              type="button"
              className="btn-ghost"
              onClick={onCloseMobile}
              style={{ marginLeft: 8, padding: 8, borderRadius: 10, border: 'none' }}
              aria-label="Закрити меню"
            >
              <X size={20} />
            </button>
          )}
        </div>

        <div className="sidebar-nav-list">
          <NavLink to="/" end className="sidebar-link" onClick={onCloseMobile}>
            <span className="sidebar-link-left">
              <Home size={17} />
              <span>Головна сторінка</span>
            </span>
          </NavLink>
          <NavLink to="/catalog" end className="sidebar-link" onClick={onCloseMobile}>
            <span className="sidebar-link-left">
              <LayoutGrid size={17} />
              <span>Увесь каталог товарів</span>
            </span>
          </NavLink>
        </div>

        <div className="sidebar-divider" />
        <div className="sidebar-section-title">Категорії</div>

        <div className="sidebar-nav-list">
          {CATEGORIES.map((cat) => {
            const isExpanded = expandedSlug === cat.slug;
            return (
              <div key={cat.slug}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <NavLink
                    to={`/catalog/${cat.slug}`}
                    className="sidebar-link"
                    onClick={onCloseMobile}
                    style={{ flex: 1 }}
                  >
                    <span className="sidebar-link-left">
                      {iconMap[cat.iconName] || <LayoutGrid size={17} />}
                      <span>{cat.name}</span>
                    </span>
                  </NavLink>
                  <button
                    type="button"
                    onClick={() => toggleCategory(cat.slug)}
                    aria-label={`Підкатегорії ${cat.name}`}
                    style={{
                      background: 'transparent',
                      border: 'none',
                      padding: 6,
                      borderRadius: 8,
                      color: 'var(--text-secondary)'
                    }}
                  >
                    {isExpanded ? <ChevronDown size={15} /> : <ChevronRight size={15} />}
                  </button>
                </div>

                {isExpanded && (
                  <div className="sidebar-sub-list">
                    {cat.subcategories.map((sub) => (
                      <Link
                        key={sub.slug}
                        to={`/catalog/${cat.slug}?sub=${encodeURIComponent(sub.name)}`}
                        className="sidebar-sub-link"
                        onClick={onCloseMobile}
                      >
                        {sub.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="sidebar-divider" />
        <div className="sidebar-section-title">Кабінет та сервіси</div>

        <div className="sidebar-nav-list">
          <NavLink to="/account" className="sidebar-link" onClick={onCloseMobile}>
            <span className="sidebar-link-left">
              <User size={17} />
              <span>Кабінет</span>
            </span>
          </NavLink>
          <NavLink to="/orders" className="sidebar-link" onClick={onCloseMobile}>
            <span className="sidebar-link-left">
              <Package size={17} />
              <span>Замовлення</span>
            </span>
          </NavLink>
          <NavLink to="/compare" className="sidebar-link" onClick={onCloseMobile}>
            <span className="sidebar-link-left">
              <Scale size={17} />
              <span>Порівняння</span>
            </span>
            {compareIds.length > 0 && <span className="sidebar-count-pill">{compareIds.length}</span>}
          </NavLink>
          <NavLink to="/favorites" className="sidebar-link" onClick={onCloseMobile}>
            <span className="sidebar-link-left">
              <Heart size={17} />
              <span>Обране</span>
            </span>
            {favorites.length > 0 && <span className="sidebar-count-pill">{favorites.length}</span>}
          </NavLink>
          <NavLink to="/cart" className="sidebar-link" onClick={onCloseMobile}>
            <span className="sidebar-link-left">
              <ShoppingCart size={17} />
              <span>Кошик</span>
            </span>
            {cartTotalCount > 0 && <span className="sidebar-count-pill">{cartTotalCount}</span>}
          </NavLink>
          <NavLink to="/messages" className="sidebar-link" onClick={onCloseMobile}>
            <span className="sidebar-link-left">
              <MessageSquare size={17} />
              <span>Чати</span>
            </span>
            {unreadChats > 0 && <span className="sidebar-count-pill">{unreadChats}</span>}
          </NavLink>
          <NavLink to="/notifications" className="sidebar-link" onClick={onCloseMobile}>
            <span className="sidebar-link-left">
              <Bell size={17} />
              <span>Сповіщення</span>
            </span>
            {unreadNotifs > 0 && <span className="sidebar-count-pill">{unreadNotifs}</span>}
          </NavLink>
        </div>
      </aside>
    </>
  );
};
