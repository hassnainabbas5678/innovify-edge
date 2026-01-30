import { motion } from "framer-motion";

export default function GlowButton({ children, onClick, type = "button", className = "" }) {
  return (
    <motion.button
      type={type}
      onClick={onClick}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      className={
        "relative inline-flex items-center justify-center rounded-xl px-6 py-3 font-semibold text-black " +
        "bg-neon shadow-glow overflow-hidden " +
        className
      }
    >
      <span className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_30%_30%,white,transparent_55%)]" />
      <span className="relative">{children}</span>
    </motion.button>
  );
}
