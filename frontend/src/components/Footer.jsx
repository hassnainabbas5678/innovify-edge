export default function Footer() {
  return (
    <footer className="border-t border-line bg-black/40">
      <div className="mx-auto max-w-6xl px-6 py-10 text-white/70 flex flex-col md:flex-row items-center justify-between gap-4">
        <p>© {new Date().getFullYear()} Innovify Edge. All rights reserved.</p>
        <p className="text-sm">Built with MERN + Tailwind + Framer Motion</p>
      </div>
    </footer>
  );
}
