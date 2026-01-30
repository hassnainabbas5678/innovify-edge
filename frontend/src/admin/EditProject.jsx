import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api/axios";
import GlowButton from "../components/GlowButton";

export default function EditProject() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    category: "Web",
    description: "",
    tags: "",
    imageUrl: "",
    liveUrl: "",
    featured: false,
  });

  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState({ type: "idle", msg: "" });

  useEffect(() => {
    async function load() {
      try {
        const res = await api.get(`/projects/${id}`);
        const p = res.data?.data;

        setForm({
          title: p?.title || "",
          category: p?.category || "Web",
          description: p?.description || "",
          tags: Array.isArray(p?.tags) ? p.tags.join(", ") : "",
          imageUrl: p?.imageUrl || "",
          liveUrl: p?.liveUrl || "",
          featured: Boolean(p?.featured),
        });
      } catch (err) {
        alert("Failed to load project");
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [id]);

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

      const res = await api.put(`/projects/${id}`, payload);
      if (res.data?.success) {
        navigate("/admin/projects");
      } else {
        setStatus({ type: "err", msg: "Update failed" });
      }
    } catch {
      setStatus({ type: "err", msg: "Update failed. Check login/token." });
    }
  };

  if (loading) {
    return <div className="text-white/60">Loading project…</div>;
  }

  return (
    <div>
      <h1 className="text-2xl font-bold">Edit Project</h1>
      <p className="mt-2 text-white/70">Update project details.</p>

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
          rows={5}
          required
          placeholder="Project description"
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
          placeholder="Image URL"
          className="w-full rounded-xl border border-line bg-black/40 px-4 py-3 outline-none focus:border-neon/60"
        />

        <input
          name="liveUrl"
          value={form.liveUrl}
          onChange={onChange}
          placeholder="Live URL"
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

        <div className="flex items-center gap-4">
          <GlowButton type="submit">
            {status.type === "loading" ? "Saving…" : "Update Project"}
          </GlowButton>
          <span className="text-sm text-white/60">{status.msg}</span>
        </div>
      </form>
    </div>
  );
}
