import { useLocation, Link } from "react-router-dom";

export default function Success() {
  const { state: order } = useLocation();

  if (!order) {
    return <p className="text-center mt-10">Commande introuvable</p>;
  }

  return (
    <div className="max-w-3xl mx-auto text-center">
      <h1 className="text-4xl font-bold text-green-600 mb-4">
        ✅ Commande validée
      </h1>

      <p className="mb-4">Merci pour votre achat !</p>

      <div className="bg-white border rounded-xl p-6 text-left">
        <p><strong>Commande :</strong> {order.orderId}</p>
        <p><strong>Date :</strong> {new Date(order.createdAt).toLocaleString()}</p>
        <p><strong>Total :</strong> {order.total} €</p>
        <p><strong>Statut :</strong> {order.status}</p>
      </div>

      <Link
        to="/"
        className="inline-block mt-6 px-6 py-3 bg-indigo-600 text-white rounded-xl"
      >
        Retour à la boutique
      </Link>
    </div>
  );
}
