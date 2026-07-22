function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 px-6 md:px-10 pt-20 pb-10">
      <div className="max-w-7xl mx-auto">

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 mb-16">
          <h2 className="font-display text-4xl md:text-6xl text-bone leading-none">
            Let's build
            <br />
            <span className="text-steel">independence,</span>
            <br />
            together.
          </h2>

          <a
             href="mailto:contact@syntherarobotics.in"
            className="inline-flex items-center gap-2 rounded-full bg-bone px-7 py-3.5 text-sm font-body text-obsidian hover:bg-signal hover:text-bone transition-colors shrink-0"
          >
            Get in touch
          </a>
        </div>

       <div className="flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-0 mb-16 border-y border-white/10 py-6">
  <div className="sm:pr-8 sm:border-r border-white/10">
    <p className="font-display text-2xl text-bone leading-none mb-1">IIT Roorkee</p>
    <p className="text-[11px] font-mono text-steel uppercase tracking-[0.15em]">Incubation</p>
  </div>
  <div className="sm:px-8 sm:border-r border-white/10">
    <p className="font-display text-2xl text-bone leading-none mb-1">BECon 2026</p>
    <p className="text-[11px] font-mono text-steel uppercase tracking-[0.15em]">IITD Winner</p>
  </div>
  <div className="sm:pl-8 sm:pr-16 sm:border-r border-white/15">
    <p className="font-display text-2xl text-bone leading-none mb-1">DU Startup</p>
    <p className="text-[11px] font-mono text-steel uppercase tracking-[0.15em]">Winner</p>
  </div>
  <div className="sm:pl-8">
    <p className="font-display text-2xl text-bone leading-none mb-1">PitchFest 2026</p>
    <p className="text-[11px] font-mono text-steel uppercase tracking-[0.15em]">Winner</p>
  </div>
</div>

        <div className="grid md:grid-cols-[1fr_auto_auto] gap-x-16 gap-y-8 border-t border-white/10 pt-10">

          <p className="text-steel text-sm leading-relaxed max-w-sm">
            Synthera Robotics engineers intelligent bionic hands that restore natural movement and independence.
          </p>

          <div className="flex gap-16">
            <div className="flex flex-col gap-2.5 text-sm">
              <span className="font-mono text-[11px] text-steel/70 uppercase tracking-[0.2em] mb-1">Menu</span>
              <a href="#home" className="text-steel hover:text-bone transition-colors">Home</a>
              <a href="#about" className="text-steel hover:text-bone transition-colors">About</a>
              <a href="#contact" className="text-steel hover:text-bone transition-colors">Contact</a>
            </div>

            <div className="flex flex-col gap-2.5 text-sm">
              <span className="font-mono text-[11px] text-steel/70 uppercase tracking-[0.2em] mb-1">Connect</span>
              <a href="mailto:contact@syntherarobotics.in" className="text-steel hover:text-bone transition-colors">Email</a>
              <a href="tel:+917011181585" className="text-steel hover:text-bone transition-colors">Phone</a>
              <a href="https://www.linkedin.com/company/synthera-robotics/" target="_blank" rel="noopener noreferrer" className="text-steel hover:text-bone transition-colors">LinkedIn</a>
              <a href="https://www.instagram.com/syanthera_robotics/" target="_blank" rel="noopener noreferrer" className="text-steel hover:text-bone transition-colors">Instagram</a>
            </div>
          </div>

        </div>

        <div className="flex flex-col-reverse md:flex-row gap-3 md:items-center md:justify-between text-xs text-steel/70 border-t border-white/10 mt-12 pt-6">
          <p>&copy; {year} Synthera Robotics Pvt Ltd. All rights reserved.</p>
          <p className="font-display text-base text-bone/80 tracking-tight">SYNTHERA<span className="text-signal">.</span></p>
        </div>

      </div>
    </footer>
  )
}

export default Footer