import Image from "next/image";
import {
  CheckCircle2,
  Compass,
  Target,
  Building2,
  Phone,
  MessageCircle,
  UserRound,
} from "lucide-react";
import {
  TARGET_CUSTOMERS,
  OWNER_PROFILE,
  SITE_CONFIG,
  getWhatsAppUrl,
} from "@/lib/data";
import { Reveal } from "./MotionPrimitives";

export function AboutSection() {
  return (
    <section
      id="about"
      className="section-padding relative overflow-hidden bg-white"
    >
      <div className="container-custom">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Professional Construction Photography */}
          <Reveal className="lg:col-span-6">
            <div className="relative">
              {/* Architectural offset backing block */}
              <div
                aria-hidden="true"
                className="absolute -bottom-4 -right-4 hidden h-full w-full rounded-xl border-2 border-orange-brand/40 bg-concrete-light sm:block"
              />
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl shadow-premium">
                <Image
                  src="/images/about.jpg"
                  alt="Architect drafting detailed construction plans on blueprint paper with scale ruler"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>

              {/* Subtle floating brand plate */}
              <div className="absolute bottom-5 left-5 right-5 sm:right-auto sm:max-w-xs rounded-lg border border-white/15 bg-navy/95 p-4 text-white shadow-xl backdrop-blur-sm">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-orange-brand">
                  BV Construction • Pune
                </p>
                <p className="mt-1 font-heading text-sm font-bold leading-snug">
                  Complete Construction &amp; Property Solutions
                </p>
              </div>
            </div>

            {/* Compact Owner & Manager Card */}
            <div className="mt-10 flex flex-col gap-4 rounded-xl border border-concrete bg-white p-4 shadow-card sm:flex-row sm:items-center sm:p-5">
              {/* Portrait / Placeholder Frame */}
              <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full border-2 border-white bg-white shadow-md ring-2 ring-orange-brand/60 sm:h-28 sm:w-28">
                {OWNER_PROFILE.photo ? (
                  <Image
                    src={OWNER_PROFILE.photo}
                    alt={`${OWNER_PROFILE.name} - ${OWNER_PROFILE.role} at BV Construction`}
                    fill
                    sizes="112px"
                    className="object-cover object-center scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-navy to-navy-dark text-white">
                    <UserRound className="h-7 w-7 text-orange-brand" />
                    <span className="mt-1 font-heading text-xs font-bold tracking-widest text-white/95">
                      {OWNER_PROFILE.initials}
                    </span>
                    <span className="mt-0.5 text-[9px] uppercase tracking-wider text-concrete/70">
                      Add Photo
                    </span>
                  </div>
                )}
              </div>

              {/* Owner Details */}
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center rounded bg-orange-soft px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-orange-hover">
                    {OWNER_PROFILE.role}
                  </span>
                </div>
                <h3 className="mt-1.5 font-heading text-lg font-extrabold text-navy">
                  {OWNER_PROFILE.name}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-charcoal/75">
                  {OWNER_PROFILE.summary}
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy transition-colors hover:text-orange-brand"
                  >
                    <Phone className="h-3.5 w-3.5 text-orange-brand" />
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                  <span className="text-concrete-dark">|</span>
                  <a
                    href={getWhatsAppUrl(
                      `Hello ${OWNER_PROFILE.name}, I would like to discuss a project with BV Construction.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy transition-colors hover:text-[#1ebe5a]"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-[#25D366]" />
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right: Editorial Copy */}
          <Reveal delay={0.1} className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-orange-brand">
              <span className="h-0.5 w-8 bg-orange-brand" />
              About BV Construction
            </span>

            <h2 className="mt-4 font-heading text-3xl font-extrabold leading-tight text-navy sm:text-4xl">
              Building Quality. Delivering Trust.
            </h2>

            <p className="mt-5 text-base leading-relaxed text-charcoal/85">
              BV Construction provides comprehensive construction, waterproofing,
              renovation and property improvement solutions. We focus on quality
              workmanship, reliable execution and practical solutions designed to
              protect and enhance your property.
            </p>

            {/* Commitment & Approach */}
            <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-concrete bg-concrete-light/60 p-4">
                <div className="flex items-center gap-2.5 text-navy">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-orange-brand" />
                  <h3 className="font-heading text-sm font-bold">
                    Commitment to Quality
                  </h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/75">
                  Methodical site preparation, careful material handling, and
                  disciplined execution on every scope of work.
                </p>
              </div>

              <div className="rounded-lg border border-concrete bg-concrete-light/60 p-4">
                <div className="flex items-center gap-2.5 text-navy">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-orange-brand" />
                  <h3 className="font-heading text-sm font-bold">
                    Customer-Focused Approach
                  </h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/75">
                  Clear scopes, practical recommendations, and honest
                  communication tailored to each property&apos;s actual needs.
                </p>
              </div>
            </div>

            {/* Mission & Vision */}
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="border-l-[3px] border-navy pl-4">
                <div className="flex items-center gap-2 text-navy">
                  <Target className="h-4 w-4 text-orange-brand" />
                  <h3 className="font-heading text-sm font-bold uppercase tracking-wide">
                    Our Mission
                  </h3>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-charcoal/80">
                  To deliver dependable construction, repair, and property
                  enhancement services through sound workmanship, transparent
                  planning, and responsive service.
                </p>
              </div>

              <div className="border-l-[3px] border-orange-brand pl-4">
                <div className="flex items-center gap-2 text-navy">
                  <Compass className="h-4 w-4 text-orange-brand" />
                  <h3 className="font-heading text-sm font-bold uppercase tracking-wide">
                    Our Vision
                  </h3>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-charcoal/80">
                  To be recognized across Pune as a trusted, single-roof partner
                  for lasting residential, commercial, and civil property
                  solutions.
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Who We Serve Band */}
        <Reveal delay={0.15} className="mt-16 rounded-xl border border-concrete bg-concrete-light/70 p-6 md:p-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-navy text-white">
                <Building2 className="h-5 w-5 text-orange-brand" />
              </div>
              <div>
                <h3 className="font-heading text-base font-bold text-navy">
                  Who We Serve
                </h3>
                <p className="text-xs text-charcoal/70">
                  Practical civil and property solutions across sectors
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5 lg:justify-end">
              {TARGET_CUSTOMERS.map((client) => (
                <span
                  key={client}
                  className="inline-flex items-center rounded-md border border-navy/10 bg-white px-3.5 py-1.5 text-xs font-medium text-navy shadow-sm"
                >
                  {client}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
