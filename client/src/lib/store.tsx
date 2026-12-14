import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { Product } from "@/data/catalog";

export type CartLine = { product: Product; quantity: number; size?: string };

type StoreContextValue = {
  cart: CartLine[];
  wishlist: string[];
  cartCount: number;
  cartTotal: number;
  addToCart: (product: Product, size?: string) => void;
  removeFromCart: (productId: string, size?: string) => void;
  updateQuantity: (productId: string, quantity: number, size?: string) => void;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  clearCart: () => void;
};

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

const readStorage = <T,>(key: string, fallback: T): T => {
  try {
    const stored = localStorage.getItem(key);
    return stored ? (JSON.parse(stored) as T) : fallback;
  } catch {
    return fallback;
  }
};

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>(() => readStorage<CartLine[]>("atelier-noir-cart", []));
  const [wishlist, setWishlist] = useState<string[]>(() => readStorage<string[]>("atelier-noir-wishlist", []));

  useEffect(() => localStorage.setItem("atelier-noir-cart", JSON.stringify(cart)), [cart]);
  useEffect(() => localStorage.setItem("atelier-noir-wishlist", JSON.stringify(wishlist)), [wishlist]);

  const addToCart = (product: Product, size?: string) => {
    setCart((current) => {
      const existing = current.find((line) => line.product.id === product.id && line.size === size);
      if (existing) {
        return current.map((line) =>
          line.product.id === product.id && line.size === size ? { ...line, quantity: line.quantity + 1 } : line,
        );
      }
      return [...current, { product, quantity: 1, size }];
    });
  };

  const removeFromCart = (productId: string, size?: string) => {
    setCart((current) => current.filter((line) => !(line.product.id === productId && line.size === size)));
  };

  const updateQuantity = (productId: string, quantity: number, size?: string) => {
    if (quantity <= 0) return removeFromCart(productId, size);
    setCart((current) => current.map((line) => line.product.id === productId && line.size === size ? { ...line, quantity } : line));
  };

  const toggleWishlist = (productId: string) => {
    setWishlist((current) => current.includes(productId) ? current.filter((id) => id !== productId) : [...current, productId]);
  };

  const value = useMemo<StoreContextValue>(() => ({
    cart,
    wishlist,
    cartCount: cart.reduce((sum, line) => sum + line.quantity, 0),
    cartTotal: cart.reduce((sum, line) => sum + line.product.price * line.quantity, 0),
    addToCart,
    removeFromCart,
    updateQuantity,
    toggleWishlist,
    isWishlisted: (productId: string) => wishlist.includes(productId),
    clearCart: () => setCart([]),
  }), [cart, wishlist]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) throw new Error("useStore must be used within StoreProvider");
  return context;
};
