import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';

interface Props { onClose: () => void; }

export default function Wishlist({ onClose }: Props) {
  const { items, toggle } = useWishlist();
  const { addToCart, isInCart } = useCart();

  return (
    <div className="drawer-overlay" onClick={onClose}>
      <div className="drawer" onClick={e => e.stopPropagation()}>
        <div className="drawer-header">
          <h2>İstək Siyahısı <span className="drawer-count">{items.length}</span></h2>
          <button className="drawer-close" onClick={onClose}>✕</button>
        </div>

        {items.length === 0 ? (
          <div className="drawer-empty">
            <span>♥</span>
            <p>İstək siyahısı boşdur</p>
          </div>
        ) : (
          <div className="drawer-items">
            {items.map(product => (
              <div key={product.id} className="drawer-item">
                <img src={product.image} alt={product.title} />
                <div className="di-info">
                  <p className="di-title">{product.title}</p>
                  <p className="di-price">${product.price.toFixed(2)}</p>
                  <button
                    className={`di-cart-btn ${isInCart(product.id) ? 'in-cart' : ''}`}
                    onClick={() => addToCart(product)}>
                    {isInCart(product.id) ? '✓ Səbətdə' : '+ Səbətə əlavə et'}
                  </button>
                </div>
                <button className="di-remove" onClick={() => toggle(product)}>✕</button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}