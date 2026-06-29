import { createContext, useContext, useState, useEffect,type ReactNode } from 'react';
import type { Product } from '../types/product.types';
import toast from 'react-hot-toast';

interface WishlistContextType {
  items: Product[];
  toggle: (product: Product) => void;
  isWished: (id: number) => boolean;
  count: number;
}

const WishlistContext = createContext<WishlistContextType | null>(null);

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Product[]>(() => {
    const saved = localStorage.getItem('wishlist');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('wishlist', JSON.stringify(items));
  }, [items]);

  const toggle = (product: Product) => {
    setItems(prev => {
      if (prev.some(i => i.id === product.id)) {
        toast('İstək siyahısından silindi', { icon: '💔' });
        return prev.filter(i => i.id !== product.id);
      }
      toast.success('İstək siyahısına əlavə edildi! ♥');
      return [...prev, product];
    });
  };

  const isWished = (id: number) => items.some(i => i.id === id);
  const count = items.length;

  return (
    <WishlistContext.Provider value={{ items, toggle, isWished, count }}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error('useWishlist must be used within WishlistProvider');
  return ctx;
}