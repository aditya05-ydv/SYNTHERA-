import hand_pic from "../assets/hand_pic.png";

function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">

      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 -right-40 w-[600px] h-[600px] rounded-full bg-signal/10 blur-[120px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-10 w-full grid md:grid-cols-2 gap-16 items-center relative z-10">

        <div>
          <p className="font-mono text-xs tracking-[0.2em] text-signal uppercase mb-6">
            Advanced Bionic Prosthetics
          </p>

          <h1 className="font-display text-5xl md:text-7xl leading-[1.05] text-bone mb-8">
            Giving
            <br />
            Independence
            <br />
            <span className="text-steel">Back.</span>
          </h1>

          <p className="text-steel text-lg leading-relaxed max-w-md mb-10 font-body">
            We build intelligent robotic prosthetic hands that restore movement, confidence, and independence. Engineered with precision and designed for everyday life, our prosthetics help people reclaim what matters most.
          </p>

          <div className="flex items-center gap-6">
            <a href="#about" className="bg-bone text-obsidian font-body text-sm px-7 py-3.5 rounded-full hover:bg-signal hover:text-bone transition-colors">
              Explore Prosthetics
            </a>
            <a href="#contact" className="text-bone text-sm font-body border-b border-transparent hover:border-bone transition-colors">
              Book a Consultation
            </a>
          </div>
        </div>

        <div className="relative">
          <div className="aspect-square rounded-3xl bg-graphite border border-white/10 overflow-hidden flex items-center justify-center">
            <img src={hand_pic} alt="Bionic prosthetic hand" className="w-full h-full object-cover" />
          </div>
        </div>

      </div>
    </section>
  )
}

export default Hero