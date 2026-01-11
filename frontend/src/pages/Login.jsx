import { useState } from "react";
import { useNavigate } from "react-router-dom";
// import { loginUser } from "../api/auth.api"; // si tu l'as

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const onChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setMsg("");

    try {
      // ✅ si tu as backend login:
      // const res = await loginUser(form);

      setMsg("✅ Connecté !");
      setTimeout(() => navigate("/"), 600);
    } catch (err) {
      setMsg(err.response?.data?.message || "❌ Erreur login");
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-6">
      <div className="w-full max-w-md bg-white border rounded-2xl p-6 shadow-sm">
        <h1 className="text-3xl font-bold mb-2">Login</h1>
        <p className="text-gray-600 mb-6">Connecte-toi pour continuer.</p>

        <form onSubmit={submit} className="space-y-3">
          <input
            name="email"
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={onChange}
            className="w-full border p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400"
            required
          />
          <input
            name="password"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={onChange}
            className="w-full border p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400"
            required
          />

          <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-semibold transition">
            Se connecter
          </button>
        </form>

        {msg && <p className="mt-4 text-sm">{msg}</p>}
      </div>
    </div>
  );
}
