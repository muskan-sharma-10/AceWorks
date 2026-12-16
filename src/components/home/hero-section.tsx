"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from "lucide-react";
import { MaskedTextReveal } from "@/components/motion/reveal";
import { EASE_CORPORATE } from "@/components/motion/variants";
import { resolveVideoUrl } from "@/lib/media";
import { cn } from "@/lib/utils";

const HERO_SLIDES = [
  {
    id: "banner-origin",
    videoSrc:
      "https://nruxwrwy1xdq5hca.public.blob.vercel-storage.com/099076499-happy-asian-senior-farmer-and-_H264HD1080.mov",
    src: "/Website Pics/Copy of Farmer Couple.jpg",
    alt: "Senior farmer and rural farming community collaborating at origin",
    caption: "Origin Landscapes & Responsible Production",
  },
  {
    id: "banner-producers",
    videoSrc:
      "https://nruxwrwy1xdq5hca.public.blob.vercel-storage.com/121557022-team-farmers-raise-their-hands_H264HD1080-compressed.mp4",
    src: "/Website Pics/Copy of Carrying Coconut on Shoulders.jpg",
    alt: "Producer collective collaborating together in agricultural origin community",
    caption: "Producer Collectives & Inclusive Communities",
  },
  {
    id: "banner-processing",
    videoSrc:
      "https://nruxwrwy1xdq5hca.public.blob.vercel-storage.com/128511980-burmese-factory-workers-produc.mp4",
    src: "/Website Pics/Copy of Grape Vineyard.jpg",
    alt: "Coordinated primary processing, sorting, and agricultural value-chain operations",
    caption: "Managed Value-Chain Coordination & Market Access",
  },
  {
    id: "banner-landscape",
    videoSrc: "/Videos/067999979-aerial-shot-cypress-plants-bet_H264HD1080.mov",
    src: "/Website Pics/Copy of Green Fields with Fresh Crops.jpg",
    alt: "Aerial view of green cultivated rows and forest-fringe origin ecosystems",
    caption: "Origin Ecosystems & Sustainable Landscapes",
  },
];

const SLIDE_INTERVAL_MS = 9000;

