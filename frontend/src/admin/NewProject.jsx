import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import GlowButton from "../components/GlowButton";

export default function NewProject() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "",
    category: "Web",
    description: "",
    tags: "React, Tailwind, Motion",
    imageUrl: "",
    liveUrl: "",
    featured: false,
  });
  const [status, setStatus] = useState({ type: "idle", msg: "" });

  const onChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((p) => ({ ...p, [name]: type === "checkbox" ? checked : value }));
  };

  const submit = async (e) => {
    e.preventDefault();
    setStatus({ type: "loading", msg: "Saving..." });

    try {
      const payload = {
        ...form,
        tags: form.tags
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
      };
      const res = await api.post("/projects", payload);
      if (res.data?.success) {
        navigate("/admin/projects");
      } else {
        setStatus({ type: "err", msg: "Save failed" });
      }
    } catch {
      setStatus({ type: "err", msg: "Save failed. Check token/login." });
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold">New Project</h1>
      <p className="mt-2 text-white/70">Dummy fields included — replace anytime.</p>

      <form onSubmit={submit} className="mt-6 grid gap-4 max-w-2xl">
        <input
          name="title"
          value={form.title}
          onChange={onChange}
          required
          placeholder="Project title"
          className="w-full rounded-xl border border-line bg-black/40 px-4 py-3 outline-none focus:border-neon/60"
        />

        <select
          name="category"
          value={form.category}
          onChange={onChange}
          className="w-full rounded-xl border border-line bg-black/40 px-4 py-3 outline-none focus:border-neon/60"
        >
          <option>Web</option>
          <option>App</option>
          <option>Shopify</option>
          <option>Design</option>
        </select>

        <textarea
          name="description"
          value={form.description}
          onChange={onChange}
          required
          rows={5}
          placeholder="Short description"
          className="w-full rounded-xl border border-line bg-black/40 px-4 py-3 outline-none focus:border-neon/60"
        />

        <input
          name="tags"
          value={form.tags}
          onChange={onChange}
          placeholder="Tags (comma separated)"
          className="w-full rounded-xl border border-line bg-black/40 px-4 py-3 outline-none focus:border-neon/60"
        />

        <input
          name="imageUrl"
          value={form.imageUrl}
          onChange={onChange}
          placeholder="Image URL (optional)"
          className="w-full rounded-xl border border-line bg-black/40 px-4 py-3 outline-none focus:border-neon/60"
        />

        <input
          name="liveUrl"
          value={form.liveUrl}
          onChange={onChange}
          placeholder="Live URL (optional)"
          className="w-full rounded-xl border border-line bg-black/40 px-4 py-3 outline-none focus:border-neon/60"
        />

        <label className="flex items-center gap-2 text-white/80">
          <input
            type="checkbox"
            name="featured"
            checked={form.featured}
            onChange={onChange}
          />
          Featured
        </label>

        <div className="flex items-center gap-4 flex-wrap">
          <GlowButton type="submit">
            {status.type === "loading" ? "Saving..." : "Save Project"}
          </GlowButton>
          <div className={`text-sm ${status.type === "err" ? "text-red-400" : "text-white/60"}`}>
            {status.msg}
          </div>
        </div>
      </form>
    </div>
  );
}
