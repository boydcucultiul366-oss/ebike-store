"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { getProductById, Product } from "@/data/products";
import { STORE_CONFIG } from "@/config/store";

export interface CartEntry {
  productId: string;
  quantity: number;
}

export interface HydratedCartItem {
  product: Product;
  quantity: number;
  lineTotal: number;
}

interface CartContextValue {
  items: HydratedCartItem[];
  itemCount: number;
  subtotal: number;
  shippingCost: number;
  codFee: number;
  total: number;
  isHydrated: boolean;
  addItem: (productId: string, quantity?: number) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
}

const STORAGE_KEY = "ebike_no_cart_v1";

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [entries, setEntries] = useState<CartEntry[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as CartEntry[];
        if (Array.isArray(parsed)) {
          setEntries(
            parsed.filter(
              (item) =>
                typeof item.productId === "string" &&
                typeof item.quantity === "number" &&
                item.quantity > 0 &&
                Boolean(getProductById(item.productId))
            )
          );
        }
      }
    } catch {
      // Ignore storage read errors
    } finally {
      setIsHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    } catch {
      // Ignore storage write errors
    }
  }, [entries, isHydrated]);

  const addItem = (productId: string, quantity = 1) => {
    if (!getProductById(productId) || quantity <= 0) return;
    setEntries((prev) => {
      const existing = prev.find((e) => e.productId === productId);
      if (existing) {
        return prev.map((e) =>
          e.productId === productId
            ? { ...e, quantity: Math.min(10, e.quantity + quantity) }
            : e
        );
      }
      return [...prev, { productId, quantity: Math.min(10, quantity) }];
    });
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(productId);
      return;
    }
    setEntries((prev) =>
      prev.map((e) =>
        e.productId === productId
          ? { ...e, quantity: Math.min(10, quantity) }
          : e
      )
    );
  };

  const removeItem = (productId: string) => {
    setEntries((prev) => prev.filter((e) => e.productId !== productId));
  };

  const clearCart = () => {
    setEntries([]);
  };

  const items: HydratedCartItem[] = entries
    .map((entry) => {
      const product = getProductById(entry.productId);
      if (!product) return null;
      return {
        product,
        quantity: entry.quantity,
        lineTotal: product.price * entry.quantity,
      };
    })
    .filter((item): item is HydratedCartItem => item !== null);

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.lineTotal, 0);
  const shippingCost = items.length > 0 ? STORE_CONFIG.shipping.shippingRate : 0;
  const codFee = items.length > 0 ? STORE_CONFIG.payment.codFee : 0;
  const total = subtotal + shippingCost + codFee;

  return (
    <CartContext.Provider
      value={{
        items,
        itemCount,
        subtotal,
        shippingCost,
        codFee,
        total,
        isHydrated,
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart må brukes innenfor CartProvider");
  }
  return ctx;
}
