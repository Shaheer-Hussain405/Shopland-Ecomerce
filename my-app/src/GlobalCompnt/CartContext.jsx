import React, { createContext, useContext, useState } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (product) => {
    setCartItems((prev) => [...prev, product]);
  };
  const removeItem = (product) => {
    setCartItems((prev) => prev.filter((item) => item.id !== product.id));
  };
  const clearCart = () => {
    setTimeout(() => {
      setCartItems([]);
    }, 500);
  };
  const orderPlace = () => {
    setTimeout(() => {
      setCartItems([]);
    }, 1200);
  };

  return (
    <CartContext.Provider
      value={{ cartItems, addToCart, removeItem, orderPlace, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
