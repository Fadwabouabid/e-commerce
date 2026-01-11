import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { cartItems } = useCart();

  // ✅ total articles = somme des qty
  const cartCount = cartItems.reduce((sum, item) => sum + item.qty, 0);

  const linkClass = ({ isActive }) =>
    "px-3 py-2 rounded-lg transition " +
    (isActive ? "bg-indigo-600 text-white" : "text-gray-700 hover:bg-gray-100");

  return (
    <header className="sticky top-0 z-50 bg-white border-b">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="font-bold text-xl flex items-center gap-2">
          🛍️ <span>MERN Shop</span>
        </Link>

        <nav className="flex items-center gap-2">
          <NavLink to="/" className={linkClass}>Home</NavLink>
          <NavLink to="/register" className={linkClass}>Register</NavLink>
          <NavLink to="/checkout" className={linkClass}>Checkout</NavLink>
          <NavLink to="/login" className={linkClass}>Login</NavLink>

          <NavLink
            to="/cart"
            className={({ isActive }) =>
              "ml-2 px-4 py-2 rounded-xl flex items-center gap-2 transition " +
              (isActive ? "bg-indigo-600 text-white" : "bg-indigo-600 text-white hover:opacity-90")
            }
          >
            Cart
            <span className="min-w-[28px] h-7 px-2 rounded-full bg-white/20 flex items-center justify-center text-sm font-semibold">
              {cartCount}
            </span>
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
