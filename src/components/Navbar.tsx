"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, Phone, ArrowRight } from "lucide-react";
import { Logo } from "./Logo";
import { SERVICES, SITE_CONFIG } from "@/lib/data";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/#about" },
  { label: "Services", href: "/#services", hasDropdown: true },
  { label: "Our Work", href: "/#our-work" },
  { label: "Gallery", href: "/#projects" },
  { label: "Why Choose Us", href: "/#why-choose-us" },
  { label: "Contact Us", href: "/#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  const solidBar = scrolled || !isHome || mobileOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solidBar
          ? "bg-white/95 backdrop-blur-md border-b border-concrete shadow-sm"
          : "bg-navy-dark/35 backdrop-blur-sm border-b border-white/10"
      }`}
    >
      {/* Top subtle utility bar on desktop when at very top */}
      {!scrolled && isHome && (
        <div className="hidden lg:block border-b border-white/10 bg-navy-dark/50">
          <div className="container-custom flex items-center justify-between py-1.5 text-xs text-white/80">
            <span>{SITE_CONFIG.positioning} • {SITE_CONFIG.city}</span>
            <div className="flex items-center gap-5">
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex items-center gap-1.5 hover:text-orange-brand transition-colors"
              >
                <Phone className="h-3.5 w-3.5 text-orange-brand" />
                <span>{SITE_CONFIG.phoneDisplay}</span>
              </a>
              <span className="text-white/30">|</span>
              <span>{SITE_CONFIG.email}</span>
            </div>
          </div>
        </div>
      )}

      <div className="container-custom">
        <div className="flex h-[74px] items-center justify-between gap-4">
          <Logo variant={solidBar ? "dark" : "light"} />

          {/* Desktop Navigation */}
          <nav
            className="hidden lg:flex items-center gap-1 xl:gap-2"
            aria-label="Primary navigation"
          >
            {NAV_LINKS.map((link) => {
              if (link.hasDropdown) {
                return (
                  <div
                    key={link.label}
                    className="relative"
                    onMouseEnter={() => setServicesOpen(true)}
                    onMouseLeave={() => setServicesOpen(false)}
                  >
                    <Link
                      href={link.href}
                      className={`inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                        solidBar
                          ? "text-charcoal hover:text-navy"
                          : "text-white/95 hover:text-orange-brand"
                      }`}
                    >
                      {link.label}
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          servicesOpen ? "rotate-180" : ""
                        }`}
                      />
                    </Link>

                    {/* Services Dropdown */}
                    {servicesOpen && (
                      <div className="absolute left-1/2 top-full w-[720px] -translate-x-1/2 pt-2">
                        <div className="rounded-xl border border-concrete bg-white p-4 shadow-premium">
                          <div className="mb-3 flex items-center justify-between border-b border-concrete/80 pb-2.5 px-2">
                            <span className="text-xs font-semibold uppercase tracking-wider text-navy/70">
                              Our 9 Core Service Categories
                            </span>
                            <Link
                              href="/#services"
                              onClick={() => setServicesOpen(false)}
                              className="inline-flex items-center gap-1 text-xs font-semibold text-orange-brand hover:text-orange-hover"
                            >
                              View All
                              <ArrowRight className="h-3.5 w-3.5" />
                            </Link>
                          </div>
                          <div className="grid grid-cols-3 gap-1.5">
                            {SERVICES.map((service) => (
                              <Link
                                key={service.id}
                                href={`/services/${service.slug}`}
                                onClick={() => setServicesOpen(false)}
                                className="group flex items-start gap-2.5 rounded-lg p-2.5 transition-colors hover:bg-concrete-light"
                              >
                                <span className="mt-0.5 text-[11px] font-bold text-orange-brand tabular-nums">
                                  {service.number}
                                </span>
                                <div>
                                  <p className="text-xs font-semibold text-navy group-hover:text-orange-hover transition-colors leading-snug">
                                    {service.title}
                                  </p>
                                  <p className="mt-0.5 text-[11px] text-charcoal/65 line-clamp-1">
                                    {service.items.length} specialized solutions
                                  </p>
                                </div>
                              </Link>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                    solidBar
                      ? "text-charcoal hover:text-navy"
                      : "text-white/95 hover:text-orange-brand"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 rounded-md bg-orange-brand px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-orange-hover hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-brand focus-visible:ring-offset-2"
            >
              Get a Free Quote
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`inline-flex lg:hidden items-center justify-center rounded-md p-2 transition-colors ${
              solidBar
                ? "text-navy hover:bg-concrete-light"
                : "text-white hover:bg-white/10"
            }`}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-concrete bg-white max-h-[calc(100vh-74px)] overflow-y-auto shadow-xl">
          <div className="container-custom py-5 space-y-2">
            {NAV_LINKS.map((link) => {
              if (link.hasDropdown) {
                return (
                  <div key={link.label} className="border-b border-concrete/60 pb-2">
                    <button
                      type="button"
                      onClick={() => setMobileServicesOpen((prev) => !prev)}
                      className="flex w-full items-center justify-between py-2.5 text-base font-semibold text-navy"
                    >
                      <span>{link.label}</span>
                      <ChevronDown
                        className={`h-5 w-5 text-orange-brand transition-transform ${
                          mobileServicesOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {mobileServicesOpen && (
                      <div className="mt-1 space-y-1 pl-2 pb-2">
                        {SERVICES.map((service) => (
                          <Link
                            key={service.id}
                            href={`/services/${service.slug}`}
                            onClick={() => setMobileOpen(false)}
                            className="flex items-center gap-2.5 rounded-md px-3 py-2 text-sm text-charcoal hover:bg-concrete-light hover:text-navy"
                          >
                            <span className="text-xs font-bold text-orange-brand">
                              {service.number}
                            </span>
                            <span>{service.title}</span>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block border-b border-concrete/60 py-2.5 text-base font-semibold text-navy hover:text-orange-brand"
                >
                  {link.label}
                </Link>
              );
            })}

            <div className="pt-4 space-y-3">
              <Link
                href="/#contact"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-md bg-orange-brand px-5 py-3 text-sm font-semibold text-white hover:bg-orange-hover"
              >
                Get a Free Quote
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={SITE_CONFIG.phoneHref}
                className="flex w-full items-center justify-center gap-2 rounded-md border border-navy/20 bg-concrete-light px-5 py-3 text-sm font-semibold text-navy"
              >
                <Phone className="h-4 w-4 text-orange-brand" />
                {SITE_CONFIG.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
