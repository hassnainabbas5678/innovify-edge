import Reveal from "./Reveal";
import { motion } from "framer-motion";

const steps = [
  { title: "Discovery", desc: "Goals, scope, references, and success metrics." },
  { title: "Design", desc: "Wireframes → UI design → feedback → finalize." },
  { title: "Development", desc: "MERN build with clean, scalable structure." },
  { title: "Launch", desc: "Testing, SEO basics, deployment, go-live." },
  { title: "Support", desc: "Fixes, improvements, and scaling roadmap." },
];

export default function ProcessSteps() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <Reveal>
        <h2 className="text-3xl md:text-4xl font-bold">How We Work</h2>
        <p className="mt-3 text-white/70">Simple, fast, and scalable delivery.</p>
      </Reveal>

      <div className="mt-10 grid md:grid-cols-5 gap-4">
        {steps.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: i * 0.05 }}
            className="rounded-2xl border border-line bg-white/5 p-5 hover:border-neon/40 transition"
          >
            <div className="text-neon font-semibold">
              {String(i + 1).padStart(2, "0")}
            </div>
            <div className="mt-2 font-semibold text-lg">{s.title}</div>
            <p className="mt-2 text-white/70 text-sm">{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
