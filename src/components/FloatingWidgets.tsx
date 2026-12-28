"use client";

import { useEffect, useState } from "react";
import { ArrowUp, MessageCircle, Phone } from "lucide-react";
import { SITE_CONFIG, getWhatsAppUrl } from "@/lib/data";

export function FloatingWidgets() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* Desktop / Tablet Floating Action Buttons */}
      <div className="fixed bottom-6 right-5 z-40 hidden md:flex flex-col items-end gap-3">
        {showTop && (
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-concrete bg-white text-navy shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-navy hover:text-white"
          >
            <ArrowUp className="h-5 w-5" />
          </button>
        )}

        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with BV Construction on WhatsApp"
          className="group flex items-center gap-2.5 rounded-full bg-[#25D366] px-4 py-3 text-white shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1ebe5a] hover:shadow-xl"
        >
          <MessageCircle className="h-5 w-5 fill-current" />
          <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold transition-all duration-300 group-hover:max-w-xs">
            WhatsApp Us
          </span>
        </a>
      </div>

      {/* Mobile Sticky Bottom Contact CTA Bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex md:hidden items-stretch border-t border-navy/15 bg-white shadow-[0_-6px_24px_rgba(16,42,67,0.12)]">
        <a
          href={SITE_CONFIG.phoneHref}
          className="flex flex-1 items-center justify-center gap-2 py-3.5 text-sm font-semibold text-navy active:bg-concrete-light"
        >
          <Phone className="h-4 w-4 text-orange-brand" />
          Call Now
        </a>
        <div className="w-px bg-concrete" />
        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-1 items-center justify-center gap-2 bg-[#25D366] py-3.5 text-sm font-semibold text-white active:bg-[#1ebe5a]"
        >
          <MessageCircle className="h-4 w-4 fill-current" />
          WhatsApp
        </a>
        <div className="w-px bg-white/25" />
        <a
          href="/#contact"
          className="flex flex-1 items-center justify-center bg-orange-brand py-3.5 text-sm font-semibold text-white active:bg-orange-hover"
        >
          Free Quote
        </a>
      </div>
    </>
  );
}