export function HeroSection() {
  const prefersReduced = useReducedMotion();
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [videoReady, setVideoReady] = useState<Record<string, boolean>>({});
  const [videoFailed, setVideoFailed] = useState<Record<string, boolean>>({});
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (prefersReduced || isPaused) return;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [prefersReduced, isPaused]);

  const current = HERO_SLIDES[activeSlide];
  const resolvedVideoSrc = resolveVideoUrl(current.videoSrc);
  const isMov = resolvedVideoSrc.toLowerCase().split("?")[0].endsWith(".mov");
  const canPlayVideo = !videoFailed[current.id];

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || !canPlayVideo) return;
    vid.defaultMuted = true;
    vid.muted = isMuted;
    if (isPaused) {
      vid.pause();
    } else {
      vid.play().catch(() => {
        // Native poster image stays visible if autoplay is blocked
      });
    }
  }, [activeSlide, isPaused, isMuted, canPlayVideo]);

  const handlePrev = () => {
    setActiveSlide(
      (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
    );
  };

  const handleNext = () => {
    setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const togglePlayPause = () => {
    setIsPaused((prev) => !prev);
  };

  const toggleMute = () => {
    setIsMuted((prev) => !prev);
  };

  return (
    <section className="relative min-h-[92vh] flex items-end pb-16 sm:pb-24 lg:pb-28 pt-32 overflow-hidden bg-forest-deep">
      {/* Cinematic Background Slides with Fallback Poster + Client Video */}
      <AnimatePresence mode="sync" initial={false}>
        <motion.div
          key={current.id}
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0 }}
          transition={{
            opacity: { duration: prefersReduced ? 0 : 0.9, ease: EASE_CORPORATE },
            scale: { duration: prefersReduced ? 0 : 8, ease: "easeOut" },
          }}
          className="absolute inset-0"
        >
          {/* Poster Image Layer guarantees immediate non-blank visual while video streams */}
          <Image
            src={current.src}
            alt={current.alt}
            fill
            priority
            loading="eager"
            sizes="100vw"
            className="object-cover object-center"
          />

          {canPlayVideo && (
            <video
              ref={videoRef}
              key={resolvedVideoSrc}
              autoPlay
              muted={isMuted}
              loop
              playsInline
              preload="auto"
              poster={current.src}
              aria-label={current.alt}
              onLoadedData={() =>
                setVideoReady((prev) => ({ ...prev, [current.id]: true }))
              }
              onCanPlay={() =>
                setVideoReady((prev) => ({ ...prev, [current.id]: true }))
              }
              onError={() =>
                setVideoFailed((prev) => ({ ...prev, [current.id]: true }))
              }
              className={cn(
                "absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700",
                videoReady[current.id] ? "opacity-100" : "opacity-0"
              )}
            >
              <source
                src={resolvedVideoSrc}
                type="video/mp4"
                onError={() => {
                  if (!isMov) {
                    setVideoFailed((prev) => ({ ...prev, [current.id]: true }));
                  }
                }}
              />
              {isMov && (
                <source
                  src={resolvedVideoSrc}
                  type="video/quicktime"
                  onError={() =>
                    setVideoFailed((prev) => ({ ...prev, [current.id]: true }))
                  }
                />
              )}
            </video>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Light subtle vignette so real video brightness stays natural while keeping text crisp */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-forest-deep/30 via-transparent to-forest-deep/55 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-forest-deep/35 via-transparent to-transparent pointer-events-none"
        aria-hidden="true"
      />

      <div className="container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-9 max-w-4xl">
            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: prefersReduced ? 0 : 0.6, delay: 0.1, ease: EASE_CORPORATE }}
              className="inline-flex items-center gap-3 mb-6"
            >
              <span className="h-[1px] w-8 bg-gold" aria-hidden="true" />
              <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.22em] text-gold">
                Origin-Facing Agri-Commerce &amp; Supply Chain Orchestration
              </span>
            </motion.div>

            <MaskedTextReveal immediate delay={0.16}>
              <h1 className="font-heading display-hero font-bold text-white text-balance drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)]">
                Bridging the missing middle in responsible agri-food systems.
              </h1>
            </MaskedTextReveal>

            <motion.p
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: prefersReduced ? 0 : 0.7, delay: 0.3, ease: EASE_CORPORATE }}
              className="mt-6 text-base sm:text-xl text-white/95 leading-[1.68] max-w-3xl font-light drop-shadow-[0_1px_8px_rgba(0,0,0,0.45)]"
            >
              Aceworks builds origin-facing agri-commerce systems that help
              responsible producers participate in better markets through
              aggregation, quality assurance, value addition, logistics, market
              access, and embedded finance.
            </motion.p>

            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: prefersReduced ? 0 : 0.65, delay: 0.42, ease: EASE_CORPORATE }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <motion.div whileHover={prefersReduced ? undefined : { y: -2 }}>
                <Link
                  href="/solutions"
                  className="group inline-flex items-center gap-2.5 bg-gold px-7 py-4 text-sm font-semibold text-forest rounded-sm transition-colors duration-300 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-forest"
                >
                  <span>Explore Aceworks Solutions</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </motion.div>

              <motion.div whileHover={prefersReduced ? undefined : { y: -2 }}>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 border border-white/45 bg-forest-deep/45 backdrop-blur-sm px-7 py-4 text-sm font-semibold text-white rounded-sm transition-colors duration-300 hover:bg-white hover:text-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span>Partner With Us</span>
                </Link>
              </motion.div>
            </motion.div>
          </div>

          {/* Editorial Slide Controls & Progress */}
          <div className="lg:col-span-3 flex flex-col lg:items-end justify-end gap-3">
            <AnimatePresence mode="wait">
              <motion.p
                key={current.caption}
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={{ duration: prefersReduced ? 0 : 0.3 }}
                className="text-xs font-medium tracking-[0.14em] uppercase text-cream/80 lg:text-right"
              >
                0{activeSlide + 1} / 0{HERO_SLIDES.length} — {current.caption}
              </motion.p>
            </AnimatePresence>

            <div className="flex flex-wrap items-center gap-2.5">
              {canPlayVideo && (
                <>
                  <button
                    type="button"
                    onClick={togglePlayPause}
                    aria-label={isPaused ? "Play hero banner video" : "Pause hero banner video"}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-white/25 bg-forest-deep/50 text-white hover:bg-white hover:text-forest transition-colors"
                  >
                    {isPaused ? (
                      <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                    ) : (
                      <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={toggleMute}
                    aria-label={isMuted ? "Unmute hero video" : "Mute hero video"}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-white/25 bg-forest-deep/50 text-white hover:bg-white hover:text-forest transition-colors"
                  >
                    {isMuted ? (
                      <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </button>
                </>
              )}

              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous hero visual"
                className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-white/25 bg-forest-deep/40 text-white hover:bg-white hover:text-forest transition-colors"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>

              <div className="flex items-center gap-1.5" role="tablist" aria-label="Hero visuals">
                {HERO_SLIDES.map((slide, idx) => {
                  const isActive = idx === activeSlide;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Show slide ${idx + 1}: ${slide.caption}`}
                      onClick={() => setActiveSlide(idx)}
                      className={cn(
                        "h-1.5 rounded-full transition-all duration-300",
                        isActive ? "w-8 bg-gold" : "w-3 bg-white/35 hover:bg-white/60"
                      )}
                    />
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next hero visual"
                className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-white/25 bg-forest-deep/40 text-white hover:bg-white hover:text-forest transition-colors"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Scroll Cue */}
      {!prefersReduced && (
        <div
          className="hidden sm:flex flex-col items-center gap-2 absolute bottom-5 left-1/2 -translate-x-1/2 z-10 pointer-events-none"
          aria-hidden="true"
        >
          <span className="text-[10px] uppercase tracking-[0.25em] text-cream/65">
            Scroll
          </span>
          <motion.span
            animate={{ y: [0, 6, 0], opacity: [0.45, 1, 0.45] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            className="h-5 w-[1px] bg-gold"
          />
        </div>
      )}
    </section>
  );
}
