import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Bell,
  Heart,
  Menu,
  MessageSquare,
  Scale,
  Search,
  ShoppingCart,
  User
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import './Header.css';

interface HeaderProps {
  onOpenMobileMenu: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenMobileMenu }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const {
    cartTotalCount,
    favorites,
    compareIds,
    chats,
    notifications,
    isAuthenticated,
    user
  } = useStore();

  const unreadChats = chats.reduce((sum, c) => sum + c.unreadCount, 0);
  const unreadNotifications = notifications.filter((n) => !n.read).length;

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    navigate(q ? `/search?q=${encodeURIComponent(q)}` : '/search');
  };

  return (
    <header className="site-header">
      <div className="header-inner">
        <button
          type="button"
          className="mobile-menu-btn"
          onClick={onOpenMobileMenu}
          aria-label="Відкрити меню"
        >
          <Menu size={20} />
        </button>

        <Link to="/" className="header-logo">
          <div className="logo-mark">V</div>
          <span>VEXA</span>
        </Link>

        <form className="header-search" onSubmit={handleSearchSubmit}>
          <input
            type="text"
            placeholder="Пошук смартфонів, ноутбуків, одягу, техніки..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Пошук товарів"
          />
          <button type="submit" className="header-search-btn" aria-label="Знайти">
            <Search size={16} />
          </button>
        </form>

        <nav className="header-actions" aria-label="Швидкі дії">
          <NavLink to="/compare" className="header-action-btn" title="Порівняння товарів">
            <Scale size={18} />
            {compareIds.length > 0 && <span className="action-badge">{compareIds.length}</span>}
          </NavLink>

          <NavLink to="/favorites" className="header-action-btn" title="Обране">
            <Heart size={18} />
            {favorites.length > 0 && <span className="action-badge">{favorites.length}</span>}
          </NavLink>

          <NavLink to="/messages" className="header-action-btn" title="Повідомлення">
            <MessageSquare size={18} />
            {unreadChats > 0 && <span className="action-badge">{unreadChats}</span>}
          </NavLink>

          <NavLink to="/notifications" className="header-action-btn" title="Сповіщення">
            <Bell size={18} />
            {unreadNotifications > 0 && (
              <span className="action-badge">{unreadNotifications}</span>
            )}
          </NavLink>

          <NavLink to="/cart" className="header-action-btn" title="Кошик">
            <ShoppingCart size={18} />
            <span className="action-label">Кошик</span>
            {cartTotalCount > 0 && <span className="action-badge">{cartTotalCount}</span>}
          </NavLink>

          <NavLink
            to={isAuthenticated ? '/account' : '/auth'}
            className="header-action-btn"
            title={isAuthenticated ? 'Особистий кабінет' : 'Увійти'}
          >
            <User size={18} />
            <span className="action-label">
              {isAuthenticated && user ? user.name.split(' ')[0] : 'Увійти'}
            </span>
          </NavLink>
        </nav>
      </div>
    </header>
  );
};
