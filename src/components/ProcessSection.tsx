import { WORK_PROCESS } from "@/lib/data";
import { Reveal } from "./MotionPrimitives";

export function ProcessSection() {
  return (
    <section id="process" className="section-padding bg-white">
      <div className="container-custom">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-orange-brand">
            <span className="h-0.5 w-8 bg-orange-brand" />
            Our Work Process
            <span className="h-0.5 w-8 bg-orange-brand" />
          </span>
          <h2 className="mt-3 font-heading text-3xl font-extrabold text-navy sm:text-4xl">
            A Clear, Structured Approach
          </h2>
          <p className="mt-4 text-base leading-relaxed text-charcoal/80">
            Every project follows a five-step workflow designed to keep scope,
            quality, and handover completely transparent from day one.
          </p>
        </Reveal>

        {/* Horizontal Timeline on Desktop / Vertical Stack on Mobile */}
        <div className="relative mt-16">
          {/* Connecting line (desktop only) */}
          <div
            aria-hidden="true"
            className="absolute left-0 right-0 top-[34px] hidden h-0.5 bg-gradient-to-r from-navy/10 via-orange-brand/70 to-navy/10 lg:block"
          />

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-5 lg:gap-6">
            {WORK_PROCESS.map((item, index) => (
              <Reveal key={item.step} delay={index * 0.08} className="relative">
                <div className="flex flex-col items-start lg:items-center lg:text-center">
                  {/* Step circle */}
                  <div className="relative z-10 flex h-[68px] w-[68px] items-center justify-center rounded-full border-4 border-white bg-navy font-heading text-xl font-extrabold text-white shadow-card ring-1 ring-navy/15 transition-colors duration-300 hover:bg-orange-brand">
                    {item.step}
                  </div>

                  {/* Mobile connector indicator */}
                  <div className="mt-5 w-full rounded-xl border border-concrete bg-concrete-light/55 p-5 transition-all duration-300 hover:border-orange-brand/40 hover:bg-white hover:shadow-card lg:min-h-[146px]">
                    <h3 className="font-heading text-base font-bold text-navy">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-charcoal/75">
                      {item.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
