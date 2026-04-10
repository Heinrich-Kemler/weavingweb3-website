"use client";

import ScrollFadeIn from "./ScrollFadeIn";

const services = [
  {
    title: "Event Coverage",
    description:
      "Full event photography + videography, same-day raw delivery, 24/72h edited turnaround.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    ),
  },
  {
    title: "Brand Storytelling",
    description:
      "Long-form documentary content, founder interviews, project narratives.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 19.5A2.5 2.5 0 016.5 17H20" />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z" />
      </svg>
    ),
  },
  {
    title: "Podcast Production",
    description:
      "Recording, editing, distribution, branded studio setup available for partner projects.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 18v-6a9 9 0 0118 0v6" />
        <path d="M21 19a2 2 0 01-2 2h-1a2 2 0 01-2-2v-3a2 2 0 012-2h3zM3 19a2 2 0 002 2h1a2 2 0 002-2v-3a2 2 0 00-2-2H3z" />
      </svg>
    ),
  },
  {
    title: "Social Content",
    description:
      "Short-form, reels, clips optimised for X, LinkedIn, YouTube.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8" />
        <polyline points="16 6 12 2 8 6" />
        <line x1="12" y1="2" x2="12" y2="15" />
      </svg>
    ),
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 md:py-32 bg-surface">
      <div className="mx-auto max-w-7xl px-6">
        <ScrollFadeIn>
          <h2 className="font-heading text-4xl md:text-5xl font-semibold text-center mb-4">
            Services
          </h2>
          <p className="text-text-muted text-center max-w-xl mx-auto mb-16">
            End-to-end creative production for the Web3 ecosystem.
          </p>
        </ScrollFadeIn>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <ScrollFadeIn key={service.title} delay={i * 100}>
              <div className="service-card group relative p-8 rounded-lg border border-white/5 bg-background h-full">
                <div className="text-gold mb-6">{service.icon}</div>
                <h3 className="font-heading text-xl font-semibold mb-3 group-hover:text-gold transition-colors">
                  {service.title}
                </h3>
                <p className="text-text-muted text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            </ScrollFadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
