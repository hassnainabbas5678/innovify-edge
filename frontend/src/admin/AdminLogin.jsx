import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import { setToken } from "../utils/auth";
import GlowButton from "../components/GlowButton";
import Reveal from "../components/Reveal";

export default function AdminLogin() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "admin@innovifyedge.com", password: "Admin12345!" });
  const [status, setStatus] = useState({ type: "idle", msg: "" });

  const onChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setStatus({ type: "loading", msg: "Logging in..." });

    try {
      const res = await api.post("/auth/login", form);
      if (res.data?.success && res.data?.token) {
        setToken(res.data.token);
        navigate("/admin");
      } else {
        setStatus({ type: "err", msg: "Invalid credentials" });
      }
    } catch {
      setStatus({ type: "err", msg: "Login failed. Check backend + .env admin seed." });
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center px-6">
      <div className="w-full max-w-md rounded-2xl border border-line bg-white/5 p-6">
        <Reveal>
          <h1 className="text-3xl font-bold">
            <span className="text-neon">Admin</span> Login
          </h1>
          <p className="mt-2 text-white/70 text-sm">
            Default demo credentials prefilled — change later.
          </p>
        </Reveal>

        <form onSubmit={submit} className="mt-6 space-y-4">
          <input
            name="email"
            value={form.email}
            onChange={onChange}
            type="email"
            required
            placeholder="Email"
            className="w-full rounded-xl border border-line bg-black/40 px-4 py-3 outline-none focus:border-neon/60"
          />
          <input
            name="password"
            value={form.password}
            onChange={onChange}
            type="password"
            required
            placeholder="Password"
            className="w-full rounded-xl border border-line bg-black/40 px-4 py-3 outline-none focus:border-neon/60"
          />

          <div className="flex items-center gap-4">
            <GlowButton type="submit">
              {status.type === "loading" ? "Logging in..." : "Login"}
            </GlowButton>
            <div className={`text-sm ${status.type === "err" ? "text-red-400" : "text-white/60"}`}>
              {status.msg}
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
