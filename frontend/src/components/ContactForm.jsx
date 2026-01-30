import { useState } from "react";
import api from "../api/axios";
import Reveal from "./Reveal";
import GlowButton from "./GlowButton";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState({ type: "idle", msg: "" });

  const onChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setStatus({ type: "loading", msg: "Sending..." });

    try {
      const res = await api.post("/messages", form);
      if (res.data?.success) {
        setStatus({ type: "ok", msg: "Message sent ✅" });
        setForm({ name: "", email: "", message: "" });
      } else {
        setStatus({ type: "err", msg: "Something went wrong." });
      }
    } catch {
      setStatus({ type: "err", msg: "Backend not reachable. Is it running?" });
    }
  };

  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <Reveal>
        <h2 className="text-3xl md:text-4xl font-bold">Contact</h2>
        <p className="mt-3 text-white/70">
          Message send karein — Admin panel inbox mein receive hoga.
        </p>
      </Reveal>

      <div className="mt-10 grid lg:grid-cols-2 gap-10 items-start">
        <div className="rounded-2xl border border-line bg-white/5 p-6">
          <div className="text-white font-semibold text-lg">Let’s build something amazing.</div>
          <p className="mt-3 text-white/70">
            Idea, budget range, aur timeline share karein. We reply quickly.
          </p>

          <div className="mt-6 space-y-3 text-white/70">
            <div>📍 Virtual Team (You + Friend)</div>
            <div>⚡ MERN + UI/UX + Shopify</div>
            <div>🧠 Modern, scalable codebase</div>
          </div>
        </div>

        <form onSubmit={submit} className="rounded-2xl border border-line bg-white/5 p-6 space-y-4">
          <input
            name="name"
            value={form.name}
            onChange={onChange}
            required
            placeholder="Your name"
            className="w-full rounded-xl border border-line bg-black/40 px-4 py-3 outline-none focus:border-neon/60"
          />
          <input
            name="email"
            value={form.email}
            onChange={onChange}
            required
            type="email"
            placeholder="Email address"
            className="w-full rounded-xl border border-line bg-black/40 px-4 py-3 outline-none focus:border-neon/60"
          />
          <textarea
            name="message"
            value={form.message}
            onChange={onChange}
            required
            rows={5}
            placeholder="Tell us about your project..."
            className="w-full rounded-xl border border-line bg-black/40 px-4 py-3 outline-none focus:border-neon/60"
          />

          <div className="flex items-center gap-4 flex-wrap">
            <GlowButton type="submit">
              {status.type === "loading" ? "Sending..." : "Send Message"}
            </GlowButton>

            <div
              className={`text-sm ${
                status.type === "ok"
                  ? "text-neon"
                  : status.type === "err"
                  ? "text-red-400"
                  : "text-white/60"
              }`}
            >
              {status.msg}
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
