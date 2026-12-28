"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Info,
} from "lucide-react";
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  type GalleryItem,
} from "@/lib/data";
import { Reveal } from "./MotionPrimitives";

export function ProjectsGallery() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems =
    activeCategory === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + filteredItems.length) % filteredItems.length
    );
  }, [filteredItems.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredItems.length
    );
  }, [filteredItems.length]);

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

  const activeItem: GalleryItem | null =
    lightboxIndex !== null ? filteredItems[lightboxIndex] ?? null : null;

  return (
    <section
      id="projects"
      className="section-padding bg-concrete-light/60 border-y border-concrete/70"
    >
      <div className="container-custom">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-orange-brand">
            <span className="h-0.5 w-8 bg-orange-brand" />
            Our Projects &amp; Work Gallery
            <span className="h-0.5 w-8 bg-orange-brand" />
          </span>
          <h2 className="mt-3 font-heading text-3xl font-extrabold text-navy sm:text-4xl">
            Our Work Speaks for Itself.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-charcoal/80">
            Browse work categories covering waterproofing, civil construction,
            renovation, marble and flooring, plumbing, and structural repairs.
          </p>
        </Reveal>

        {/* Transparent Sample Image Notice */}
        <Reveal
          delay={0.06}
          className="mx-auto mt-6 flex max-w-3xl items-start gap-2.5 rounded-lg border border-navy/15 bg-white px-4 py-3 text-left text-xs leading-relaxed text-charcoal/80 shadow-sm sm:items-center"
        >
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-orange-brand sm:mt-0" />
          <p>
            <strong className="font-semibold text-navy">
              Representative Sample Gallery:
            </strong>{" "}
            Photographs displayed below are representative stock visuals used to
            illustrate each service discipline until actual completed BV
            Construction project photographs are provided.
          </p>
        </Reveal>

        {/* Category Filter Tabs */}
        <div
          className="mt-10 flex flex-wrap items-center justify-center gap-2.5"
          role="tablist"
          aria-label="Filter gallery by service category"
        >
          {GALLERY_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setActiveCategory(category);
                  setLightboxIndex(null);
                }}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 sm:text-sm ${
                  isActive
                    ? "bg-navy text-white shadow-md"
                    : "border border-concrete bg-white text-charcoal hover:border-orange-brand hover:text-navy"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Responsive Gallery Grid */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.figure
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                onClick={() => openLightbox(index)}
                className="group relative cursor-pointer overflow-hidden rounded-xl border border-concrete bg-navy-dark shadow-card aspect-[4/3]"
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />

                {/* Sample Visual Label */}
                <span className="absolute left-3.5 top-3.5 z-10 rounded bg-navy-dark/85 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-concrete backdrop-blur-sm">
                  Sample Visual
                </span>

                {/* Zoom icon */}
                <span className="absolute right-3.5 top-3.5 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-navy opacity-0 shadow-sm transition-all duration-200 group-hover:opacity-100">
                  <Maximize2 className="h-4 w-4" />
                </span>

                {/* Hover Overlay Caption */}
                <figcaption className="absolute inset-x-0 bottom-0 flex flex-col justify-end bg-gradient-to-t from-navy-dark/95 via-navy-dark/65 to-transparent p-5 pt-16 text-white transition-opacity duration-300">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-orange-brand">
                    {item.category}
                  </span>
                  <h3 className="mt-1 font-heading text-base font-bold text-white">
                    {item.title}
                  </h3>
                </figcaption>
              </motion.figure>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Interactive Lightbox Modal */}
      <AnimatePresence>
        {activeItem && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-navy-dark/95 p-4 backdrop-blur-sm sm:p-8"
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close lightbox"
              className="absolute right-5 top-5 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-orange-brand"
            >
              <X className="h-5 w-5" />
            </button>

            {filteredItems.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    showPrev();
                  }}
                  aria-label="Previous image"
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
                  aria-label="Next image"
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
              <div className="relative aspect-[16/10] w-full bg-black">
                <Image
                  src={activeItem.image}
                  alt={activeItem.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 896px"
                  className="object-contain"
                />
              </div>
              <div className="flex flex-col gap-2 border-t border-white/10 bg-navy p-5 text-white sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-orange-brand">
                      {activeItem.category}
                    </span>
                    <span className="rounded bg-white/10 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-concrete">
                      Representative Sample Image
                    </span>
                  </div>
                  <h3 className="mt-1 font-heading text-lg font-bold text-white">
                    {activeItem.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-concrete/75">
                    {activeItem.caption}
                  </p>
                </div>
                <span className="shrink-0 text-xs font-semibold text-concrete/70 tabular-nums">
                  {lightboxIndex + 1} / {filteredItems.length}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
