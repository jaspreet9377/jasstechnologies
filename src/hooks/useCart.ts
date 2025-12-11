
import { useState, useEffect } from 'react';

export interface CartItem {
  id: string;
  name: string;
  price: string;
  description: string;
}

export const useCart = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  // Initialize cart from localStorage
  useEffect(() => {
    const storedItems = localStorage.getItem('cartItems');
    if (storedItems) {
      setCartItems(JSON.parse(storedItems));
    }
  }, []);

  // Add item to cart
  const addToCart = (item: CartItem) => {
    const newItems = [...cartItems, item];
    setCartItems(newItems);
    localStorage.setItem('cartItems', JSON.stringify(newItems));
  };

  // Remove item from cart
  const removeFromCart = (id: string) => {
    const newItems = cartItems.filter(item => item.id !== id);
    setCartItems(newItems);
    localStorage.setItem('cartItems', JSON.stringify(newItems));
  };

  // Clear cart
  const clearCart = () => {
    setCartItems([]);
    localStorage.setItem('cartItems', JSON.stringify([]));
  };

  return {
    cartItems,
    addToCart,
    removeFromCart,
    clearCart,
  };
};
