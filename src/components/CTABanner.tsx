"use client";

import ScrollFadeIn from "./ScrollFadeIn";

export default function CTABanner() {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Accent line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />

      <div className="mx-auto max-w-4xl px-6 text-center">
        <ScrollFadeIn>
          <h2 className="font-heading text-4xl md:text-5xl font-semibold mb-6">
            Ready to tell your story?
          </h2>
          <a
            href="#contact"
            className="inline-block px-10 py-4 bg-gold text-background font-medium tracking-wide hover:bg-gold-dark transition-colors rounded-sm"
          >
            Get In Touch
          </a>
        </ScrollFadeIn>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
    </section>
  );
}
