import { useParams, Link } from "react-router-dom";
import { products } from "../data/products";

export default function ProductDetails() {
  const { id } = useParams();
  const product = products.find((p) => String(p.id) === String(id));

  if (!product) return <p className="p-6">Produit introuvable</p>;

  return (
    <section className="max-w-4xl mx-auto px-6 py-10">
      <Link to="/" className="text-indigo-600 hover:underline">
        ← Retour
      </Link>

      <div className="mt-6 bg-white border rounded-2xl p-6 shadow-sm">
        <div className="w-full h-72 bg-gray-50 rounded-xl overflow-hidden flex items-center justify-center">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-contain"
          />
        </div>

        <h1 className="mt-5 text-3xl font-bold">{product.name}</h1>
        <p className="mt-2 text-gray-600">{product.description}</p>
        <p className="mt-4 text-2xl font-bold">{product.price} €</p>
      </div>
    </section>
  );
}
