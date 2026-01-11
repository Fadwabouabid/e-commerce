// ✅ 1) IMPORT DU CONTEXT (TOUJOURS EN HAUT)
import { useCart } from "../context/CartContext";

// ✅ 2) COMPONENT PRODUIT
export default function ProductCard({ product }) {
  // ✅ 3) ICI EXACTEMENT
  const { addToCart } = useCart();

  return (
    <div className="bg-white border rounded-2xl p-5 shadow-sm flex flex-col">
      
      {/* IMAGE PRODUIT */}
      <img
        src={product.image}
        alt={product.name}
        className="h-40 w-full object-contain bg-gray-50 rounded-xl mb-4"
      />

      {/* INFOS PRODUIT */}
      <span className="text-xs text-gray-500">{product.category}</span>
      <h3 className="text-lg font-bold mt-1">{product.name}</h3>
      <p className="text-gray-600 text-sm mt-1">{product.price} €</p>

      {/* ✅ BOUTON ADD TO CART */}
      <button
        onClick={() => addToCart(product)}   // ✅ ICI EXACTEMENT
        className="mt-4 w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-xl font-semibold transition active:scale-95"
      >
        Add to cart
      </button>
    </div>
  );
}
