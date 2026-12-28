import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Clock,
  Instagram,
  Facebook,
  Linkedin,
  ArrowUpRight,
} from "lucide-react";
import { Logo } from "./Logo";
import { SERVICES, SITE_CONFIG, getWhatsAppUrl } from "@/lib/data";

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/#about" },
  { label: "Our Services", href: "/#services" },
  { label: "Why Choose Us", href: "/#why-choose-us" },
  { label: "Our Work Process", href: "/#process" },
  { label: "Our Work", href: "/#our-work" },
  { label: "Sample Gallery", href: "/#projects" },
  { label: "Contact Us", href: "/#contact" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy-dark text-white pb-20 md:pb-0">
      {/* Top orange architectural accent rule */}
      <div className="h-1 w-full bg-gradient-to-r from-navy via-orange-brand to-navy" />

      <div className="container-custom py-16 md:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand Intro */}
          <div className="lg:col-span-4 space-y-5">
            <Logo variant="light" />
            <p className="max-w-sm text-sm leading-relaxed text-concrete/80">
              {SITE_CONFIG.name} provides complete construction, waterproofing,
              basement protection, marble and flooring, plumbing, renovation,
              painting, and structural repair solutions across {SITE_CONFIG.city}.
            </p>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-orange-brand">
              {SITE_CONFIG.tagline}
            </p>

            {/* Social Media Links + WhatsApp */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Contact BV Construction on WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-md bg-white/10 text-white transition-colors hover:bg-[#25D366]"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
              <a
                href="#"
                aria-label="BV Construction Instagram (placeholder link)"
                className="flex h-10 w-10 items-center justify-center rounded-md bg-white/10 text-white transition-colors hover:bg-orange-brand"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="#"
                aria-label="BV Construction Facebook (placeholder link)"
                className="flex h-10 w-10 items-center justify-center rounded-md bg-white/10 text-white transition-colors hover:bg-orange-brand"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href="#"
                aria-label="BV Construction LinkedIn (placeholder link)"
                className="flex h-10 w-10 items-center justify-center rounded-md bg-white/10 text-white transition-colors hover:bg-orange-brand"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-white mb-5">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-1.5 text-concrete/75 transition-colors hover:text-orange-brand"
                  >
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: All 9 Services */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-white mb-5">
              Our Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="group inline-flex items-start gap-2 text-concrete/75 transition-colors hover:text-orange-brand"
                  >
                    <span className="mt-0.5 text-[11px] font-bold text-orange-brand/80 tabular-nums">
                      {service.number}
                    </span>
                    <span className="leading-snug">{service.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-white mb-5">
              Contact Information
            </h3>
            <ul className="space-y-4 text-sm text-concrete/80">
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 shrink-0 mt-1 text-orange-brand" />
                <span>{SITE_CONFIG.address}</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="h-4 w-4 shrink-0 mt-0.5 text-orange-brand" />
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="hover:text-orange-brand transition-colors"
                >
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="h-4 w-4 shrink-0 mt-0.5 text-orange-brand" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="break-all hover:text-orange-brand transition-colors"
                >
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="h-4 w-4 shrink-0 mt-0.5 text-orange-brand" />
                <span>{SITE_CONFIG.hours}</span>
              </li>
            </ul>

            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-md border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:border-orange-brand hover:bg-orange-brand"
            >
              <MessageCircle className="h-4 w-4" />
              Chat on WhatsApp
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="border-t border-white/10">
        <div className="container-custom flex flex-col items-center justify-between gap-3 py-5 text-xs text-concrete/60 sm:flex-row">
          <p>© {year} {SITE_CONFIG.name}. All rights reserved.</p>
          <p>
            Complete Construction &amp; Property Solutions • Pune, Maharashtra
          </p>
        </div>
      </div>
    </footer>
  );
}
