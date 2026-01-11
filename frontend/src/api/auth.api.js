import axios from "axios";

/**
 * Instance Axios centrale
 * → facilite la connexion frontend ↔ backend
 */
const API = axios.create({
  baseURL: "http://localhost:5000", // backend
  headers: {
    "Content-Type": "application/json",
  },
});

/**
 * =========================
 * AUTHENTIFICATION
 * =========================
 */

// Register
export const registerUser = async (data) => {
  const res = await API.post("/api/auth/register", data);
  return res.data;
};

// Login
export const loginUser = async (data) => {
  const res = await API.post("/api/auth/login", data);
  return res.data;
};

// Get current user (optionnel)
export const getProfile = async (token) => {
  const res = await API.get("/api/auth/me", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return res.data;
};

// Logout (frontend only)
export const logoutUser = () => {
  localStorage.removeItem("token");
};

export default API;
