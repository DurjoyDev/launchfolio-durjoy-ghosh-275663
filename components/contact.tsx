"use client";

"use client";
export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16">
        <div>
          <h2 className="text-5xl font-black mb-8" style={{color:"var(--color-heading)"}}>Let's Connect</h2>
          <p className="text-xl mb-12 leading-relaxed" style={{color:"var(--color-body)"}}>Have a question or want to work together? Send me a message.</p>
          <div className="space-y-8">
            <div>
              <p className="text-sm font-bold uppercase tracking-wider mb-2" style={{color:"var(--color-text-muted)"}}>Email</p>
              <a href="mailto:tarinprosadghosh@gmail.com" className="text-2xl font-medium hover:underline" style={{color:"var(--color-heading)"}}>tarinprosadghosh@gmail.com</a>
            </div>
            <div>
              <p className="text-sm font-bold uppercase tracking-wider mb-2" style={{color:"var(--color-text-muted)"}}>Phone</p>
              <p className="text-2xl font-medium" style={{color:"var(--color-heading)"}}>01859093806</p>
            </div>
            <div>
              <p className="text-sm font-bold uppercase tracking-wider mb-2" style={{color:"var(--color-text-muted)"}}>Location</p>
              <p className="text-2xl font-medium" style={{color:"var(--color-heading)"}}>Dhaka, Bangladesh</p>
            </div>
          </div>
        </div>
        <div className="p-10 rounded-3xl border shadow-xl" style={{borderColor:"var(--color-border)", background:"var(--color-card-bg)"}}>
          
    <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); alert('Form submission is a mockup on generated sites.'); }}>
      <div className="grid sm:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium mb-2" style={{color:"var(--color-heading)"}}>Name</label>
          <input type="text" required className="w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 bg-transparent transition-all" style={{borderColor:"var(--color-border)", color:"var(--color-body)"}} placeholder="John Doe" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2" style={{color:"var(--color-heading)"}}>Email</label>
          <input type="email" required className="w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 bg-transparent transition-all" style={{borderColor:"var(--color-border)", color:"var(--color-body)"}} placeholder="john@example.com" />
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium mb-2" style={{color:"var(--color-heading)"}}>Message</label>
        <textarea required rows={5} className="w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 bg-transparent transition-all resize-y" style={{borderColor:"var(--color-border)", color:"var(--color-body)"}} placeholder="Your message..."></textarea>
      </div>
      <button type="submit" className="w-full py-4 rounded-xl font-bold btn-primary transition-transform hover:scale-[1.02]">
        Send Message
      </button>
    </form>
  
        </div>
      </div>
    </section>
  );
}