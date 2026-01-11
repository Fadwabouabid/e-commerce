import { Router } from "express";

const router = Router();

// petite "fake DB" en mémoire (juste pour test)
const users = [];

// ✅ REGISTER: POST /api/auth/register
router.post("/register", (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: "Champs manquants." });
  }

  const exists = users.find((u) => u.email === email);
  if (exists) {
    return res.status(409).json({ message: "Email déjà utilisé." });
  }

  const newUser = {
    id: "U-" + Math.floor(100000 + Math.random() * 900000),
    name,
    email,
    password, // ⚠️ pour test فقط (plus tard on hash)
    createdAt: new Date().toISOString(),
  };

  users.push(newUser);

  return res.status(201).json({
    message: "Compte créé ✅",
    user: { id: newUser.id, name: newUser.name, email: newUser.email },
  });
});

// ✅ LOGIN: POST /api/auth/login
router.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Champs manquants." });
  }

  const user = users.find((u) => u.email === email && u.password === password);
  if (!user) {
    return res.status(401).json({ message: "Email ou mot de passe incorrect." });
  }

  // token fake (plus tard JWT)
  const token = "TOKEN-" + Math.floor(100000 + Math.random() * 900000);

  return res.json({
    message: "Login OK ✅",
    token,
    user: { id: user.id, name: user.name, email: user.email },
  });
});

export default router;
