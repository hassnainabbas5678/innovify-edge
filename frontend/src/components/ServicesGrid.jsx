import { motion } from "framer-motion";
import Reveal from "./Reveal";
import { services } from "../data/services";

export default function ServicesGrid() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <Reveal>
        <h2 className="text-3xl md:text-4xl font-bold">Services</h2>
        <p className="mt-3 text-white/70 max-w-2xl">
          Dummy content included — replace with your real services anytime.
        </p>
      </Reveal>

      <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {services.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.45, delay: i * 0.03 }}
            whileHover={{ y: -6 }}
            className="group rounded-2xl border border-line bg-white/5 p-6 hover:border-neon/50 transition"
          >
            <div className="flex items-center gap-3">
              <div className="h-11 w-11 rounded-xl bg-neon/10 border border-neon/20 flex items-center justify-center">
                <s.Icon className="text-neon" />
              </div>
              <div className="font-semibold text-lg">{s.title}</div>
            </div>

            <p className="mt-4 text-white/70">{s.desc}</p>

            <div className="mt-5 h-[1px] bg-line" />
            <p className="mt-4 text-sm text-white/60">
              Hover glow: <span className="text-neon">enabled</span>
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
