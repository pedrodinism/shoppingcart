import { createContext, useContext, useState } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  function addToCart(element) {
    console.log(element);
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
    console.log(cart);
    if (cart.length === 0) {
      return 0;
    }
    return cart.reduce((prev, curr) => prev + curr.count, 0);
  }

  return (
    <CartContext.Provider value={{ cart, setCart, addToCart, getCount }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
