"use client";

import ScrollFadeIn from "./ScrollFadeIn";

export default function Showreel() {
  return (
    <section id="work" className="py-24 md:py-32 bg-background">
      <div className="mx-auto max-w-5xl px-6">
        <ScrollFadeIn>
          <h2 className="font-heading text-4xl md:text-5xl font-semibold text-center mb-4">
            Featured Work
          </h2>
          <p className="text-text-muted text-center mb-12">
            Weaving Web 3 — 2024/25 Showreel
          </p>
        </ScrollFadeIn>

        <ScrollFadeIn delay={200}>
          <div className="relative aspect-video bg-surface rounded-lg overflow-hidden border border-white/5">
            {/* Replace with actual YouTube/Vimeo embed */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="w-20 h-20 rounded-full border-2 border-gold flex items-center justify-center mx-auto mb-4 hover:bg-gold/10 transition-colors cursor-pointer">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="text-gold ml-1"
                  >
                    <polygon points="5 3 19 12 5 21 5 3" />
                  </svg>
                </div>
                <p className="text-text-muted text-sm">
                  Video showreel coming soon
                </p>
              </div>
            </div>
          </div>
        </ScrollFadeIn>
      </div>
    </section>
  );
}
