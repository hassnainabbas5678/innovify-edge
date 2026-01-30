import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Reveal from "./Reveal";
import { testimonials } from "../data/testimonials";

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(
      () => setIndex((i) => (i + 1) % testimonials.length),
      5000
    );
    return () => clearInterval(t);
  }, []);

  const item = testimonials[index];

  return (
    <section className="mx-auto max-w-6xl px-6 pb-20">
      <Reveal>
        <h2 className="text-3xl md:text-4xl font-bold">Testimonials</h2>
        <p className="mt-3 text-white/70">Auto-rotating dummy testimonials.</p>
      </Reveal>

      <div className="mt-10 rounded-2xl border border-line bg-white/5 p-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -10, filter: "blur(6px)" }}
            transition={{ duration: 0.35 }}
          >
            <p className="text-lg md:text-xl text-white/85 leading-relaxed">
              “{item.quote}”
            </p>
            <div className="mt-6 text-white font-semibold">{item.name}</div>
            <div className="text-white/60 text-sm">{item.role}</div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-8 flex gap-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`h-2.5 rounded-full transition ${
                i === index
                  ? "w-10 bg-neon"
                  : "w-3 bg-white/20 hover:bg-white/30"
              }`}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
