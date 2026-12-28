import {
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  Clock,
  ExternalLink,
} from "lucide-react";
import { SITE_CONFIG, getWhatsAppUrl } from "@/lib/data";
import { ContactForm } from "./ContactForm";
import { Reveal } from "./MotionPrimitives";

export function ContactSection() {
  return (
    <section
      id="contact"
      className="section-padding bg-concrete-light/70 bg-architectural-grid"
    >
      <div className="container-custom">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-orange-brand">
            <span className="h-0.5 w-8 bg-orange-brand" />
            Contact Us
            <span className="h-0.5 w-8 bg-orange-brand" />
          </span>
          <h2 className="mt-3 font-heading text-3xl font-extrabold text-navy sm:text-4xl">
            Get in Touch for a Free Consultation
          </h2>
          <p className="mt-4 text-base leading-relaxed text-charcoal/80">
            Share your project details below to discuss site inspection, scope,
            and estimation with BV Construction.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Contact Information Card + Map */}
          <Reveal className="flex flex-col gap-6 lg:col-span-5">
            <div className="rounded-xl border border-navy/10 bg-navy p-7 text-white shadow-premium sm:p-8">
              <h3 className="font-heading text-xl font-bold text-white">
                Contact Information
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-concrete/75">
                Reach out directly by phone or WhatsApp to schedule a site
                inspection across Pune. Email and office address are currently
                editable placeholders.
              </p>

              <ul className="mt-7 space-y-5 text-sm">
                <li className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-orange-brand">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-concrete/60">
                      Phone Number
                    </p>
                    <a
                      href={SITE_CONFIG.phoneHref}
                      className="mt-0.5 block font-heading text-base font-bold text-white hover:text-orange-brand transition-colors"
                    >
                      {SITE_CONFIG.phoneDisplay}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#25D366]/20 text-[#25D366]">
                    <MessageCircle className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-concrete/60">
                      WhatsApp
                    </p>
                    <a
                      href={getWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 inline-flex items-center gap-1.5 font-heading text-base font-bold text-white hover:text-[#25D366] transition-colors"
                    >
                      {SITE_CONFIG.phoneDisplay}
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-orange-brand">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-concrete/60">
                      Email Address
                    </p>
                    <a
                      href={`mailto:${SITE_CONFIG.email}`}
                      className="mt-0.5 block break-all font-medium text-white hover:text-orange-brand transition-colors"
                    >
                      {SITE_CONFIG.email}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-orange-brand">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-concrete/60">
                      Office Address
                    </p>
                    <p className="mt-0.5 text-concrete/90 leading-relaxed">
                      {SITE_CONFIG.address}
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-orange-brand">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-concrete/60">
                      Working Hours
                    </p>
                    <p className="mt-0.5 text-concrete/90">{SITE_CONFIG.hours}</p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Map Integration pointing to Pune */}
            <div className="overflow-hidden rounded-xl border border-concrete bg-white shadow-card">
              <div className="flex items-center justify-between border-b border-concrete px-4 py-3">
                <div className="flex items-center gap-2 text-xs font-semibold text-navy">
                  <MapPin className="h-4 w-4 text-orange-brand" />
                  Service Area: Pune, Maharashtra
                </div>
                <a
                  href={SITE_CONFIG.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-orange-brand hover:text-orange-hover"
                >
                  Open Google Maps
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
              <div className="relative h-56 w-full bg-concrete-light">
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-center px-6 text-charcoal/70">
                  <MapPin className="h-6 w-6 text-orange-brand" />
                  <p className="font-heading text-sm font-bold text-navy">
                    Pune, Maharashtra, India
                  </p>
                  <p className="text-xs">
                    Click &ldquo;Open Google Maps&rdquo; above to view directions.
                  </p>
                </div>
                <iframe
                  title="BV Construction Service Area Map - Pune, Maharashtra"
                  src="https://www.google.com/maps?q=Pune,Maharashtra,India&output=embed"
                  className="relative z-10 h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </Reveal>

          {/* Right: Enquiry Form */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="h-full rounded-xl border border-concrete bg-white p-7 shadow-premium sm:p-9">
              <h3 className="font-heading text-2xl font-extrabold text-navy">
                Request a Free Quote
              </h3>
              <p className="mt-2 text-sm text-charcoal/75">
                Fill out the form below and specify your required service and
                project locality in Pune. Fields marked with{" "}
                <span className="font-semibold text-orange-brand">*</span> are
                required.
              </p>

              <div className="mt-7">
                <ContactForm />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
