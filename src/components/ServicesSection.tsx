import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SERVICES } from "@/lib/data";
import { Reveal } from "./MotionPrimitives";

export function ServicesSection() {
  return (
    <section
      id="services"
      className="section-padding relative bg-concrete-light bg-architectural-grid"
    >
      <div className="container-custom">
        {/* Section Header */}
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-orange-brand">
            <span className="h-0.5 w-8 bg-orange-brand" />
            Our Services
            <span className="h-0.5 w-8 bg-orange-brand" />
          </span>
          <h2 className="mt-3 font-heading text-3xl font-extrabold text-navy sm:text-4xl">
            Complete Solutions Under One Roof
          </h2>
          <p className="mt-4 text-base leading-relaxed text-charcoal/80">
            From specialized waterproofing and structural repairs to new
            construction, renovation, flooring, plumbing, painting, and
            fabrication—explore our nine dedicated service categories.
          </p>
        </Reveal>

        {/* 9 Service Cards Grid (3x3 balanced layout on desktop) */}
        <div className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => (
            <Reveal key={service.id} delay={(index % 3) * 0.06}>
              <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-concrete bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-navy/20 hover:shadow-card-hover">
                {/* Service Image */}
                <Link
                  href={`/services/${service.slug}`}
                  className="relative block aspect-[16/11] w-full overflow-hidden bg-navy-dark"
                >
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/70 via-navy-dark/15 to-transparent" />
                  <span className="absolute left-3.5 top-3.5 inline-flex items-center rounded bg-navy/90 px-2.5 py-1 font-heading text-xs font-bold tracking-wider text-orange-brand backdrop-blur-sm">
                    {service.number}
                  </span>
                </Link>

                {/* Card Body */}
                <div className="flex flex-1 flex-col p-5">
                  <Link href={`/services/${service.slug}`}>
                    <h3 className="font-heading text-lg font-bold leading-snug text-navy transition-colors group-hover:text-orange-hover">
                      {service.title}
                    </h3>
                  </Link>

                  <p className="mt-2.5 text-sm leading-relaxed text-charcoal/75">
                    {service.shortDescription}
                  </p>

                  {/* Sample sub-services list */}
                  <ul className="mt-4 space-y-1.5 border-t border-concrete/70 pt-3.5 text-xs text-charcoal/80">
                    {service.items.slice(0, 3).map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-orange-brand" />
                        <span className="truncate">{item}</span>
                      </li>
                    ))}
                    {service.items.length > 3 && (
                      <li className="pl-3.5 text-[11px] font-medium text-navy/60">
                        + {service.items.length - 3} more specialized services
                      </li>
                    )}
                  </ul>

                  {/* View Details Link */}
                  <div className="mt-auto pt-5">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy transition-colors hover:text-orange-brand"
                    >
                      View Details
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 text-orange-brand" />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
