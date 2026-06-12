"use client";

export default function Education() {
  return (
    <section id="education" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-sm font-bold tracking-widest uppercase mb-4 block" style={{ color: "#f97316" }}>Education</span>
          <h2 className="text-4xl font-black" style={{color:"var(--color-heading)"}}>Academic Background</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          
        <div key={0} className="p-8 rounded-3xl border transition-all hover:-translate-y-1 shadow-lg" style={{ borderColor: "var(--color-border)", background: "var(--color-card-bg)" }}>
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 text-2xl font-bold" style={{ background: "#f9731620", color: "#f97316" }}>
            J
          </div>
          <h3 className="text-xl font-bold mb-2" style={{color:"var(--color-heading)"}}>B.Sc in Computer Science and Engineering</h3>
          <p className="font-semibold mb-3" style={{ color: "#f97316" }}>Jashore University of Science and Technology</p>
          <p className="text-sm mb-4 font-mono" style={{color:"var(--color-text-muted)"}}>2022 — 2026</p>
          <p className="text-sm leading-relaxed" style={{color:"var(--color-body)"}}>Lots off memories, lots of struggle here. I really miss my campus!</p>
        </div>
        </div>
      </div>
    </section>
  );
}