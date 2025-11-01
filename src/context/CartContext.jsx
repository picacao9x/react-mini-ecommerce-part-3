import React, { createContext, useEffect, useState } from "react";

export const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try {
      const raw = localStorage.getItem("cart");
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("cart", JSON.stringify(cart));
    } catch (e) {
      // ignore
    }
  }, [cart]);

  const addItem = (product, qty = 1) => {
    setCart((prev) => {
      const idx = prev.findIndex((p) => p.id === product.id);
      if (idx !== -1) {
        const copy = [...prev];
        copy[idx] = { ...copy[idx], quantity: copy[idx].quantity + qty };
        return copy;
      }
      return [...prev, { ...product, quantity: qty }];
    });
  };

  const removeItem = (id) => setCart((prev) => prev.filter((p) => p.id !== id));

  const updateQty = (id, quantity) =>
    setCart((prev) => prev.map((p) => (p.id === id ? { ...p, quantity } : p)));

  const clearCart = () => setCart([]);

  const total = cart.reduce((s, p) => s + (p.price || 0) * (p.quantity || 0), 0);

  const placeOrder = async (customer = { name: "Guest" }) => {
    if (!cart || cart.length === 0) throw new Error("Cart is empty");

    const order = {
      id: Date.now(),
      createdAt: new Date().toISOString(),
      customer,
      items: cart,
      total,
    };

    const res = await fetch("http://localhost:3001/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(order),
    });

    if (!res.ok) {
      const txt = await res.text();
      throw new Error(`Failed to place order: ${txt}`);
    }

    const data = await res.json();
    clearCart();
    return data;
  };

  return (
    <CartContext.Provider value={{ cart, addItem, removeItem, updateQty, clearCart, total, placeOrder }}>
      {children}
    </CartContext.Provider>
  );
}

export default CartContext;
