import {
  ShieldCheck,
  CheckCircle2,
  HardHat,
  Users,
  Ruler,
  Layers,
} from "lucide-react";
import { WHY_CHOOSE_US } from "@/lib/data";
import { Reveal } from "./MotionPrimitives";

const ICON_MAP = {
  ShieldCheck,
  CheckCircle2,
  HardHat,
  Users,
  Ruler,
  Layers,
};

export function WhyChooseUsSection() {
  return (
    <section
      id="why-choose-us"
      className="section-padding relative overflow-hidden bg-navy text-white"
    >
      {/* Subtle geometric background accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-orange-brand/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-navy-light/50 blur-3xl"
      />

      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-orange-brand">
              <span className="h-0.5 w-8 bg-orange-brand" />
              Why Choose BV Construction?
            </span>
            <h2 className="mt-3 font-heading text-3xl font-extrabold text-white sm:text-4xl">
              Why Choose Us?
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-concrete/80 sm:text-base">
              We focus on fundamentals that protect your investment: sound
              execution, practical engineering judgment, clear communication,
              and coordinated multi-service delivery.
            </p>
          </Reveal>
        </div>

        {/* Six Professional Feature Cards */}
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_US.map((feature, index) => {
            const Icon = ICON_MAP[feature.icon];
            return (
              <Reveal key={feature.title} delay={(index % 3) * 0.07}>
                <div className="group h-full rounded-xl border border-white/15 bg-white/5 p-7 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-orange-brand/50 hover:bg-white/10">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-orange-brand/15 text-orange-brand transition-colors duration-300 group-hover:bg-orange-brand group-hover:text-white">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-heading text-lg font-bold text-white">
                    {feature.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-concrete/80">
                    {feature.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
