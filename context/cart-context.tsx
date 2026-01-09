'use client';

import type { CartItem, Product } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { createContext, useState, useEffect, useCallback, useMemo } from 'react';

interface CartContextType {
  items: CartItem[];
  addItem: (product: Product, quantity: number) => void;
  removeItem: (productId: string) => void;
  updateItemQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
}

export const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    try {
      const storedItems = localStorage.getItem('cartItems');
      if (storedItems) {
        setItems(JSON.parse(storedItems));
      }
    } catch (error) {
      console.error("Failed to parse cart items from localStorage", error);
      setItems([]);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('cartItems', JSON.stringify(items));
    } catch (error) {
      console.error("Failed to save cart items to localStorage", error);
    }
  }, [items]);

  const addItem = useCallback((product: Product, quantity: number) => {
    setItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === product.id);
      if (existingItem) {
        return prevItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [
        ...prevItems,
        {
         id: product.id,
          name: product.name,
          price: product.price,
          photoUrls: product.photoUrls,
          slug: product.slug,
          quantity,
        },
      ];
    });
    toast({
      title: "Item added to cart",
      description: `${quantity} x ${product.name}`,
    });
  }, [toast]);

  const removeItem = useCallback((productId: string) => {
    setItems((prevItems) => {
      const itemToRemove = prevItems.find(item => item.id === productId);
      const newItems = prevItems.filter((item) => item.id !== productId);
      
      if (itemToRemove) {
        toast({
          title: "Item removed from cart",
          description: itemToRemove.name,
          variant: "destructive",
        });
      }
      
      return newItems;
    });
  }, [toast]);

  const updateItemQuantity = useCallback((productId: string, quantity: number) => {
    setItems((prevItems) => {
      if (quantity <= 0) {
        const itemToRemove = prevItems.find(item => item.id === productId);
        if (itemToRemove) {
            toast({
                title: "Item removed from cart",
                description: itemToRemove.name,
                variant: "destructive",
            });
        }
        return prevItems.filter((item) => item.id !== productId);
      }
      return prevItems.map((item) =>
        item.id === productId ? { ...item, quantity } : item
      );
    });
  }, [toast]);
  
  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const totalItems = useMemo(() => items.reduce((total, item) => total + item.quantity, 0), [items]);

  const totalPrice = useMemo(() => items.reduce((total, item) => total + item.price * item.quantity, 0), [items]);

  const value = useMemo(() => ({
    items,
    addItem,
    removeItem,
    updateItemQuantity,
    clearCart,
    totalItems,
    totalPrice
  }), [items, addItem, removeItem, updateItemQuantity, clearCart, totalItems, totalPrice]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
