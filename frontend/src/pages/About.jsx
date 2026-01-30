import Reveal from "../components/Reveal";

export default function About() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <Reveal>
        <h1 className="text-4xl md:text-5xl font-extrabold">About Innovify Edge</h1>
        <p className="mt-6 text-white/70 max-w-3xl text-lg">
          We are a virtual software house operated by two founders. We focus on premium UI/UX,
          modern development, and performance-friendly animations. Replace this with your real story anytime.
        </p>
      </Reveal>

      <div className="mt-10 grid md:grid-cols-3 gap-5">
        {[
          { t: "Mission", d: "Build modern digital products that look premium and scale cleanly." },
          { t: "Vision", d: "Become a trusted name for tech-themed, high-converting experiences." },
          { t: "Values", d: "Quality, speed, honesty, and continuous improvement." },
        ].map((c) => (
          <div key={c.t} className="rounded-2xl border border-line bg-white/5 p-6">
            <div className="text-neon font-semibold">{c.t}</div>
            <div className="mt-2 text-white/75">{c.d}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
