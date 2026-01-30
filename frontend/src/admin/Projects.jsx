import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";

export default function Projects() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    try {
      setLoading(true);
      const res = await api.get("/projects");
      setItems(res.data?.data || []);
    } catch {
      setItems([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function remove(id) {
    if (!confirm("Delete this project?")) return;
    try {
      await api.delete(`/projects/${id}`);
      await load();
    } catch {
      alert("Delete failed. Are you logged in?");
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <h1 className="text-2xl font-bold">Projects</h1>
        <Link
          to="/admin/projects/new"
          className="rounded-xl border border-line bg-white/5 px-4 py-2 text-white/80 hover:text-white hover:border-neon/40 transition"
        >
          + New Project
        </Link>
      </div>

      {loading && <div className="mt-6 text-white/60">Loading...</div>}

      {!loading && items.length === 0 && (
        <div className="mt-6 rounded-2xl border border-line bg-black/30 p-5 text-white/70">
          No projects yet. Add one using <span className="text-neon">New Project</span>.
        </div>
      )}

      <div className="mt-6 grid gap-4">
        {items.map((p) => (
          <div
            key={p._id}
            className="rounded-2xl border border-line bg-black/30 p-5 hover:border-neon/30 transition"
          >
            <div className="flex items-start justify-between gap-3 flex-wrap">
              <div>
                <div className="text-neon/90 text-sm">{p.category}</div>
                <div className="text-lg font-semibold">{p.title}</div>
                <div className="mt-2 text-white/70">{p.description}</div>
              </div>

              <div className="flex gap-2">
                <Link
                  to={`/admin/projects/${p._id}/edit`}
                  className="rounded-xl border border-line bg-white/5 px-4 py-2 text-white/80 hover:text-white hover:border-neon/40 transition"
                >
                  Edit
                </Link>
                <button
                  onClick={() => remove(p._id)}
                  className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-2 text-red-200 hover:text-white hover:border-red-400 transition"
                >
                  Delete
                </button>
              </div>
            </div>

            {Array.isArray(p.tags) && p.tags.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="text-xs rounded-full border border-line bg-black/40 px-3 py-1 text-white/70"
                  >
                    {t}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
