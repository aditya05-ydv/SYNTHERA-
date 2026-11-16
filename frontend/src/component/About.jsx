import { useState } from "react";
import pic_1 from "../assets/pic_1.jpeg";
import pic_2 from "../assets/pic_2.jpeg";
import pic_3 from "../assets/pic_3.jpeg";
import pic_4 from "../assets/pic_4.mp4";
import pic_5 from "../assets/pic_5.mp4";
import pic_6 from "../assets/pic_6.jpeg";
import vid_3 from "../assets/vid_3.mp4";
import vid_4 from "../assets/vid_4.mp4";

const media = [
  { type: "image", src: pic_1 },
  { type: "image", src: pic_2 },
  { type: "image", src: pic_3 },
  { type: "image", src: pic_6 },
  { type: "video", src: pic_4 },
  { type: "video", src: pic_5 },
  { type: "video", src: vid_3 },
  { type: "video", src: vid_4 },
];

function About() {
  const [current, setCurrent] = useState(0);

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? media.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev === media.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="about" className="py-28 px-6 md:px-10 border-t border-white/10 bg-graphite/40">
      <div className="max-w-7xl mx-auto grid gap-6 md:grid-cols-[1.1fr_0.9fr] items-start">
        <div>
          <p className="font-mono text-xs tracking-[0.2em] text-signal uppercase mb-4">About</p>
          <h2 className="font-display text-3xl md:text-5xl text-bone leading-tight mb-5">
            More Than
            <br />
            A Prosthetic.
            <br />
            A New Beginning.
          </h2>
          <p className="text-steel text-base md:text-lg leading-relaxed max-w-2xl mb-10">
            We believe losing a hand should never mean losing your independence. Our robotic prosthetic hands are engineered to restore natural movement, improve quality of life, and help people reconnect with the moments that matter most—from simple daily tasks to meaningful human experiences.
          </p>

          <div className="relative rounded-2xl border border-white/10 overflow-hidden bg-obsidian">
            {media[current].type === "image" ? (
              <img
                src={media[current].src}
                alt={`Prosthetic hand ${current + 1}`}
                className="w-full h-72 md:h-96 object-contain transition-opacity duration-300"
              />
            ) : (
              <video
                key={media[current].src}
                src={media[current].src}
                className="w-full h-72 md:h-96 object-contain"
                controls
                autoPlay
                muted
                loop
                playsInline
              />
            )}

            <button
              onClick={prevSlide}
              className="absolute left-3 top-1/2 -translate-y-1/2 bg-obsidian/80 hover:bg-obsidian text-bone w-12 h-12 text-2xl rounded-full flex items-center justify-center transition-colors"
              aria-label="Previous slide"
            >
              ‹
            </button>

            <button
              onClick={nextSlide}
              className="absolute right-3 top-1/2 -translate-y-1/2 bg-obsidian/80 hover:bg-obsidian text-bone w-12 h-12 text-2xl rounded-full flex items-center justify-center transition-colors"
              aria-label="Next slide"
            >
              ›
            </button>

            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
              {media.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrent(index)}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    index === current ? "bg-signal" : "bg-white/30"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                ></button>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-obsidian/70 p-8">
          <p className="font-mono text-xs text-steel uppercase tracking-[0.2em] mb-6">Our Values</p>
          <div className="space-y-6">
            <div>
              <h3 className="font-display text-lg text-bone mb-1">Human First</h3>
              <p className="text-steel text-sm leading-relaxed">
                Every design decision begins with the user's comfort and confidence.
              </p>
            </div>
            <div>
              <h3 className="font-display text-lg text-bone mb-1">Innovation</h3>
              <p className="text-steel text-sm leading-relaxed">
                Modern robotics that make prosthetics smarter and more capable.
              </p>
            </div>
            <div>
              <h3 className="font-display text-lg text-bone mb-1">Precision</h3>
              <p className="text-steel text-sm leading-relaxed">
                Engineered for reliability, durability, and natural movement.
              </p>
            </div>
            <div>
              <h3 className="font-display text-lg text-bone mb-1">Accessibility</h3>
              <p className="text-steel text-sm leading-relaxed">
                Making advanced prosthetic technology available to more people.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About