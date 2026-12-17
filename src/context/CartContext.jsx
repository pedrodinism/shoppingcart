import { createContext, useContext, useState } from "react";

const CartContext = createContext();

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

  function changeQuantity(productId, isDecrease) {
    const product = cart.find((element) => element.id === productId);

    if (!product) {
      throw Error("Product not found in CartContext: changeQuantity");
    }
    // there are 3 options, increase quantity by one, decrease by one and remove the product
    if (product.count === 1 && isDecrease) {
      setCart((prev) => prev.filter((element) => element.id != productId));
      return;
    }

    if (!isDecrease || (isDecrease && product.count > 1)) {
      let value = 0;
      if (isDecrease) {
        value = -1;
      } else {
        value = 1;
      }
      setCart((prev) =>
        prev.map((e) =>
          e.id === productId ? { ...e, count: e.count + value } : e,
        ),
      );
      return;
    }
    throw Error("Scenario not defined in CartContext: changeQuantity");
  }

  return (
    <CartContext.Provider
      value={{ cart, setCart, addToCart, getCount, changeQuantity }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
