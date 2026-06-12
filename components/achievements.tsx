"use client";

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 px-6">
      <div className="max-w-5xl mx-auto border-t-4" style={{borderColor:"#f97316"}}>
        <div className="py-8 border-b" style={{borderColor:"var(--color-border)"}}>
          <h2 className="text-4xl font-black uppercase tracking-tight" style={{color:"var(--color-heading)"}}>Achievements & Awards</h2>
        </div>
        <div>
          
        <div key={0} className="py-8 border-b border-dashed last:border-0" style={{borderColor:"var(--color-border)"}}>
          <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-3">
            <h3 className="text-2xl font-bold" style={{color:"var(--color-heading)"}}>SOLVIO AI Hackathon 2025</h3>
            <span className="font-mono text-lg" style={{color:"#f97316"}}>2025</span>
          </div>
          <p className="text-lg leading-relaxed max-w-4xl" style={{color:"var(--color-body)"}}>Secured Top 10 position in the final round.</p>
        </div>

        <div key={1} className="py-8 border-b border-dashed last:border-0" style={{borderColor:"var(--color-border)"}}>
          <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-3">
            <h3 className="text-2xl font-bold" style={{color:"var(--color-heading)"}}>HackTheAI by Green University of Bangladesh</h3>
            <span className="font-mono text-lg" style={{color:"#f97316"}}>2025</span>
          </div>
          <p className="text-lg leading-relaxed max-w-4xl" style={{color:"var(--color-body)"}}>Ranked 41st out of 242 teams in the preliminary stage</p>
        </div>

        <div key={2} className="py-8 border-b border-dashed last:border-0" style={{borderColor:"var(--color-border)"}}>
          <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-3">
            <h3 className="text-2xl font-bold" style={{color:"var(--color-heading)"}}>BUP CSE TECH CARNIVAL 2025</h3>
            <span className="font-mono text-lg" style={{color:"#f97316"}}>2025</span>
          </div>
          <p className="text-lg leading-relaxed max-w-4xl" style={{color:"var(--color-body)"}}>Secured top 20 position out of 80 teams</p>
        </div>
        </div>
      </div>
    </section>
  );
}