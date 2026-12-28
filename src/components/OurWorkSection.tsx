"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Camera,
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import {
  REAL_WORK_SECTIONS,
  type RealWorkPhoto,
} from "@/lib/data";
import { Reveal } from "./MotionPrimitives";

interface LightboxEntry extends RealWorkPhoto {
  sectionTitle: string;
}

export function OurWorkSection() {
  const [selectedSectionId, setSelectedSectionId] = useState<string>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleSections =
    selectedSectionId === "all"
      ? REAL_WORK_SECTIONS
      : REAL_WORK_SECTIONS.filter((sec) => sec.id === selectedSectionId);

  const flattenedPhotos: LightboxEntry[] = visibleSections.flatMap((section) =>
    section.photos.map((photo) => ({
      ...photo,
      sectionTitle: section.title,
    }))
  );

  const totalPhotos = REAL_WORK_SECTIONS.reduce(
    (sum, sec) => sum + sec.photos.length,
    0
  );

  const openLightbox = (photoId: string) => {
    const idx = flattenedPhotos.findIndex((p) => p.id === photoId);
    if (idx !== -1) setLightboxIndex(idx);
  };

  const closeLightbox = () => setLightboxIndex(null);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + flattenedPhotos.length) % flattenedPhotos.length
    );
  }, [flattenedPhotos.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % flattenedPhotos.length
    );
  }, [flattenedPhotos.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIndex, showPrev, showNext]);

  const activePhoto: LightboxEntry | null =
    lightboxIndex !== null ? flattenedPhotos[lightboxIndex] ?? null : null;

  return (
    <section
      id="our-work"
      className="section-padding bg-white border-t border-concrete/70"
    >
      <div className="container-custom">
        {/* Section Heading */}
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-orange-brand/30 bg-orange-soft px-4 py-1 text-xs font-bold uppercase tracking-[0.18em] text-orange-hover">
            <Camera className="h-3.5 w-3.5" />
            Actual Site Portfolio • {totalPhotos} Photos
          </span>
          <h2 className="mt-4 font-heading text-3xl font-extrabold text-navy sm:text-4xl">
            Our Completed &amp; Ongoing Work
          </h2>
          <p className="mt-4 text-base leading-relaxed text-charcoal/80">
            Real on-site photographs from BV Construction projects, organized
            section-wise by service so you can inspect our workmanship firsthand.
          </p>
        </Reveal>

        {/* Quick Service Filter Pills */}
        <div
          className="mt-10 flex flex-wrap items-center justify-center gap-2.5"
          role="tablist"
          aria-label="Filter actual work photos by service"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedSectionId === "all"}
            onClick={() => {
              setSelectedSectionId("all");
              setLightboxIndex(null);
            }}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 sm:text-sm ${
              selectedSectionId === "all"
                ? "bg-navy text-white shadow-md"
                : "border border-concrete bg-concrete-light/70 text-charcoal hover:border-orange-brand hover:text-navy"
            }`}
          >
            All Work ({totalPhotos})
          </button>

          {REAL_WORK_SECTIONS.map((section) => {
            const isActive = selectedSectionId === section.id;
            return (
              <button
                key={section.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setSelectedSectionId(section.id);
                  setLightboxIndex(null);
                }}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 sm:text-sm ${
                  isActive
                    ? "bg-orange-brand text-white shadow-md"
                    : "border border-concrete bg-concrete-light/70 text-charcoal hover:border-orange-brand hover:text-navy"
                }`}
              >
                {section.title} ({section.photos.length})
              </button>
            );
          })}
        </div>

        {/* Service-Wise Work Sections */}
        <div className="mt-14 space-y-16">
          {visibleSections.map((section) => (
            <Reveal key={section.id}>
              <div className="rounded-2xl border border-concrete bg-concrete-light/40 p-6 sm:p-8 lg:p-10">
                {/* Subsection Header */}
                <div className="flex flex-col gap-4 border-b border-concrete pb-6 md:flex-row md:items-end md:justify-between">
                  <div className="max-w-2xl">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex items-center rounded bg-navy px-2.5 py-1 font-heading text-xs font-bold tracking-wider text-orange-brand">
                        {section.number}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                        Actual Site Photos ({section.photos.length})
                      </span>
                    </div>

                    <h3 className="mt-3 font-heading text-2xl font-extrabold text-navy sm:text-3xl">
                      {section.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-charcoal/80 sm:text-base">
                      {section.description}
                    </p>
                  </div>

                  <Link
                    href={`/services/${section.serviceSlug}`}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-navy/15 bg-white px-4 py-2.5 text-xs font-semibold text-navy shadow-sm transition-all hover:border-orange-brand hover:text-orange-hover sm:text-sm"
                  >
                    Explore {section.serviceLabel}
                    <ArrowRight className="h-4 w-4 text-orange-brand" />
                  </Link>
                </div>

                {/* Photo Grid */}
                <div
                  className={`mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 ${
                    section.photos.length >= 5
                      ? "lg:grid-cols-3 xl:grid-cols-5"
                      : section.photos.length === 4
                        ? "lg:grid-cols-4"
                        : "lg:grid-cols-3"
                  }`}
                >
                  {section.photos.map((photo) => {
                    const isMixed =
                      section.id === "concrete-beam-repair" ||
                      section.id === "terrace-waterproofing";
                    return (
                      <figure
                        key={photo.id}
                        onClick={() => openLightbox(photo.id)}
                        className={`group relative cursor-pointer overflow-hidden rounded-xl border border-concrete bg-navy-dark shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover ${
                          isMixed ? "aspect-square" : "aspect-[3/4]"
                        }`}
                      >
                        <Image
                          src={photo.image}
                          alt={photo.alt}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                          className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                        />

                        {/* Actual Work Badge */}
                        <span className="absolute left-3 top-3 z-10 rounded bg-orange-brand px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white shadow-sm">
                          Site Work
                        </span>

                        {/* Zoom button */}
                        <span className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-navy opacity-0 shadow-sm transition-all duration-200 group-hover:opacity-100">
                          <Maximize2 className="h-4 w-4" />
                        </span>

                        {/* Bottom Caption Overlay */}
                        <figcaption className="absolute inset-x-0 bottom-0 flex flex-col justify-end bg-gradient-to-t from-navy-dark/95 via-navy-dark/65 to-transparent p-4 pt-14 text-white">
                          <p className="font-heading text-sm font-bold leading-snug text-white">
                            {photo.title}
                          </p>
                        </figcaption>
                      </figure>
                    );
                  })}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Fullscreen Interactive Lightbox */}
      <AnimatePresence>
        {activePhoto && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-navy-dark/95 p-4 backdrop-blur-sm sm:p-8"
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close lightbox"
              className="absolute right-5 top-5 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-orange-brand"
            >
              <X className="h-5 w-5" />
            </button>

            {flattenedPhotos.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    showPrev();
                  }}
                  aria-label="Previous photo"
                  className="absolute left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-orange-brand sm:left-6"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    showNext();
                  }}
                  aria-label="Next photo"
                  className="absolute right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-orange-brand sm:right-6"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>
              </>
            )}

            <div
              className="relative w-full max-w-4xl overflow-hidden rounded-xl bg-navy shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative h-[65vh] w-full bg-black sm:h-[70vh]">
                <Image
                  src={activePhoto.image}
                  alt={activePhoto.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 896px"
                  className="object-contain"
                />
              </div>

              <div className="flex flex-col gap-2 border-t border-white/10 bg-navy p-5 text-white sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-orange-brand">
                      {activePhoto.sectionTitle}
                    </span>
                    <span className="rounded bg-emerald-500/20 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-emerald-300">
                      Actual BV Construction Site Work
                    </span>
                  </div>
                  <h3 className="mt-1 font-heading text-lg font-bold text-white">
                    {activePhoto.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-concrete/80">
                    {activePhoto.caption}
                  </p>
                </div>

                <span className="shrink-0 text-xs font-semibold text-concrete/70 tabular-nums">
                  {lightboxIndex + 1} / {flattenedPhotos.length}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
