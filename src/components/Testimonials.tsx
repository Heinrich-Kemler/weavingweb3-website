"use client";

import ScrollFadeIn from "./ScrollFadeIn";

const testimonials = [
  {
    quote: "[Testimonial from client]",
    name: "Name",
    company: "Company",
  },
  {
    quote: "[Testimonial from client]",
    name: "Name",
    company: "Company",
  },
  {
    quote: "[Testimonial from client]",
    name: "Name",
    company: "Company",
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 md:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-6">
        <ScrollFadeIn>
          <h2 className="font-heading text-4xl md:text-5xl font-semibold text-center mb-16">
            What People Say
          </h2>
        </ScrollFadeIn>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <ScrollFadeIn key={i} delay={i * 150}>
              <div className="relative p-8 rounded-lg bg-surface border-l-2 border-gold">
                <span className="font-heading text-6xl text-gold/30 absolute top-4 left-6 leading-none select-none">
                  &ldquo;
                </span>
                <p className="italic text-text-primary leading-relaxed mt-8 mb-6">
                  {t.quote}
                </p>
                <div>
                  <p className="text-text-primary font-medium text-sm">
                    {t.name}
                  </p>
                  <p className="text-text-muted text-xs">{t.company}</p>
                </div>
              </div>
            </ScrollFadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
