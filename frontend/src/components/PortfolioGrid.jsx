import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Reveal from "./Reveal";
import api from "../api/axios";

const categories = ["All", "Web", "App", "Shopify", "Design"];

export default function PortfolioGrid() {
  const [active, setActive] = useState("All");
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    try {
      setLoading(true);
      const res = await api.get(`/projects${active !== "All" ? `?category=${active}` : ""}`);
      setProjects(res.data?.data || []);
    } catch {
      setProjects([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  const empty = useMemo(() => !loading && projects.length === 0, [loading, projects]);

  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <Reveal>
        <h2 className="text-3xl md:text-4xl font-bold">Portfolio</h2>
        <p className="mt-3 text-white/70">
          Admin panel se projects add karo — yahan automatically show honge.
        </p>
      </Reveal>

      <div className="mt-8 flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setActive(c)}
            className={`rounded-full px-4 py-2 border transition ${
              active === c
                ? "border-neon/60 bg-neon/10 text-white"
                : "border-line bg-white/5 text-white/70 hover:text-white hover:border-neon/40"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {loading && (
        <div className="mt-10 text-white/60">Loading projects...</div>
      )}

      {empty && (
        <div className="mt-10 rounded-2xl border border-line bg-white/5 p-6 text-white/70">
          No projects found. Add some from <span className="text-neon">Admin Panel</span>.
        </div>
      )}

      <motion.div layout className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        <AnimatePresence mode="popLayout">
          {projects.map((p) => (
            <motion.div
              layout
              key={p._id}
              initial={{ opacity: 0, scale: 0.97, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: -10 }}
              transition={{ duration: 0.25 }}
              className="rounded-2xl border border-line bg-white/5 p-6 hover:border-neon/45 transition"
            >
              <div className="text-sm text-neon/90">{p.category}</div>
              <div className="mt-2 text-lg font-semibold">{p.title}</div>
              <p className="mt-3 text-white/70">{p.description}</p>

              {Array.isArray(p.tags) && p.tags.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="text-xs rounded-full border border-line bg-black/30 px-3 py-1 text-white/70"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              )}

              <div className="mt-5 flex gap-3">
                {p.liveUrl && (
                  <a
                    href={p.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm text-white/80 hover:text-white underline decoration-white/20"
                  >
                    Live
                  </a>
                )}
                {p.imageUrl && (
                  <a
                    href={p.imageUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm text-white/80 hover:text-white underline decoration-white/20"
                  >
                    Preview
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
