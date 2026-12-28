import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  Phone,
  Building2,
} from "lucide-react";
import { SERVICES, SITE_CONFIG, getWhatsAppUrl } from "@/lib/data";
import { ContactForm } from "@/components/ContactForm";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return SERVICES.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) {
    return { title: "Service Not Found | BV Construction" };
  }
  return {
    title: service.metaTitle,
    description: service.metaDescription,
  };
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const serviceIndex = SERVICES.findIndex((s) => s.slug === slug);

  if (serviceIndex === -1) {
    notFound();
  }

  const service = SERVICES[serviceIndex];
  const prevService =
    SERVICES[(serviceIndex - 1 + SERVICES.length) % SERVICES.length];
  const nextService = SERVICES[(serviceIndex + 1) % SERVICES.length];

  const whatsappMessage = `Hello BV Construction, I would like to enquire about "${service.title}" in Pune.`;

  return (
    <div className="pt-[74px]">
      {/* Service Hero Banner */}
      <section className="relative overflow-hidden bg-navy-dark py-20 md:py-28 text-white">
        <Image
          src={service.image}
          alt={service.imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-dark/95 via-navy/85 to-navy-dark/70" />

        <div className="container-custom relative z-10">
          <Link
            href="/#services"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-concrete/80 transition-colors hover:text-orange-brand"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to All Services
          </Link>

          <div className="mt-6 flex items-center gap-3">
            <span className="inline-flex items-center rounded bg-orange-brand px-3 py-1 font-heading text-xs font-extrabold tracking-widest text-white">
              SERVICE {service.number}
            </span>
            <span className="text-xs font-medium uppercase tracking-wider text-concrete/75">
              BV Construction • Pune
            </span>
          </div>

          <h1 className="mt-4 max-w-3xl font-heading text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
            {service.title}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-concrete/90 sm:text-lg">
            {service.shortDescription}
          </p>

          <div className="mt-8 flex flex-col gap-3.5 sm:flex-row">
            <a
              href="#service-enquiry"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-orange-brand px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-orange-hover"
            >
              Request a Free Quote
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={getWhatsAppUrl(whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:border-[#25D366] hover:bg-[#25D366]"
            >
              <MessageCircle className="h-4 w-4" />
              Enquire on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left Detail Column */}
            <div className="lg:col-span-7 space-y-12">
              {/* Overview */}
              <div>
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-orange-brand">
                  <span className="h-0.5 w-8 bg-orange-brand" />
                  Service Overview
                </span>
                <h2 className="mt-3 font-heading text-2xl font-extrabold text-navy sm:text-3xl">
                  About {service.shortTitle}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-charcoal/85">
                  {service.overview}
                </p>

                <div className="relative mt-7 aspect-[16/10] w-full overflow-hidden rounded-xl border border-concrete shadow-card">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover object-center"
                  />
                  <span className="absolute bottom-3 left-3 rounded bg-navy-dark/80 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-concrete backdrop-blur-sm">
                    Representative Sample Photograph
                  </span>
                </div>
              </div>

              {/* Complete List of Specialized Services */}
              <div>
                <h3 className="font-heading text-xl font-extrabold text-navy sm:text-2xl">
                  Included Solutions Under {service.shortTitle}
                </h3>
                <p className="mt-2 text-sm text-charcoal/75">
                  Every scope is assessed on site and tailored to the property
                  type and technical requirement.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {service.items.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-3 rounded-lg border border-concrete bg-concrete-light/55 px-4 py-3.5 transition-colors hover:border-orange-brand/40 hover:bg-white"
                    >
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-orange-brand" />
                      <span className="text-sm font-semibold text-navy">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Approach Highlights */}
              <div>
                <h3 className="font-heading text-xl font-extrabold text-navy sm:text-2xl">
                  How We Approach This Service
                </h3>
                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {service.highlights.map((item, idx) => (
                    <div
                      key={item.title}
                      className="rounded-xl border border-concrete bg-white p-5 shadow-sm"
                    >
                      <span className="font-heading text-xs font-extrabold text-orange-brand">
                        0{idx + 1}
                      </span>
                      <h4 className="mt-2 font-heading text-base font-bold text-navy">
                        {item.title}
                      </h4>
                      <p className="mt-2 text-xs leading-relaxed text-charcoal/75">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Ideal For */}
              <div className="rounded-xl border border-navy/10 bg-navy p-6 text-white sm:p-7">
                <div className="flex items-center gap-3">
                  <Building2 className="h-5 w-5 text-orange-brand" />
                  <h3 className="font-heading text-lg font-bold text-white">
                    Ideal Property &amp; Client Types
                  </h3>
                </div>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  {service.idealFor.map((client) => (
                    <span
                      key={client}
                      className="rounded-md bg-white/10 px-3.5 py-1.5 text-xs font-medium text-white"
                    >
                      {client}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Sticky Sidebar: Enquiry Form + Direct Contact + Other Services */}
            <aside className="lg:col-span-5">
              <div className="sticky top-[98px] space-y-6">
                <div
                  id="service-enquiry"
                  className="scroll-mt-24 rounded-xl border border-concrete bg-concrete-light/50 p-6 shadow-premium sm:p-7"
                >
                  <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-orange-brand">
                    Service Enquiry
                  </span>
                  <h3 className="mt-1 font-heading text-xl font-extrabold text-navy">
                    Get a Quote for {service.shortTitle}
                  </h3>
                  <p className="mt-1.5 text-xs text-charcoal/75">
                    Share your site locality in Pune and requirements for a free
                    consultation.
                  </p>
                  <div className="mt-5">
                    <ContactForm defaultService={service.title} compact />
                  </div>
                </div>

                {/* Quick Call Box */}
                <div className="flex items-center justify-between gap-4 rounded-xl border border-navy/15 bg-white p-5 shadow-card">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-charcoal/60">
                      Need quick assistance?
                    </p>
                    <a
                      href={SITE_CONFIG.phoneHref}
                      className="mt-0.5 block font-heading text-lg font-bold text-navy hover:text-orange-brand"
                    >
                      {SITE_CONFIG.phoneDisplay}
                    </a>
                  </div>
                  <a
                    href={SITE_CONFIG.phoneHref}
                    aria-label="Call BV Construction"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-orange-brand text-white transition-colors hover:bg-orange-hover"
                  >
                    <Phone className="h-5 w-5" />
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Previous / Next Service Navigation */}
      <section className="border-t border-concrete bg-concrete-light/70 py-10">
        <div className="container-custom">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Link
              href={`/services/${prevService.slug}`}
              className="group flex items-center gap-4 rounded-xl border border-concrete bg-white p-5 transition-all hover:border-orange-brand/50 hover:shadow-card"
            >
              <ArrowLeft className="h-5 w-5 shrink-0 text-orange-brand transition-transform group-hover:-translate-x-1" />
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-charcoal/60">
                  Previous Service ({prevService.number})
                </span>
                <p className="font-heading text-base font-bold text-navy">
                  {prevService.title}
                </p>
              </div>
            </Link>

            <Link
              href={`/services/${nextService.slug}`}
              className="group flex items-center justify-between gap-4 rounded-xl border border-concrete bg-white p-5 text-right transition-all hover:border-orange-brand/50 hover:shadow-card"
            >
              <div className="ml-auto">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-charcoal/60">
                  Next Service ({nextService.number})
                </span>
                <p className="font-heading text-base font-bold text-navy">
                  {nextService.title}
                </p>
              </div>
              <ArrowRight className="h-5 w-5 shrink-0 text-orange-brand transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
