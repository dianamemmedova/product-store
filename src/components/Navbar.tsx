import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useTheme } from '../context/ThemeContext';
import Cart from './Cart';
import Wishlist from './Wishlist';

export default function Navbar() {
  const { totalItems } = useCart();
  const { count } = useWishlist();
  const { isDark, toggle } = useTheme();
  const [showCart, setShowCart] = useState(false);
  const [showWishlist, setShowWishlist] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <nav className="navbar">
        <div className="nav-inner">
          <Link to="/" className="nav-brand" style={{ textDecoration: 'none' }}>
            <div className="brand-dot"></div>
            <span className="brand-name">Mağaza<span>m</span></span>
          </Link>

          <div className={`nav-links ${mobileOpen ? 'open' : ''}`}>
            <Link to="/" className="nav-link" onClick={() => setMobileOpen(false)}>Ana Səhifə</Link>
            <Link to="/about" className="nav-link" onClick={() => setMobileOpen(false)}>Haqqımızda</Link>
          </div>

          <div className="nav-actions">
            <button className="nav-btn theme-btn" onClick={toggle} title="Tema dəyiş">
              {isDark ? '☀️' : '🌙'}
            </button>
            <button className="nav-btn" onClick={() => setShowWishlist(true)}>
              <span>♥</span>
              {count > 0 && <span className="nav-badge wish-badge">{count}</span>}
            </button>
            <button className="nav-btn" onClick={() => setShowCart(true)}>
              <span>🛒</span>
              {totalItems > 0 && <span className="nav-badge">{totalItems}</span>}
            </button>
            <button className="burger" onClick={() => setMobileOpen(!mobileOpen)}>
              <span></span><span></span><span></span>
            </button>
          </div>
        </div>
      </nav>

      {showCart && <Cart onClose={() => setShowCart(false)} />}
      {showWishlist && <Wishlist onClose={() => setShowWishlist(false)} />}
    </>
  );
}