"use client";

import ScrollFadeIn from "./ScrollFadeIn";

const partners = [
  "ETHCC",
  "ETH Denver",
  "ETH Warsaw",
  "ETH Bucharest",
  "ETH Bratislava",
  "ETH Silesia",
  "ETH Milan",
  "ETH Cluj",
  "ZebuLive",
  "WalletCon",
  "Devconnect",
];

export default function Partners() {
  const doubled = [...partners, ...partners];

  return (
    <section id="partners" className="py-24 md:py-32 bg-background overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 mb-12">
        <ScrollFadeIn>
          <h2 className="font-heading text-4xl md:text-5xl font-semibold text-center mb-4">
            Media Partners
          </h2>
          <p className="text-text-muted text-center max-w-xl mx-auto">
            Trusted by leading events across the Web3 ecosystem.
          </p>
        </ScrollFadeIn>
      </div>

      <div className="relative">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-background to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-background to-transparent z-10" />

        <div className="ticker-track flex gap-6 w-max">
          {doubled.map((partner, i) => (
            <div
              key={`${partner}-${i}`}
              className="flex-shrink-0 px-8 py-4 rounded-lg border border-white/5 bg-surface hover:border-gold/50 transition-colors duration-300 flex items-center justify-center min-w-[160px]"
            >
              <span className="font-heading text-lg text-text-muted hover:text-gold transition-colors whitespace-nowrap">
                {partner}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
