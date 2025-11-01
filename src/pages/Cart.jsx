import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

export default function Cart() {
  const { cart, removeItem, updateQty, total, placeOrder } = useContext(CartContext);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  if (!cart || cart.length === 0) {
    return (
      <div className="container">
        <h1>Your cart</h1>
        <p>
          Your cart is empty. <Link to="/products">Continue shopping</Link>
        </p>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>Your cart</h1>

      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th style={{ textAlign: "left", padding: 8 }}>Product</th>
            <th style={{ padding: 8 }}>Price</th>
            <th style={{ padding: 8 }}>Qty</th>
            <th style={{ padding: 8 }}>Subtotal</th>
            <th style={{ padding: 8 }}></th>
          </tr>
        </thead>
        <tbody>
          {cart.map((p) => (
            <tr key={p.id} style={{ borderTop: "1px solid #eee" }}>
              <td style={{ padding: 8 }}>
                <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                  <img src={p.image} alt={p.name} style={{ width: 60, height: 60, objectFit: "cover" }} />
                  <div>
                    <div>{p.name}</div>
                    <div style={{ color: "#666", fontSize: 12 }}>{p.category}</div>
                  </div>
                </div>
              </td>
              <td style={{ padding: 8, textAlign: "center" }}>${p.price}</td>
              <td style={{ padding: 8, textAlign: "center" }}>
                <input
                  type="number"
                  min={1}
                  value={p.quantity}
                  onChange={(e) => updateQty(p.id, Math.max(1, Number(e.target.value || 1)))}
                  style={{ width: 60 }}
                />
              </td>
              <td style={{ padding: 8, textAlign: "center" }}>${(p.price * p.quantity).toFixed(2)}</td>
              <td style={{ padding: 8, textAlign: "center" }}>
                <button onClick={() => removeItem(p.id)} className="btn">Remove</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div style={{ marginTop: 16, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <strong>Total: ${total.toFixed(2)}</strong>
        <div style={{ display: "flex", gap: 12 }}>
          <Link to="/products" className="btn">Continue shopping</Link>
          <Link to="/checkout" className="btn">Proceed to Checkout</Link>
        </div>
      </div>

      {message && <p style={{ marginTop: 12 }}>{message}</p>}
    </div>
  );
}
