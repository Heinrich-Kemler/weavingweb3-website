"use client";

import ScrollFadeIn from "./ScrollFadeIn";

const items = [
  {
    title: "Event Coverage",
    description:
      "From ETHCC to ETH Denver, we're on the ground capturing what matters.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z" />
        <circle cx="12" cy="13" r="4" />
      </svg>
    ),
  },
  {
    title: "Brand Storytelling",
    description:
      "We turn complex technology into stories people actually understand.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z" />
      </svg>
    ),
  },
  {
    title: "Podcast Production",
    description:
      "The Weaving Web 3 Podcast — conversations with the founders building the future.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 1a3 3 0 00-3 3v8a3 3 0 006 0V4a3 3 0 00-3-3z" />
        <path d="M19 10v2a7 7 0 01-14 0v-2" />
        <line x1="12" y1="19" x2="12" y2="23" />
        <line x1="8" y1="23" x2="16" y2="23" />
      </svg>
    ),
  },
];

export default function WhatWeDo() {
  return (
    <section className="py-24 md:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-6">
        <ScrollFadeIn>
          <h2 className="font-heading text-4xl md:text-5xl font-semibold text-center mb-4">
            What We Do
          </h2>
          <p className="text-text-muted text-center max-w-xl mx-auto mb-16">
            A creative studio at the intersection of Web3 and storytelling.
          </p>
        </ScrollFadeIn>

        <div className="grid md:grid-cols-3 gap-8">
          {items.map((item, i) => (
            <ScrollFadeIn key={item.title} delay={i * 150}>
              <div className="p-8 rounded-lg border border-white/5 bg-surface hover:border-gold/30 transition-all duration-300 group">
                <div className="text-gold mb-6 group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </div>
                <h3 className="font-heading text-2xl font-semibold mb-3">
                  {item.title}
                </h3>
                <p className="text-text-muted leading-relaxed">
                  {item.description}
                </p>
              </div>
            </ScrollFadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
