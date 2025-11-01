import express from "express";
import cors from "cors";
import fs from "fs";
import path from "path";

const app = express();
app.use(cors());
app.use(express.json());

const ORDERS_FILE = path.resolve("./src/data/orders.json");

function readOrders() {
  try {
    const raw = fs.readFileSync(ORDERS_FILE, "utf-8");
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function writeOrders(orders) {
  fs.writeFileSync(ORDERS_FILE, JSON.stringify(orders, null, 2));
}

app.post("/orders", (req, res) => {
  const order = req.body;
  if (!order || !order.items) return res.status(400).json({ error: "Invalid order" });

  const orders = readOrders();
  orders.push(order);
  writeOrders(orders);

  res.status(201).json({ success: true, orderId: order.id });
});

app.get("/orders", (req, res) => {
  res.json(readOrders());
});

const port = process.env.PORT || 3001;
app.listen(port, () => console.log(`Mock API listening on http://localhost:${port}`));
