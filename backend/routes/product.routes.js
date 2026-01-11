import express from "express";
import Product from "../models/Product.js";
import { auth, adminOnly } from "../middleware/auth.js";

const router = express.Router();

// GET /api/products?q=shoe&category=men
router.get("/", async (req, res) => {
  const { q = "", category = "" } = req.query;
  const filter = {
    ...(category ? { category } : {}),
    ...(q ? { title: { $regex: q, $options: "i" } } : {})
  };
  const products = await Product.find(filter).sort({ createdAt: -1 });
  res.json(products);
});

// GET /api/products/:id
router.get("/:id", async (req, res) => {
  const p = await Product.findById(req.params.id);
  if (!p) return res.status(404).json({ message: "Product not found" });
  res.json(p);
});

// ADMIN: POST /api/products
router.post("/", auth, adminOnly, async (req, res) => {
  const { title, price, description, image, category, stock } = req.body || {};
  if (!title || price == null) return res.status(400).json({ message: "title & price required" });

  const p = await Product.create({ title, price, description, image, category, stock });
  res.status(201).json(p);
});

export default router;
