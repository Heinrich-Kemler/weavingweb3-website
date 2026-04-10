"use client";

import { useState, type FormEvent } from "react";
import ScrollFadeIn from "./ScrollFadeIn";

const workTypes = [
  "Event Coverage",
  "Brand Storytelling",
  "Podcast Production",
  "Social Content",
  "Speaking",
  "Media Partnership",
  "Other",
];

const budgetRanges = [
  "Under €1k",
  "€1k-3k",
  "€3k-7k",
  "€7k+",
  "Let's discuss",
];

const platforms = ["X", "LinkedIn", "YouTube", "Internal"];

export default function ContactForm() {
  const [workType, setWorkType] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);

  const togglePlatform = (p: string) => {
    setSelectedPlatforms((prev) =>
      prev.includes(p) ? prev.filter((x) => x !== p) : [...prev, p]
    );
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    // Honeypot check
    if (formData.get("website")) return;

    // Human verification
    const answer = formData.get("human_check");
    if (String(answer).trim() !== "7") {
      setStatus("error");
      return;
    }

    setStatus("sending");

    try {
      const body: Record<string, unknown> = {};
      formData.forEach((value, key) => {
        if (key === "website" || key === "human_check") return;
        if (key === "platforms") return;
        body[key] = value;
      });
      body.platforms = selectedPlatforms;

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (res.ok) {
        setStatus("success");
        form.reset();
        setWorkType("");
        setSelectedPlatforms([]);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const inputClass =
    "w-full bg-background border border-white/10 rounded-sm px-4 py-3 text-text-primary placeholder:text-text-muted/50 focus:outline-none focus:border-gold/50 transition-colors text-sm";
  const labelClass = "block text-sm text-text-muted mb-1.5";

  return (
    <section id="contact" className="py-24 md:py-32 bg-surface">
      <div className="mx-auto max-w-3xl px-6">
        <ScrollFadeIn>
          <h2 className="font-heading text-4xl md:text-5xl font-semibold text-center mb-4">
            Get In Touch
          </h2>
          <p className="text-text-muted text-center max-w-xl mx-auto mb-16">
            Ready to tell your story? Fill out the form below and we&apos;ll be
            in touch.
          </p>
        </ScrollFadeIn>

        {status === "success" ? (
          <ScrollFadeIn>
            <div className="text-center py-16">
              <div className="w-16 h-16 rounded-full border-2 border-gold flex items-center justify-center mx-auto mb-6">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gold">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <h3 className="font-heading text-2xl font-semibold mb-2">
                Message received.
              </h3>
              <p className="text-text-muted">We&apos;ll be in touch.</p>
            </div>
          </ScrollFadeIn>
        ) : (
          <ScrollFadeIn>
            <form onSubmit={handleSubmit} className="space-y-10">
              {/* Honeypot */}
              <input
                type="text"
                name="website"
                autoComplete="off"
                tabIndex={-1}
                className="absolute opacity-0 pointer-events-none h-0 w-0"
                aria-hidden="true"
              />

              {/* Your Details */}
              <div>
                <h3 className="font-heading text-xl font-semibold mb-6 text-gold">
                  Your Details
                </h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className={labelClass}>Full Name *</label>
                    <input id="name" name="name" required className={inputClass} placeholder="Your name" />
                  </div>
                  <div>
                    <label htmlFor="email" className={labelClass}>Email *</label>
                    <input id="email" name="email" type="email" required className={inputClass} placeholder="you@company.com" />
                  </div>
                  <div>
                    <label htmlFor="telegram" className={labelClass}>Telegram</label>
                    <input id="telegram" name="telegram" className={inputClass} placeholder="@handle" />
                  </div>
                  <div>
                    <label htmlFor="company" className={labelClass}>Company / Project</label>
                    <input id="company" name="company" className={inputClass} placeholder="Company name" />
                  </div>
                </div>
              </div>

              {/* The Brief */}
              <div>
                <h3 className="font-heading text-xl font-semibold mb-6 text-gold">
                  The Brief
                </h3>
                <div className="space-y-4">
                  <div>
                    <label htmlFor="work_type" className={labelClass}>Type of work needed</label>
                    <select
                      id="work_type"
                      name="work_type"
                      value={workType}
                      onChange={(e) => setWorkType(e.target.value)}
                      className={inputClass}
                    >
                      <option value="">Select...</option>
                      {workTypes.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="event_name" className={labelClass}>Event / Project name</label>
                      <input id="event_name" name="event_name" className={inputClass} placeholder="Event or project name" />
                    </div>
                    <div>
                      <label htmlFor="dates" className={labelClass}>Date(s) / Timeline</label>
                      <input id="dates" name="dates" className={inputClass} placeholder="e.g. March 15-17, 2025" />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="location" className={labelClass}>Location</label>
                    <input id="location" name="location" className={inputClass} placeholder="City, Country" />
                  </div>
                  <div>
                    <label htmlFor="description" className={labelClass}>Brief description</label>
                    <textarea
                      id="description"
                      name="description"
                      rows={4}
                      className={inputClass}
                      placeholder="Tell us about what you need..."
                    />
                  </div>
                </div>
              </div>

              {/* Event specifics — shown when Event Coverage selected */}
              {workType === "Event Coverage" && (
                <div>
                  <h3 className="font-heading text-xl font-semibold mb-6 text-gold">
                    Event Specifics
                  </h3>
                  <div className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="attendees" className={labelClass}>Expected attendees</label>
                        <input id="attendees" name="attendees" className={inputClass} placeholder="e.g. 500" />
                      </div>
                      <div>
                        <label htmlFor="venue_type" className={labelClass}>Venue type</label>
                        <select id="venue_type" name="venue_type" className={inputClass}>
                          <option value="">Select...</option>
                          <option value="Indoor">Indoor</option>
                          <option value="Outdoor">Outdoor</option>
                          <option value="Both">Both</option>
                        </select>
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="same_day" className={labelClass}>Same-day delivery needed?</label>
                        <select id="same_day" name="same_day" className={inputClass}>
                          <option value="">Select...</option>
                          <option value="Yes">Yes</option>
                          <option value="No">No</option>
                        </select>
                      </div>
                      <div>
                        <label htmlFor="equipment" className={labelClass}>Audio/lighting equipment needed?</label>
                        <select id="equipment" name="equipment" className={inputClass}>
                          <option value="">Select...</option>
                          <option value="Yes">Yes</option>
                          <option value="No">No</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label htmlFor="delivery_method" className={labelClass}>Preferred delivery method</label>
                      <select id="delivery_method" name="delivery_method" className={inputClass}>
                        <option value="">Select...</option>
                        <option value="WeTransfer">WeTransfer</option>
                        <option value="Google Drive">Google Drive</option>
                        <option value="Dropbox">Dropbox</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="vips" className={labelClass}>VIPs or sponsors needing priority coverage?</label>
                      <textarea id="vips" name="vips" rows={2} className={inputClass} placeholder="List any VIPs or sponsors..." />
                    </div>
                    <div>
                      <label className={labelClass}>Platforms content is going on</label>
                      <div className="flex flex-wrap gap-3 mt-1">
                        {platforms.map((p) => (
                          <label key={p} className="flex items-center gap-2 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={selectedPlatforms.includes(p)}
                              onChange={() => togglePlatform(p)}
                              className="accent-gold"
                            />
                            <span className="text-sm text-text-muted">{p}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label htmlFor="budget" className={labelClass}>Budget range</label>
                      <select id="budget" name="budget" className={inputClass}>
                        <option value="">Select...</option>
                        {budgetRanges.map((b) => (
                          <option key={b} value={b}>{b}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {/* Anti-spam */}
              <div>
                <label htmlFor="human_check" className={labelClass}>
                  Quick check: What is 3 + 4? *
                </label>
                <input
                  id="human_check"
                  name="human_check"
                  required
                  className={`${inputClass} max-w-[120px]`}
                  placeholder="?"
                />
              </div>

              {status === "error" && (
                <p className="text-red-400 text-sm">
                  Something went wrong. Please check your answers and try again.
                </p>
              )}

              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full sm:w-auto px-10 py-3.5 bg-gold text-background font-medium text-sm tracking-wide hover:bg-gold-dark transition-colors rounded-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {status === "sending" ? "Sending..." : "Send Message"}
              </button>
            </form>
          </ScrollFadeIn>
        )}
      </div>
    </section>
  );
}
