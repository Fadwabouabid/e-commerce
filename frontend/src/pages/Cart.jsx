import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { cartItems, removeFromCart, updateQty, total } = useCart();
  const navigate = useNavigate();

  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Cart</h1>

        <Link to="/" className="text-indigo-600 hover:underline">
          ← Continue shopping
        </Link>
      </div>

      {/* ✅ panier vide */}
      {cartItems.length === 0 ? (
        <div className="bg-white border rounded-2xl p-8 text-center text-gray-600">
          Votre panier est vide.
        </div>
      ) : (
        <div className="space-y-4">
          {/* ✅ liste produits */}
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="bg-white border rounded-2xl p-4 flex items-center gap-4"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-20 h-20 object-contain bg-gray-50 rounded-xl"
                onError={(e) => {
                  e.currentTarget.src = "https://via.placeholder.com/80";
                }}
              />

              <div className="flex-1">
                <p className="font-semibold text-lg">{item.name}</p>
                <p className="text-gray-600">{item.price} €</p>
              </div>

              <input
                type="number"
                min={1}
                value={item.qty}
                onChange={(e) => updateQty(item.id, e.target.value)}
                className="w-20 border rounded-lg px-3 py-2"
              />

              <button
                onClick={() => removeFromCart(item.id)}
                className="px-4 py-2 rounded-xl bg-red-500 text-white hover:opacity-90 transition"
              >
                Remove
              </button>
            </div>
          ))}

          {/* ✅ total + bouton checkout */}
          <div className="flex items-center justify-between pt-6">
            <p className="text-xl font-bold">Total : {total} €</p>

            <button
              onClick={() => navigate("/checkout")}
              className="px-6 py-3 rounded-xl bg-indigo-600 text-white font-semibold hover:opacity-90 transition"
            >
              Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
