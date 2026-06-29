import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import type{ Product } from '../types/product.types';
import { fetchProduct, formatCategory } from '../services/productService';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useRecentlyViewed } from '../hooks/useRecentlyViewed';
import ImageZoom from '../components/ImageZoom';

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const { addToCart, isInCart } = useCart();
  const { toggle, isWished } = useWishlist();
  const { addItem } = useRecentlyViewed();

  useEffect(() => {
    if (!id) return;
    fetchProduct(+id).then(p => {
      setProduct(p);
      addItem(p);
      setLoading(false);
    });
  }, [id]);

  if (loading) return (
    <div className="page">
      <div className="detail-skeleton">
        <div className="ds-image"></div>
        <div className="ds-body">
          <div className="ds-cat"></div>
          <div className="ds-title"></div>
          <div className="ds-desc"></div>
          <div className="ds-price"></div>
        </div>
      </div>
    </div>
  );

  if (!product) return null;

  return (
    <div className="page">
      <button className="back-btn" onClick={() => navigate(-1)}>← Geri</button>

      <motion.div
        className="detail-wrap"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}>

        <div className="detail-image">
          <ImageZoom src={product.image} alt={product.title} />
          <button
            className={`detail-wish ${isWished(product.id) ? 'wished' : ''}`}
            onClick={() => toggle(product)}>
            ♥
          </button>
        </div>

        <div className="detail-info">
          <span className="product-cat">{formatCategory(product.category)}</span>
          <h1 className="detail-title">{product.title}</h1>

          <div className="product-rating">
            <span className="stars">{'★'.repeat(Math.round(product.rating.rate))}{'☆'.repeat(5 - Math.round(product.rating.rate))}</span>
            <span className="rating-count">{product.rating.rate} / 5 ({product.rating.count} rəy)</span>
          </div>

          <p className="detail-desc">{product.description}</p>

          <div className="detail-footer">
            <span className="detail-price">${product.price.toFixed(2)}</span>
            <button
              className={`detail-cart-btn ${isInCart(product.id) ? 'in-cart' : ''}`}
              onClick={() => addToCart(product)}>
              {isInCart(product.id) ? '✓ Səbətdə' : '🛒 Səbətə əlavə et'}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}