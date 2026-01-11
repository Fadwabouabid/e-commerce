import { useEffect, useState } from "react";
import { createProduct, deleteProduct, getProducts, updateProduct } from "../api/product.api";

export default function AdminProducts() {
  const [items, setItems] = useState([]);
  const [msg, setMsg] = useState("");
  const [form, setForm] = useState({ name: "", price: "", description: "" });

  const load = async () => {
    const res = await getProducts();
    setItems(res.data);
  };

  useEffect(() => { load(); }, []);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const add = async () => {
    setMsg("");
    try {
      await createProduct({ ...form, price: Number(form.price) });
      setForm({ name: "", price: "", description: "" });
      await load();
      setMsg("✅ Product created");
    } catch (e) {
      setMsg(e.response?.data?.message || "❌ Error");
    }
  };

  const remove = async (id) => {
    await deleteProduct(id);
    await load();
  };

  const quickUpdateName = async (p) => {
    const newName = prompt("New name:", p.name);
    if (!newName) return;
    await updateProduct(p._id, { name: newName });
    await load();
  };

  return (
    <div>
      <h2>Admin Products</h2>
      {msg && <p>{msg}</p>}

      <div style={{ border: "1px solid #ddd", padding: 12, marginBottom: 12 }}>
        <h4>Create product</h4>
        <input name="name" placeholder="Name" value={form.name} onChange={onChange} />
        <br /><br />
        <input name="price" placeholder="Price" value={form.price} onChange={onChange} />
        <br /><br />
        <textarea name="description" placeholder="Description" value={form.description} onChange={onChange} />
        <br /><br />
        <button onClick={add}>Add</button>
      </div>

      {items.map((p) => (
        <div key={p._id} style={{ borderBottom: "1px solid #eee", padding: 8 }}>
          <b>{p.name}</b> — {p.price} DT
          <div style={{ display: "flex", gap: 8, marginTop: 6 }}>
            <button onClick={() => quickUpdateName(p)}>Edit name</button>
            <button onClick={() => remove(p._id)}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
}
