import { useState } from "react";
import { registerUser } from "../api/auth.api";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const onChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setMsg("");

    try {
      const res = await registerUser(form);
      setMsg("✅ Compte créé avec succès !");
      console.log(res.data);
      setTimeout(() => navigate("/login"), 800);
    }  catch (err) {
        console.log("REGISTER ERROR =>", err);
        console.log("RESPONSE =>", err.response?.data);
        console.log("STATUS =>", err.response?.status);
        setMsg(err.response?.data?.message || err.message || "❌ Erreur register");
}

  };

  return (
    <div className="p-6 max-w-md mx-auto">
      <h1 className="text-3xl font-bold mb-4">Register</h1>

      <form onSubmit={submit} className="space-y-3">
        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={onChange}
          className="w-full border p-2 rounded"
          required
        />
        <input
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={onChange}
          className="w-full border p-2 rounded"
          required
        />
        <input
          name="password"
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={onChange}
          className="w-full border p-2 rounded"
          required
        />

        <button className="w-full bg-blue-600 text-white py-2 rounded">
          Create account
        </button>
      </form>

      {msg && <p className="mt-3">{msg}</p>}
    </div>
  );
}
