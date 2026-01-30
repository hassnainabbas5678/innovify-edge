import Reveal from "./Reveal";
import { tech } from "../data/tech";
import { motion } from "framer-motion";

export default function TechStack() {
  return (
    <section className="mx-auto max-w-6xl px-6 pb-20">
      <Reveal>
        <h2 className="text-3xl md:text-4xl font-bold">Tech Stack</h2>
        <p className="mt-3 text-white/70">
          Replace badges with your exact tools later.
        </p>
      </Reveal>

      <div className="mt-8 flex flex-wrap gap-3">
        {tech.map((t, i) => (
          <motion.span
            key={t}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: i * 0.02 }}
            className="rounded-full border border-line bg-white/5 px-4 py-2 text-white/80 hover:border-neon/50 hover:text-white transition"
          >
            {t}
          </motion.span>
        ))}
      </div>
    </section>
  );
}
