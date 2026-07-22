function Contact() {
  return (
    <section id="contact" className="py-28 px-6 md:px-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto rounded-3xl border border-white/10 bg-obsidian/80 p-8 md:p-12">
        <p className="font-mono text-xs tracking-[0.2em] text-signal uppercase mb-4">Contact</p>
        <h2 className="font-display text-3xl md:text-5xl text-bone leading-tight mb-5">
          Start the conversation.
        </h2>
        <p className="text-steel text-base md:text-lg leading-relaxed max-w-2xl mb-10">
          If you are exploring prosthetic robotics for personal use, clinical work, or research, reach out and we can discuss the next step.
        </p>

        <div className="grid sm:grid-cols-2 gap-6 mb-10">
          <div>
            <p className="font-mono text-xs text-steel uppercase tracking-[0.2em] mb-2">Email</p>
            <a href="mailto:contact@syntherarobotics.in" className="text-bone text-lg hover:text-signal transition-colors">
              contact@syntherarobotics.in
            </a>
          </div>
          <div>
            <p className="font-mono text-xs text-steel uppercase tracking-[0.2em] mb-2">Phone</p>
            <a href="tel:+917011181585" className="text-bone text-lg hover:text-signal transition-colors">
              +91 70111 81585
            </a>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 mb-10">
          <a
            href="https://www.linkedin.com/company/synthera-robotics/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-full border border-white/20 px-5 py-2.5 text-sm text-bone hover:border-signal hover:text-signal transition-colors"
          >
            LinkedIn
          </a>

          <a
            href="https://www.instagram.com/syanthera_robotics/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-full border border-white/20 px-5 py-2.5 text-sm text-bone hover:border-signal hover:text-signal transition-colors"
          >
            Instagram
          </a>
        </div>

        <a
          href="mailto:dakshprosthetic@gmail.com"
          className="inline-flex items-center rounded-full bg-bone px-6 py-3 text-sm font-body text-obsidian transition-colors hover:bg-signal hover:text-bone"
        >
          Get in touch
        </a>
      </div>
    </section>
  )
}

export default Contact