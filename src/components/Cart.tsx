import { useCart } from '../context/CartContext';

interface Props { onClose: () => void; }

export default function Cart({ onClose }: Props) {
  const { items, removeFromCart, updateQuantity, clearCart, totalPrice, totalItems } = useCart();

  return (
    <div className="drawer-overlay" onClick={onClose}>
      <div className="drawer" onClick={e => e.stopPropagation()}>
        <div className="drawer-header">
          <h2>Səbət <span className="drawer-count">{totalItems}</span></h2>
          <button className="drawer-close" onClick={onClose}>✕</button>
        </div>

        {items.length === 0 ? (
          <div className="drawer-empty">
            <span>🛒</span>
            <p>Səbət boşdur</p>
          </div>
        ) : (
          <>
            <div className="drawer-items">
              {items.map(item => (
                <div key={item.product.id} className="drawer-item">
                  <img src={item.product.image} alt={item.product.title} />
                  <div className="di-info">
                    <p className="di-title">{item.product.title}</p>
                    <p className="di-price">${(item.product.price * item.quantity).toFixed(2)}</p>
                    <div className="di-qty">
                      <button onClick={() => updateQuantity(item.product.id, item.quantity - 1)}>−</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.product.id, item.quantity + 1)}>+</button>
                    </div>
                  </div>
                  <button className="di-remove" onClick={() => removeFromCart(item.product.id)}>✕</button>
                </div>
              ))}
            </div>

            <div className="drawer-footer">
              <div className="drawer-total">
                <span>Cəmi:</span>
                <span className="total-price">${totalPrice.toFixed(2)}</span>
              </div>
              <button className="checkout-btn">Ödəniş Et</button>
              <button className="clear-btn" onClick={clearCart}>Səbəti Təmizlə</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}