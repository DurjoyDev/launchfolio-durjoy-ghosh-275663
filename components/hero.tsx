"use client";

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0" style={{background:"radial-gradient(ellipse at 20% 50%, #f9731620 0%, transparent 50%), radial-gradient(ellipse at 80% 50%, #1e293b15 0%, transparent 50%)"}} />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-20" style={{background:"#f97316"}} />
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center anim-fadeUp">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border mb-8" style={{borderColor:"var(--color-border)",backgroundColor:"var(--color-card-bg)"}}>
          <span className="w-2 h-2 rounded-full animate-pulse" style={{backgroundColor:"#f97316"}} />
          <span className="text-sm font-medium" style={{color:"#f97316"}}>Photographer</span>
        </div>
        <h1 className="text-6xl md:text-8xl font-bold mb-6 tracking-tight" style={{color:"var(--color-heading)"}}>
          Durjoy<br />
          <span style={{background:"linear-gradient(135deg, #f97316, #1e293b)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"}}>
            Ghosh
          </span>
        </h1>
        <p className="text-xl md:text-2xl mb-10 max-w-3xl mx-auto leading-relaxed" style={{color:"var(--color-text-muted)"}}>Capturing Life's Unscripted Moments</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#gallery" className="px-8 py-4 rounded-full font-semibold btn-primary transition-transform hover:scale-105">
            View My Portfolio
          </a>
          <a href="#contact" className="px-8 py-4 rounded-full font-semibold border transition-colors hover:bg-white/5" style={{borderColor:"var(--color-border)",color:"var(--color-heading)"}}>
            Get in Touch
          </a>
        </div>
        <div className="flex items-center justify-center gap-6 mt-12 flex-wrap">
          <a href="https://www.facebook.com/durjoy.ghosh.56" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 transition-colors hover:opacity-80"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z"/></svg><span>Facebook</span></a>
            <a href="https://www.linkedin.com/in/durjoy-ghosh-just" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 transition-colors hover:opacity-80"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.447 20.452H16.89v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.476-.9 1.636-1.85 3.366-1.85 3.6 0 4.267 2.368 4.267 5.455v6.286zM5.337 7.433A2.065 2.065 0 1 1 5.337 3.3a2.065 2.065 0 0 1 0 4.133zM6.882 20.452H3.79V9h3.092v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.727v20.545C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.273V1.727C24 .774 23.2 0 22.222 0h.003z"/></svg><span>LinkedIn</span></a>
            <a href="https://x.com/Durjoy_22" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 transition-colors hover:opacity-80"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg><span>GitHub</span></a>
        </div>
      </div>
    </section>
  );
}