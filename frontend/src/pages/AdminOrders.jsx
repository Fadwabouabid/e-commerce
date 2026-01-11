import { useEffect, useState } from "react";
import { getAllOrders } from "../api/order.api";

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [err, setErr] = useState("");

  useEffect(() => {
    getAllOrders()
      .then((res) => setOrders(res.data))
      .catch((e) => setErr(e.response?.data?.message || "Error"));
  }, []);

  return (
    <div>
      <h2>Admin Orders</h2>
      {err && <p style={{ color: "red" }}>{err}</p>}
      <pre>{JSON.stringify(orders, null, 2)}</pre>
    </div>
  );
}
