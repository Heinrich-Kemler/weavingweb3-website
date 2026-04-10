"use client";

import ScrollFadeIn from "@/components/ScrollFadeIn";

const episodes = [
  {
    number: 1,
    title: "Episode Title Coming Soon",
    description: "Episode description placeholder.",
    date: "TBA",
  },
  {
    number: 2,
    title: "Episode Title Coming Soon",
    description: "Episode description placeholder.",
    date: "TBA",
  },
  {
    number: 3,
    title: "Episode Title Coming Soon",
    description: "Episode description placeholder.",
    date: "TBA",
  },
  {
    number: 4,
    title: "Episode Title Coming Soon",
    description: "Episode description placeholder.",
    date: "TBA",
  },
  {
    number: 5,
    title: "Episode Title Coming Soon",
    description: "Episode description placeholder.",
    date: "TBA",
  },
  {
    number: 6,
    title: "Episode Title Coming Soon",
    description: "Episode description placeholder.",
    date: "TBA",
  },
];

const platformLinks = [
  { name: "Spotify", href: "#" },
  { name: "Apple Podcasts", href: "#" },
  { name: "YouTube", href: "#" },
];

export default function PodcastContent() {
  return (
    <div className="pt-24 pb-16">
      {/* Header */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <ScrollFadeIn>
            <p className="text-gold text-sm uppercase tracking-widest mb-4">
              Podcast
            </p>
            <h1 className="font-heading text-5xl md:text-6xl font-semibold mb-6">
              The Weaving Web 3 Podcast
            </h1>
            <p className="text-text-muted text-lg max-w-2xl mx-auto mb-10">
              Conversations with the founders building the future. Real stories,
              real challenges, real insights from across the Web3 ecosystem.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              {platformLinks.map((p) => (
                <a
                  key={p.name}
                  href={p.href}
                  className="px-6 py-2.5 border border-white/10 rounded-sm text-sm text-text-muted hover:text-gold hover:border-gold/50 transition-colors"
                >
                  {p.name}
                </a>
              ))}
            </div>
          </ScrollFadeIn>
        </div>
      </section>

      {/* Episodes grid */}
      <section className="py-16">
        <div className="mx-auto max-w-5xl px-6">
          <ScrollFadeIn>
            <h2 className="font-heading text-3xl font-semibold mb-12">
              Episodes
            </h2>
          </ScrollFadeIn>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {episodes.map((ep, i) => (
              <ScrollFadeIn key={ep.number} delay={i * 100}>
                <div className="group p-6 rounded-lg border border-white/5 bg-surface hover:border-gold/30 transition-all duration-300 h-full flex flex-col">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="font-mono text-xs text-gold">
                      EP {String(ep.number).padStart(2, "0")}
                    </span>
                    <span className="text-xs text-text-muted">{ep.date}</span>
                  </div>
                  <h3 className="font-heading text-lg font-semibold mb-2 group-hover:text-gold transition-colors">
                    {ep.title}
                  </h3>
                  <p className="text-text-muted text-sm leading-relaxed flex-1">
                    {ep.description}
                  </p>
                  <div className="mt-4 pt-4 border-t border-white/5">
                    <button className="text-xs text-text-muted hover:text-gold transition-colors flex items-center gap-1.5">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                        <polygon points="5 3 19 12 5 21 5 3" />
                      </svg>
                      Listen
                    </button>
                  </div>
                </div>
              </ScrollFadeIn>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
