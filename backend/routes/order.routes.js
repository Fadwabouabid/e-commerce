import express from "express";
import Order from "../models/Order.js";
import { auth } from "../middleware/auth.js";

const router = express.Router();

// POST /api/orders  { items:[{product,title,price,qty}], total }
router.post("/", auth, async (req, res) => {
  const { items, total } = req.body || {};
  if (!items?.length || total == null) return res.status(400).json({ message: "Invalid order" });

  const order = await Order.create({ user: req.user.id, items, total, status: "pending" });
  res.status(201).json(order);
});

// GET /api/orders/my
router.get("/my", auth, async (req, res) => {
  const orders = await Order.find({ user: req.user.id }).sort({ createdAt: -1 });
  res.json(orders);
});

export default router;
