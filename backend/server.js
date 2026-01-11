import express from "express";
import cors from "cors";

import authRoutes from "./routes/auth.routes.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes); 


app.get("/api/health", (req, res) => {
  res.json({ ok: true, message: "Backend OK" });
});

app.post("/api/orders", (req, res) => {
  const { customer, items } = req.body;

  if (!customer?.fullName || !customer?.phone || !customer?.address || !customer?.city) {
    return res.status(400).json({ message: "Informations client incomplètes." });
  }
  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ message: "Panier vide." });
  }

  for (const it of items) {
    if (!it?.name || typeof it.price !== "number" || typeof it.qty !== "number") {
      return res.status(400).json({ message: "Un produit du panier est invalide." });
    }
    if (it.price < 0 || it.qty <= 0) {
      return res.status(400).json({ message: "Prix/quantité invalide." });
    }
  }

  const total = items.reduce((sum, it) => sum + it.price * it.qty, 0);

  const order = {
    orderId: "ORD-" + Math.floor(100000 + Math.random() * 900000),
    createdAt: new Date().toISOString(),
    customer: {
      fullName: customer.fullName,
      phone: customer.phone,
      address: customer.address,
      city: customer.city,
      payment: customer.payment || "card",
    },
    items: items.map((it) => ({
      id: it.id ?? null,
      name: it.name,
      price: it.price,
      qty: it.qty,
    })),
    total,
    status: "PAID",
  };

  return res.status(201).json({ message: "Achat validé ✅", order });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Backend running on http://localhost:${PORT}`));
