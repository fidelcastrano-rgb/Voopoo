import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface OrderItem {
  key: string;
  name: string;
  variant: string;
  price: number;
  qty: number;
  image?: string;
}

interface OrderContextType {
  items: OrderItem[];
  addToOrder: (item: Omit<OrderItem, 'qty'>) => void;
  removeItem: (key: string) => void;
  clearOrder: () => void;
  totalItems: number;
  totalPrice: number;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export function OrderProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<OrderItem[]>([]);

  const addToOrder = (newItem: Omit<OrderItem, 'qty'>) => {
    setItems((prev) => {
      const existing = prev.find((item) => item.key === newItem.key);
      if (existing) {
        return prev.map((item) =>
          item.key === newItem.key ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...newItem, qty: 1 }];
    });
  };

  const removeItem = (key: string) => {
    setItems((prev) => prev.filter((item) => item.key !== key));
  };

  const clearOrder = () => setItems([]);

  const totalItems = items.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <OrderContext.Provider value={{ items, addToOrder, removeItem, clearOrder, totalItems, totalPrice }}>
      {children}
    </OrderContext.Provider>
  );
}

export function useOrder() {
  const context = useContext(OrderContext);
  if (context === undefined) {
    throw new Error('useOrder must be used within an OrderProvider');
  }
  return context;
}
