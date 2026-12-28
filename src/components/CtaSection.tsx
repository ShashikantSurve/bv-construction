import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/data";
import { Reveal } from "./MotionPrimitives";

export function CtaSection() {
  return (
    <section className="relative overflow-hidden bg-navy-dark py-24 md:py-28">
      <Image
        src="/images/cta-bg.jpg"
        alt="Contemporary glass and steel high-rise office towers rising against a dusk sky"
        fill
        sizes="100vw"
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-navy-dark/95 via-navy/90 to-navy-dark/80" />

      <div className="container-custom relative z-10">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-orange-brand/40 bg-orange-brand/15 px-4 py-1 text-xs font-bold uppercase tracking-[0.18em] text-orange-brand">
            Start Your Enquiry
          </span>
          <h2 className="mt-5 font-heading text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
            Planning Your Next Construction Project?
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-concrete/90 sm:text-lg">
            Let&apos;s turn your ideas into reality with dependable construction
            and property solutions.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="#contact"
              className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-orange-brand px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-orange-brand/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-orange-hover sm:w-auto sm:text-base"
            >
              Request a Free Quote
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-white/30 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:border-[#25D366] hover:bg-[#25D366] sm:w-auto sm:text-base"
            >
              <MessageCircle className="h-5 w-5" />
              Contact Us on WhatsApp
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
