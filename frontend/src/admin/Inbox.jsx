import { useEffect, useState } from "react";
import api from "../api/axios";

export default function Inbox() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    try {
      setLoading(true);
      const res = await api.get("/messages");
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

  async function markRead(id) {
    try {
      await api.patch(`/messages/${id}/read`);
      await load();
    } catch {
      alert("Failed. Are you logged in?");
    }
  }

  async function remove(id) {
    if (!confirm("Delete this message?")) return;
    try {
      await api.delete(`/messages/${id}`);
      await load();
    } catch {
      alert("Delete failed");
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <h1 className="text-2xl font-bold">Inbox</h1>
        <button
          onClick={load}
          className="rounded-xl border border-line bg-white/5 px-4 py-2 text-white/80 hover:text-white hover:border-neon/40 transition"
        >
          Refresh
        </button>
      </div>

      {loading && <div className="mt-6 text-white/60">Loading...</div>}

      {!loading && items.length === 0 && (
        <div className="mt-6 rounded-2xl border border-line bg-black/30 p-5 text-white/70">
          No messages yet. Contact form submissions will appear here.
        </div>
      )}

      <div className="mt-6 grid gap-4">
        {items.map((m) => (
          <div
            key={m._id}
            className={`rounded-2xl border bg-black/30 p-5 transition ${
              m.status === "new" ? "border-neon/30" : "border-line"
            }`}
          >
            <div className="flex items-start justify-between gap-3 flex-wrap">
              <div>
                <div className="font-semibold">
                  {m.name}{" "}
                  <span className="text-white/50 font-normal">({m.email})</span>
                </div>
                <div className="mt-1 text-sm text-white/50">
                  {new Date(m.createdAt).toLocaleString()}
                </div>
              </div>

              <div className="flex gap-2">
                {m.status === "new" && (
                  <button
                    onClick={() => markRead(m._id)}
                    className="rounded-xl border border-neon/30 bg-neon/10 px-4 py-2 text-white/85 hover:border-neon/60 transition"
                  >
                    Mark Read
                  </button>
                )}
                <button
                  onClick={() => remove(m._id)}
                  className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-2 text-red-200 hover:text-white hover:border-red-400 transition"
                >
                  Delete
                </button>
              </div>
            </div>

            <div className="mt-4 text-white/80 whitespace-pre-wrap">
              {m.message}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
