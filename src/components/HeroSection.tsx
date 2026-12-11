"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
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

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const photoY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  return (
    <section
      ref={sectionRef}
      className="relative h-screen min-h-[600px] max-h-[1000px] w-full bg-[#140B09] text-cream overflow-hidden flex flex-col justify-end"
    >
      {/* Dedicated Iconic Hero Photograph — Candlelit Booths & Crimson Fringe */}
      <motion.div style={{ y: photoY }} className="absolute inset-0 -top-10 -bottom-10">
        <img
          src={content.heroImage || "/images/eloura/candlelit-lounge.jpg"}
          alt="Elóura Candlelit Lounge"
          className="w-full h-full object-cover object-[50%_58%] animate-hero-zoom"
        />
      </motion.div>

      {/* Ambient Atmospheric Lighting & Editorial Vignette */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/42 via-black/10 to-black/74" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/52 via-transparent to-black/22" />

      {/* Bottom Row: Minimal Left Headline + Right Smoked-Glass Event Pass */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-20 w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 pb-9 sm:pb-12 flex flex-col lg:flex-row lg:items-end justify-between gap-8"
      >
        <div className="max-w-xl space-y-5">
          <div className="flex items-center gap-3">
            <span className="w-6 h-px bg-champagne/75" />
            <p className="text-[10px] uppercase tracking-[0.34em] text-champagne/95">
              {content.heroEyebrow}
            </p>
          </div>

          <BlurText
            as="h1"
            text={content.heroHeadline}
            delay={0.07}
            className="font-display text-4xl sm:text-6xl xl:text-[4.4rem] font-light text-cream leading-[0.95] tracking-tight"
          />

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.3 }}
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
                className="inline-block border border-cream/40 hover:bg-cream/15 bg-black/24 backdrop-blur-xs text-cream text-[10px] uppercase tracking-[0.26em] px-6 py-3.5 rounded-full transition"
              >
                {content.heroSecondaryCta}
              </Link>
            </Magnet>
            <Link
              href="/menu"
              className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.26em] text-cream/85 hover:text-champagne pl-2 py-2 transition"
            >
              The Menu <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </motion.div>
        </div>

        <div className="lg:ml-auto shrink-0">
          <HeroUpcomingEventCard
            events={events}
            whatsappNumber={content.whatsappNumber}
          />
        </div>
      </motion.div>
    </section>
  );
}
