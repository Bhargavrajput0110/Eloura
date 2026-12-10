"use client";

import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { BlurText } from "./reactbits/BlurText";
import { Magnet } from "./reactbits/Magnet";
import { HeroUpcomingEventCard } from "./HeroUpcomingEventCard";
import type { SiteContent } from "@/lib/cms";
import type { EventDTO } from "./TicketBookingModal";

interface HeroSectionProps {
  content: SiteContent;
  events: EventDTO[];
}

export function HeroSection({ content, events }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [slideIdx, setSlideIdx] = useState(0);

  const slides = [
    {
      src: content.heroImage || "/images/eloura/candlelit-lounge.jpg",
      label: "Candlelit Lounge",
      pos: "object-[50%_58%]",
    },
    {
      src: "/images/eloura/terracotta-palms.jpg",
      label: "Terracotta & Palms",
      pos: "object-[50%_48%]",
    },
    {
      src: "/images/eloura/bird-chandelier-bar.jpg",
      label: "The Bird-Light Canopy",
      pos: "object-[50%_45%]",
    },
  ];

  useEffect(() => {
    const id = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => clearInterval(id);
  }, [slides.length]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const photoY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const activeSlide = slides[slideIdx];

  return (
    <section
      ref={sectionRef}
      className="relative h-screen min-h-[580px] max-h-[980px] w-full bg-espresso text-cream overflow-hidden flex flex-col justify-end"
    >
      {/* Full-Bleed Background Photography (Seamless Overlap Crossfade — Zero Black Dip) */}
      <motion.div style={{ y: photoY }} className="absolute inset-0 -top-8 -bottom-8">
        <AnimatePresence initial={false}>
          <motion.img
            key={activeSlide.src}
            src={activeSlide.src}
            alt={activeSlide.label}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            className={`absolute inset-0 w-full h-full object-cover ${activeSlide.pos}`}
          />
        </AnimatePresence>
      </motion.div>

      {/* Soft top navbar scrim + gentle bottom readability gradient (keeps room bright) */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/38 via-transparent to-black/68" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/45 via-transparent to-transparent" />

      {/* Minimal Bottom Row: Left-Bottom Essential Copy + Right-Bottom Upcoming Events */}
      <div className="relative z-20 w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 pb-8 sm:pb-10 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
        {/* Bottom-Left Minimal Text & Actions */}
        <div className="max-w-xl space-y-5">
          <p className="text-[10px] uppercase tracking-[0.32em] text-champagne/90">
            {content.heroEyebrow}
          </p>

          <BlurText
            as="h1"
            text={content.heroHeadline}
            delay={0.07}
            className="font-display text-4xl sm:text-6xl xl:text-[4.25rem] font-light text-cream leading-[0.96] tracking-tight"
          />

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.32 }}
            className="flex flex-wrap items-center gap-3 pt-1"
          >
            <Magnet strength={0.2}>
              <Link
                href="/#reserve"
                className="inline-block bg-cream hover:bg-champagne text-burgundy-deep text-[10px] uppercase tracking-[0.26em] font-medium px-6 py-3.5 rounded-full transition"
              >
                {content.heroPrimaryCta}
              </Link>
            </Magnet>
            <Magnet strength={0.2}>
              <Link
                href="/order"
                className="inline-block border border-cream/45 hover:bg-terracotta hover:border-terracotta bg-black/20 backdrop-blur-xs text-cream text-[10px] uppercase tracking-[0.26em] px-6 py-3.5 rounded-full transition"
              >
                {content.heroSecondaryCta}
              </Link>
            </Magnet>
            <Link
              href="/menu"
              className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.26em] text-cream/85 hover:text-champagne pl-2 py-2 transition"
            >
              Menu <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </motion.div>
        </div>

        {/* Bottom-Right Upcoming Event Card */}
        <div className="lg:ml-auto shrink-0">
          <HeroUpcomingEventCard
            events={events}
            whatsappNumber={content.whatsappNumber}
          />
        </div>
      </div>
    </section>
  );
}
