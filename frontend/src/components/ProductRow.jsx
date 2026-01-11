import { motion } from "framer-motion";
import { useCart } from "../context/CartContext";

export default function ProductRow({ p }) {
  const { addToCart } = useCart();

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.01 }}
      className="bg-white border rounded-2xl p-4 shadow-sm flex gap-5 items-center"
    >
      <img
        src={p.image}
        alt={p.name}
        className="w-44 h-28 object-contain rounded-xl bg-gray-50"
      />

      <div className="flex-1">
        <span className="text-xs bg-gray-100 px-2 py-1 rounded-full">
          {p.category}
        </span>
        <h3 className="text-xl font-bold mt-2">{p.name}</h3>
        <p className="text-gray-600 text-sm mt-1">{p.description}</p>
        <p className="text-2xl font-extrabold mt-3">{p.price} €</p>
      </div>

      <div className="flex gap-3">
        <button className="px-4 py-2 rounded-xl border hover:bg-gray-50 transition">
          Voir détails
        </button>

        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => addToCart(p)}   // ✅ HERE
          className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition"
        >
          Add to cart
        </motion.button>
      </div>
    </motion.div>
  );
}
