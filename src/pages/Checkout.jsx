import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

export default function Checkout() {
  const { cart, total, placeOrder } = useContext(CartContext);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [orderId, setOrderId] = useState(null);

  if (!cart || cart.length === 0) {
    return (
      <div className="container">
        <h2>Checkout</h2>
        <p>Your cart is empty. <Link to="/products">Continue shopping</Link></p>
      </div>
    );
  }

  const handlePlaceOrder = async () => {
    setMessage("");
    if (!name.trim() || !email.trim()) {
      setMessage("Please provide your name and email.");
      return;
    }
    setLoading(true);
    try {
      const res = await placeOrder({ name: name.trim(), email: email.trim(), address: address.trim() });
      if (res && (res.orderId || res.orderId === 0)) {
        setOrderId(res.orderId);
        setMessage("Order placed successfully. Order ID: " + res.orderId);
      } else if (res && res.orderId) {
        setOrderId(res.orderId);
        setMessage("Order placed successfully. Order ID: " + res.orderId);
      } else {
        setMessage("Order placed successfully.");
      }
      setName(""); setEmail(""); setAddress("");
    } catch (e) {
      setMessage("Error: " + e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h2>Checkout</h2>

      <div style={{ marginBottom: 16 }}>
        <h4>Order summary</h4>
        <ul>
          {cart.map((p) => (
            <li key={p.id}>{p.name} x {p.quantity} — ${ (p.price * p.quantity).toFixed(2) }</li>
          ))}
        </ul>
        <strong>Total: ${total.toFixed(2)}</strong>
      </div>

      <div style={{ padding: 12, border: "1px solid #eee", borderRadius: 6 }}>
        <h4>Your information</h4>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <input placeholder="Full name" value={name} onChange={(e)=>setName(e.target.value)} style={{ flex: "1 1 200px", padding:8 }} />
          <input placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} style={{ flex: "1 1 200px", padding:8 }} />
          <input placeholder="Address (optional)" value={address} onChange={(e)=>setAddress(e.target.value)} style={{ flex: "1 1 400px", padding:8 }} />
        </div>

        <div style={{ marginTop:12, display: "flex", gap:12 }}>
          <Link to="/cart" className="btn">Back to cart</Link>
          <button onClick={handlePlaceOrder} className="btn" disabled={loading}>{loading ? 'Placing...' : 'Place Order'}</button>
        </div>

        {message && <p style={{ marginTop:12 }}>{message}</p>}
        {orderId && <p>Thank you — your order ID is <strong>{orderId}</strong>.</p>}
      </div>
    </div>
  );
}
