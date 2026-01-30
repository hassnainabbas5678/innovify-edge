import { motion } from "framer-motion";
import GlowButton from "./GlowButton";
import Reveal from "./Reveal";
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Animated background blobs */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute -top-40 -left-40 h-[520px] w-[520px] rounded-full blur-3xl opacity-30"
          style={{
            background:
              "radial-gradient(circle at 30% 30%, #00F6FF, transparent 60%)",
          }}
          animate={{ x: [0, 60, 0], y: [0, 40, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -bottom-40 -right-40 h-[560px] w-[560px] rounded-full blur-3xl opacity-25"
          style={{
            background:
              "radial-gradient(circle at 70% 70%, #7C3AED, transparent 60%)",
          }}
          animate={{ x: [0, -70, 0], y: [0, -50, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="absolute inset-0 grid-overlay opacity-[0.12]" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-black" />
      </div>

      <div className="relative mx-auto max-w-6xl px-6 py-24 md:py-32">
        <Reveal>
          <div className="inline-flex items-center gap-2 rounded-full border border-line bg-white/5 px-4 py-2 text-sm text-white/80">
            <span className="h-2 w-2 rounded-full bg-neon shadow-glow" />
            Premium Software House • Virtual Team
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <h1 className="mt-6 text-4xl md:text-6xl font-extrabold leading-tight">
            Build futuristic digital products with{" "}
            <span className="text-neon">Innovify Edge</span>
          </h1>
        </Reveal>

        <Reveal delay={0.16}>
          <p className="mt-6 max-w-2xl text-white/70 text-lg">
            We craft tech-themed websites, UI/UX, apps, and Shopify experiences with
            smooth animations, performance-first engineering, and premium visuals.
          </p>
        </Reveal>

        <Reveal delay={0.24}>
          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <Link to="/contact">
              <GlowButton>Start a Project</GlowButton>
            </Link>
            <Link
              to="/portfolio"
              className="inline-flex items-center justify-center rounded-xl px-6 py-3 border border-line bg-white/5 text-white/80 hover:text-white hover:bg-white/10 transition"
            >
              View Portfolio
            </Link>
          </div>
        </Reveal>

        <Reveal delay={0.32}>
          <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { k: "Fast Delivery", v: "MVP to Launch" },
              { k: "Modern Stack", v: "MERN + Motion" },
              { k: "Premium UI", v: "Tech Theme" },
              { k: "Support", v: "After Delivery" },
            ].map((item) => (
              <div
                key={item.k}
                className="rounded-2xl border border-line bg-white/5 p-4 hover:border-neon/40 transition"
              >
                <div className="text-white font-semibold">{item.k}</div>
                <div className="text-white/60 text-sm mt-1">{item.v}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
