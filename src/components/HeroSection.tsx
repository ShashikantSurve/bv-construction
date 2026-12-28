"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, MapPin, Shield } from "lucide-react";
import { SITE_CONFIG } from "@/lib/data";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-navy-dark pt-28 pb-16 lg:pt-32"
    >
      {/* Background High-Resolution Photograph */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero.jpg"
          alt="Civil engineers inspecting reinforced concrete slab and steel reinforcement work at a construction site"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center scale-[1.02]"
        />
        {/* Subtle dark architectural overlay for crisp readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-navy-dark/95 via-navy/85 to-navy-dark/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/90 via-navy-dark/25 to-navy-dark/40" />
      </div>

      {/* Subtle architectural line accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b from-orange-brand via-orange-brand/60 to-transparent"
      />

      <div className="container-custom relative z-10">
        <div className="max-w-3xl">
          {/* Location & Brand Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 backdrop-blur-sm"
          >
            <MapPin className="h-3.5 w-3.5 text-orange-brand" />
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-white/95">
              {SITE_CONFIG.city} • Civil &amp; Property Solutions
            </span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="font-heading text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            Building Strong Foundations.{" "}
            <span className="text-orange-brand">Creating Lasting Value.</span>
          </motion.h1>

          {/* Supporting Text */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-2xl text-base leading-relaxed text-concrete/90 sm:text-lg lg:text-xl"
          >
            From waterproofing and structural repairs to complete construction
            and renovation, BV Construction delivers dependable solutions for
            every property.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center"
          >
            <Link
              href="#services"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-orange-brand px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-orange-brand/25 transition-all duration-200 hover:bg-orange-hover hover:-translate-y-0.5 sm:text-base"
            >
              Explore Our Services
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-white/35 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:border-white hover:bg-white hover:text-navy sm:text-base"
            >
              Get a Free Consultation
            </Link>
          </motion.div>

          {/* Capability Highlights Strip (factual, non-fabricated) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.38 }}
            className="mt-14 grid grid-cols-1 gap-4 border-t border-white/15 pt-7 sm:grid-cols-3 sm:gap-6"
          >
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded bg-orange-brand/20 text-orange-brand">
                <Shield className="h-4 w-4" />
              </div>
              <div>
                <p className="font-heading text-sm font-bold text-white">
                  9 Core Specialties
                </p>
                <p className="text-xs text-concrete/75">
                  Waterproofing to civil construction
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded bg-orange-brand/20 text-orange-brand font-heading text-xs font-bold">
                R&amp;C
              </div>
              <div>
                <p className="font-heading text-sm font-bold text-white">
                  Residential &amp; Commercial
                </p>
                <p className="text-xs text-concrete/75">
                  Homes, societies, offices &amp; industry
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded bg-orange-brand/20 text-orange-brand font-heading text-xs font-bold">
                5
              </div>
              <div>
                <p className="font-heading text-sm font-bold text-white">
                  Structured Process
                </p>
                <p className="text-xs text-concrete/75">
                  Consultation through final handover
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Subtle scroll cue */}
      <a
        href="#about"
        aria-label="Scroll to About BV Construction"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-white/65 transition-colors hover:text-orange-brand md:flex"
      >
        <span className="text-[10px] font-semibold uppercase tracking-[0.22em]">
          Scroll
        </span>
        <ChevronDown className="h-4 w-4 animate-bounce" />
      </a>
    </section>
  );
}
