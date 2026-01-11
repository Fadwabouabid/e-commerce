import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import axios from "axios";

export default function Checkout() {
  const { cartItems, total, clearCart } = useCart();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    address: "",
    city: "",
  });

  const onChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submitOrder = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:5000/api/orders", {
        customer: form,
        items: cartItems,
      });

      clearCart(); // 🧹 vider le panier
      navigate("/success", { state: res.data.order });
    } catch (err) {
      alert(err.response?.data?.message || "Erreur commande");
    }
  };

  return (
    <div className="max-w-xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Checkout</h1>

      <form onSubmit={submitOrder} className="space-y-4">
        <input
          name="fullName"
          placeholder="Nom complet"
          onChange={onChange}
          required
          className="w-full border p-3 rounded"
        />
        <input
          name="phone"
          placeholder="Téléphone"
          onChange={onChange}
          required
          className="w-full border p-3 rounded"
        />
        <input
          name="address"
          placeholder="Adresse"
          onChange={onChange}
          required
          className="w-full border p-3 rounded"
        />
        <input
          name="city"
          placeholder="Ville"
          onChange={onChange}
          required
          className="w-full border p-3 rounded"
        />

        <button className="w-full bg-indigo-600 text-white py-3 rounded-xl font-semibold">
          Valider la commande ({total} €)
        </button>
      </form>
    </div>
  );
}
