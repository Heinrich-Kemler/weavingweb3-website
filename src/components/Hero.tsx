"use client";

import { useEffect, useState } from "react";

const fullTagline =
  "Some of the best technology in this space fails — not because it's bad, but because no one told its story.";

export default function Hero() {
  const [displayed, setDisplayed] = useState("");
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      if (i < fullTagline.length) {
        setDisplayed(fullTagline.slice(0, i + 1));
        i++;
      } else {
        clearInterval(interval);
        setTimeout(() => setShowCursor(false), 2000);
      }
    }, 30);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero-gradient relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Gradient overlay for depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />

      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
        <h1 className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-semibold leading-[1.1] tracking-tight mb-8">
          <span className="text-text-primary">We Tell The Stories</span>
          <br />
          <span className="text-gold">That Matter</span>
        </h1>

        <p className="max-w-2xl mx-auto text-lg md:text-xl text-text-muted leading-relaxed mb-12">
          <span>{displayed}</span>
          <span
            className={`inline-block w-0.5 h-5 ml-0.5 align-middle ${
              showCursor ? "typewriter-cursor" : "opacity-0"
            }`}
          />
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#work"
            className="px-8 py-3.5 bg-gold text-background font-medium text-sm tracking-wide hover:bg-gold-dark transition-colors rounded-sm"
          >
            See Our Work
          </a>
          <a
            href="#contact"
            className="px-8 py-3.5 border border-text-muted/30 text-text-primary font-medium text-sm tracking-wide hover:border-gold hover:text-gold transition-colors rounded-sm"
          >
            Work With Us
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-text-muted animate-bounce">
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          className="text-text-muted"
        >
          <path
            d="M8 3v10M3 8l5 5 5-5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </section>
  );
}
