'use client';

import type { Product } from '@/lib/types';
import { createContext, useState, useEffect, useCallback, useMemo } from 'react';

interface UserActivityContextType {
  viewedProducts: Product[];
  addViewedProduct: (product: Product) => void;
}

export const UserActivityContext = createContext<UserActivityContextType | undefined>(undefined);

export function UserActivityProvider({ children }: { children: React.ReactNode }) {
  const [viewedProducts, setViewedProducts] = useState<Product[]>([]);

  useEffect(() => {
    try {
      const storedItems = localStorage.getItem('viewedProducts');
      if (storedItems) {
        setViewedProducts(JSON.parse(storedItems));
      }
    } catch (error) {
      console.error("Failed to parse viewed products from localStorage", error);
      setViewedProducts([]);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('viewedProducts', JSON.stringify(viewedProducts));
    } catch (error) {
      console.error("Failed to save viewed products to localStorage", error);
    }
  }, [viewedProducts]);

  const addViewedProduct = useCallback((product: Product) => {
    setViewedProducts((prev) => {
      // Avoid duplicates and move the newly viewed to the front
      const otherProducts = prev.filter((p) => p.id !== product.id);
      const newProducts = [product, ...otherProducts];
      // Keep only the last 10 viewed products
      return newProducts.slice(0, 10);
    });
  }, []);

  const value = useMemo(() => ({
    viewedProducts,
    addViewedProduct,
  }), [viewedProducts, addViewedProduct]);

  return (
    <UserActivityContext.Provider value={value}>
      {children}
    </UserActivityContext.Provider>
  );
}
