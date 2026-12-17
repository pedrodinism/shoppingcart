import { createContext, useContext, useState } from "react";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  function addToCart(element) {
    setCart((prev) => {
      const existing = prev.some((e) => e.id === element.id);
      if (existing) {
        return prev.map((e) =>
          e.id === element.id ? { ...e, count: e.count + element.count } : e,
        );
      }
      return [...prev, element];
    });
  }

  function getCount() {
    if (cart.length === 0) {
      return 0;
    }
    return cart.reduce((prev, curr) => prev + curr.count, 0);
  }

  function removeFromCart(id) {
    setCart((prev) => prev.filter((element) => element.id !== id));
  }

  function changeQuantity(productId, amount) {
    setCart((currCart) => {
      return currCart.flatMap((product) => {
        if (product.id !== productId) return [product];
        const newCount = product.count + amount;

        if (newCount <= 0) return [];
        return [{ ...product, count: newCount }];
      });
    });
  }

  return (
    <CartContext.Provider
      value={{ cart, addToCart, getCount, changeQuantity, removeFromCart }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return useContext(CartContext);
}
