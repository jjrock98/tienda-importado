import React, { createContext, useContext, useState, ReactNode } from "react";

export type CartItemType = "docena" | "mediaDocena";

export interface CartItem {
  productId: string;
  productName: string;
  productImage: string;
  quantity: number;
  type: CartItemType;
}

interface CartContextType {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (productId: string, type: CartItemType) => void;
  clearCart: () => void;
  totalItems: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  const addItem = (newItem: CartItem) => {
    setItems((prev) => {
      const existing = prev.find(
        (item) => item.productId === newItem.productId && item.type === newItem.type
      );
      if (existing) {
        return prev.map((item) =>
          item.productId === newItem.productId && item.type === newItem.type
            ? { ...item, quantity: item.quantity + newItem.quantity }
            : item
        );
      }
      return [...prev, newItem];
    });
  };

  const removeItem = (productId: string, type: CartItemType) => {
    setItems((prev) =>
      prev.filter((item) => !(item.productId === productId && item.type === type))
    );
  };

  const clearCart = () => setItems([]);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{ items, addItem, removeItem, clearCart, totalItems }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}