import { Quote, MessageSquarePlus } from "lucide-react";
import { Reveal } from "./MotionPrimitives";

const PLACEHOLDER_SLOTS = [
  {
    label: "Client Review Slot 01",
    category: "Waterproofing / Leakage Repair",
    note: "[Genuine client feedback will be displayed here once supplied.]",
  },
  {
    label: "Client Review Slot 02",
    category: "Construction / Renovation",
    note: "[Genuine client feedback will be displayed here once supplied.]",
  },
  {
    label: "Client Review Slot 03",
    category: "Marble, Flooring / Structural Repair",
    note: "[Genuine client feedback will be displayed here once supplied.]",
  },
];

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="section-padding bg-white border-b border-concrete/70"
    >
      <div className="container-custom">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-orange-brand">
            <span className="h-0.5 w-8 bg-orange-brand" />
            Client Feedback
            <span className="h-0.5 w-8 bg-orange-brand" />
          </span>
          <h2 className="mt-3 font-heading text-3xl font-extrabold text-navy sm:text-4xl">
            Client Testimonials
          </h2>
          <p className="mt-4 text-base leading-relaxed text-charcoal/80">
            This section is reserved exclusively for verified reviews from BV
            Construction clients. Placeholder cards are shown until genuine
            feedback is provided.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {PLACEHOLDER_SLOTS.map((slot, idx) => (
            <Reveal key={slot.label} delay={idx * 0.08}>
              <div className="flex h-full flex-col rounded-xl border border-dashed border-navy/25 bg-concrete-light/50 p-7">
                <div className="flex items-center justify-between">
                  <Quote className="h-8 w-8 text-orange-brand/60" />
                  <span className="rounded-full bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-navy/70 border border-concrete">
                    Placeholder
                  </span>
                </div>

                <p className="mt-5 flex-1 text-sm italic leading-relaxed text-charcoal/70">
                  {slot.note}
                </p>

                <div className="mt-6 border-t border-concrete pt-4">
                  <p className="font-heading text-sm font-bold text-navy">
                    {slot.label}
                  </p>
                  <p className="mt-0.5 text-xs text-charcoal/60">
                    Project Category: {slot.category}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.18} className="mt-8 text-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-sm font-semibold text-navy transition-colors hover:text-orange-brand"
          >
            <MessageSquarePlus className="h-4 w-4 text-orange-brand" />
            Worked with BV Construction? Share your feedback via our contact
            form.
          </a>
        </Reveal>
      </div>
    </section>
  );
}
