import { Link } from "react-router-dom";

export default function ProductCardHorizontal({ product, onAddToCart }) {
  return (
    <article
      className="
        group flex flex-col sm:flex-row gap-6
        bg-white border rounded-2xl
        shadow-sm hover:shadow-xl
        transition-all duration-300
        hover:-translate-y-0.5
        p-4
      "
    >
      {/* IMAGE */}
      <div
        className="
          relative w-full sm:w-60 h-44
          bg-gray-50 rounded-xl overflow-hidden
          flex items-center justify-center
        "
      >
        {product.badge && (
          <span
            className="
              absolute top-3 left-3 z-10
              px-3 py-1 rounded-full text-xs font-medium
              bg-black/80 text-white
              shadow
            "
          >
            {product.badge}
          </span>
        )}

        <img
          src={product.image}
          alt={product.name}
          className="
            w-full h-full object-contain
            transition-transform duration-300
            group-hover:scale-105
          "
          onError={(e) => (e.currentTarget.src = "/images/placeholder.png")}
        />
      </div>

      {/* CONTENT */}
      <div className="flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-3 text-sm text-gray-500">
            <span className="px-2 py-1 rounded-lg bg-gray-100">
              {product.category}
            </span>
          </div>

          <h3 className="mt-2 text-xl font-semibold text-gray-900">
            {product.name}
          </h3>

          <p className="mt-2 text-sm text-gray-600 leading-relaxed">
            {product.description}
          </p>
        </div>

        {/* FOOTER */}
        <div className="mt-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <p className="text-2xl font-bold text-gray-900">
            {product.price} €
          </p>

          <div className="flex gap-3">
            {/* Voir détails */}
            <Link
              to={`/product/${product.id}`}
              className="
                inline-flex items-center justify-center
                px-5 py-2 rounded-xl border
                text-gray-800 hover:bg-gray-50
                transition duration-200
              "
            >
              Voir détails
            </Link>

            {/* Add to cart */}
            <button
              onClick={() => onAddToCart(product)}
              className="
                inline-flex items-center justify-center
                px-5 py-2 rounded-xl
                bg-indigo-600 text-white
                hover:bg-indigo-700
                active:scale-95
                transition duration-200
                shadow-sm hover:shadow
              "
            >
              Add to cart
              
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
