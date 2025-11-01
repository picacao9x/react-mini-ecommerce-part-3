import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

export default function Header() {
  const { cart } = useContext(CartContext);
  const count = cart ? cart.reduce((s, p) => s + (p.quantity || 0), 0) : 0;

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        background: "#f8f8f8",
        borderBottom: "1px solid #ddd",
        padding: "1rem",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <div style={{ display: "flex", gap: "1rem" }}>
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/category/phone">Phone</Link>
        <Link to="/category/laptop">Laptop</Link>
      </div>
      <Link to="/cart">Cart ({count})</Link>
    </header>
  );
}
