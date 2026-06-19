"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import type { MenuItem } from "@/lib/data/seed";

export interface CartItem extends MenuItem {
  quantity: number;
}

export interface OrderDetails {
  id: string;
  customerName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  pincode: string;
  items: CartItem[];
  subtotal: number;
  total: number;
  createdAt: string;
}

interface CartContextValue {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  total: number;
  orders: OrderDetails[];
  addItem: (item: MenuItem) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  createOrder: (order: Omit<OrderDetails, "id" | "createdAt">) => OrderDetails;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

const CART_STORAGE_KEY = "brew-and-bloom-cart";
const ORDERS_STORAGE_KEY = "brew-and-bloom-orders";

function safeParse<T>(value: string | null, fallback: T): T {
  if (!value) return fallback;
  try {
    return JSON.parse(value) as T;
  } catch {
    return fallback;
  }
}

function loadStorageItem<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  return safeParse<T>(window.localStorage.getItem(key), fallback);
}

function saveStorageItem<T>(key: string, value: T) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(key, JSON.stringify(value));
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<OrderDetails[]>([]);

  useEffect(() => {
    setItems(loadStorageItem<CartItem[]>(CART_STORAGE_KEY, []));
    setOrders(loadStorageItem<OrderDetails[]>(ORDERS_STORAGE_KEY, []));
  }, []);

  useEffect(() => {
    saveStorageItem(CART_STORAGE_KEY, items);
  }, [items]);

  useEffect(() => {
    saveStorageItem(ORDERS_STORAGE_KEY, orders);
  }, [orders]);

  const itemCount = useMemo(
    () => items.reduce((count, item) => count + item.quantity, 0),
    [items],
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items],
  );

  const total = useMemo(() => subtotal + subtotal * 0.08, [subtotal]);

  const addItem = (item: MenuItem) => {
    setItems((current) => {
      const existing = current.find((cartItem) => cartItem.id === item.id);
      if (existing) {
        return current.map((cartItem) =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem,
        );
      }
      return [...current, { ...item, quantity: 1 }];
    });
  };

  const removeItem = (id: string) => {
    setItems((current) => current.filter((item) => item.id !== id));
  };

  const updateQuantity = (id: string, quantity: number) => {
    setItems((current) =>
      current
        .map((item) =>
          item.id === id ? { ...item, quantity: Math.max(1, quantity) } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const createOrder = (order: Omit<OrderDetails, "id" | "createdAt">) => {
    const newOrder: OrderDetails = {
      ...order,
      id: `order-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    setOrders((current) => [newOrder, ...current]);
    setItems([]);
    return newOrder;
  };

  const value = {
    items,
    itemCount,
    subtotal,
    total,
    orders,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    createOrder,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }
  return context;
}
