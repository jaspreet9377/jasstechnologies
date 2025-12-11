
import React, { useState, useEffect } from 'react';
import { ShoppingCart, X, CreditCard } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { useNavigate } from 'react-router-dom';

export interface CartItem {
  id: string;
  name: string;
  price: string;
  description: string;
}

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onRemoveItem: (id: string) => void;
  onCheckout: () => void;
}

const Cart: React.FC<CartProps> = ({ isOpen, onClose, items, onRemoveItem, onCheckout }) => {
  const { toast } = useToast();
  const navigate = useNavigate();

  // Store cart items in localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(items));
  }, [items]);

  // Calculate total price
  const total = items.reduce((sum, item) => {
    const price = parseFloat(item.price.replace(/[^0-9.]/g, ''));
    return sum + (isNaN(price) ? 0 : price);
  }, 0);

  if (!isOpen) return null;

  const handleCheckout = () => {
    if (items.length === 0) {
      toast({
        title: "Cart is empty",
        description: "Please add services to your cart before checkout",
        variant: "destructive",
      });
      return;
    }
    
    // Save cart to localStorage before navigating
    localStorage.setItem("cartItems", JSON.stringify(items));
    
    // Close the cart
    onClose();
    
    // Call the onCheckout callback (for compatibility with existing code)
    onCheckout();
    
    // Navigate to checkout page
    navigate('/checkout', { state: { items } });
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-black/30" onClick={onClose}></div>
      <div className="relative w-full max-w-md bg-white shadow-xl h-full overflow-auto animate-slide-in-right">
        <div className="p-4 border-b sticky top-0 bg-white z-10 flex justify-between items-center">
          <h2 className="text-xl font-bold flex items-center">
            <ShoppingCart className="mr-2 h-5 w-5" />
            Cart ({items.length})
          </h2>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="h-5 w-5" />
          </Button>
        </div>

        {items.length === 0 ? (
          <div className="p-6 text-center text-gray-500">
            <ShoppingCart className="h-12 w-12 mx-auto mb-4 opacity-30" />
            <p>Your cart is empty</p>
          </div>
        ) : (
          <>
            <div className="p-4">
              {items.map((item) => (
                <div key={item.id} className="py-4 border-b">
                  <div className="flex justify-between">
                    <h3 className="font-medium">{item.name}</h3>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      onClick={() => onRemoveItem(item.id)}
                      className="h-6 w-6 text-gray-400 hover:text-red-500"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                  <p className="text-gray-500 text-sm mt-1">{item.description}</p>
                  <p className="text-right font-bold mt-2">{item.price}</p>
                </div>
              ))}
            </div>
            <div className="p-4 border-t sticky bottom-0 bg-white">
              <div className="flex justify-between mb-4">
                <span className="font-bold">Total:</span>
                <span className="font-bold">${total.toFixed(2)}</span>
              </div>
              <Button 
                className="w-full bg-blue-600 hover:bg-blue-700 flex items-center justify-center gap-2"
                onClick={handleCheckout}
              >
                <CreditCard className="h-4 w-4" /> Proceed to Checkout
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Cart;
