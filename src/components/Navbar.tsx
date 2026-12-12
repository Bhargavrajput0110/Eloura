"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ShoppingBag } from "lucide-react";
import { useOrderBag } from "./OrderProvider";
import { Magnet } from "./reactbits/Magnet";

interface NavbarProps {
  brandName: string;
  announcementText?: string;
  theme?: "overlay" | "light" | "dark";
}

export function Navbar({
  brandName,
  announcementText,
  theme = "overlay",
}: NavbarProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const dockRef = useRef<HTMLDivElement>(null);
  const [spotPos, setSpotPos] = useState({ x: 0, y: 0, opacity: 0 });
  const { totalCount, setDrawerOpen } = useOrderBag();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isLightStatic = !scrolled && theme === "light";

  const links = [
    { label: "Menu", href: "/menu" },
    { label: "Order", href: "/order" },
    { label: "Events", href: "/events" },
    { label: "Waitlist", href: "/waitlist" },
    { label: "Spaces", href: "/#spaces" },
    { label: "Reserve", href: "/#reserve" },
  ];

  function handleDockMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!dockRef.current) return;
    const rect = dockRef.current.getBoundingClientRect();
    setSpotPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      opacity: 1,
    });
  }

  return (
    <header className="fixed inset-x-0 top-0 z-40 pointer-events-none">
      {announcementText ? (
        <div className="pointer-events-auto bg-terracotta text-cream text-[10px] tracking-[0.28em] uppercase py-1.5 px-4 text-center">
          {announcementText}
        </div>
      ) : null}

      <div
        className={`transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled ? "pt-3 px-4 sm:px-6" : "pt-0 px-0"
        }`}
      >
        <nav
          className={`pointer-events-auto mx-auto transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            scrolled
              ? "max-w-[1180px] h-15 px-6 sm:px-8 rounded-full bg-black/62 backdrop-blur-2xl border border-white/15 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.65)]"
              : isLightStatic
                ? "max-w-[1440px] h-20 px-6 sm:px-10 bg-limestone/85 backdrop-blur-md border-b border-espresso/10"
                : "max-w-[1440px] h-20 px-6 sm:px-10 bg-transparent"
          } flex items-center justify-between`}
        >
          {/* Left: Magnetic Brand Wordmark */}
          <Magnet strength={0.14}>
            <Link
              href="/"
              className={`font-display text-2xl sm:text-[26px] tracking-[0.34em] font-normal transition-colors ${
                isLightStatic ? "text-espresso" : "text-cream"
              }`}
            >
              {brandName}
            </Link>
          </Magnet>

          {/* Center: Interactive Floating Glass Capsule Dock with Sliding Pill & 3D Text Roll */}
          <div
            ref={dockRef}
            onMouseMove={handleDockMove}
            onMouseLeave={() => {
              setHoveredIdx(null);
              setSpotPos((s) => ({ ...s, opacity: 0 }));
            }}
            className={`hidden lg:flex relative items-center gap-1 p-1.5 rounded-full overflow-hidden transition-all duration-500 ${
              scrolled
                ? "bg-white/[0.04] border border-white/10"
                : isLightStatic
                  ? "bg-cream/90 border border-espresso/12 shadow-xs"
                  : "bg-black/32 backdrop-blur-xl border border-white/15 shadow-[0_12px_36px_-12px_rgba(0,0,0,0.5)]"
            }`}
          >
            {/* Cursor-tracking subtle specular glass spotlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 transition-opacity duration-300"
              style={{
                opacity: spotPos.opacity,
                background: `radial-gradient(140px circle at ${spotPos.x}px ${spotPos.y}px, rgba(255,255,255,0.16), transparent 75%)`,
              }}
            />

            {links.map((item, idx) => {
              const isActive =
                item.href !== "/" &&
                !item.href.startsWith("/#") &&
                pathname?.startsWith(item.href);
              const isHovered = hoveredIdx === idx;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  className={`relative z-10 px-4 py-1.5 rounded-full text-[13px] font-medium tracking-normal transition-colors flex items-center gap-1.5 group ${
                    isLightStatic
                      ? isHovered || isActive
                        ? "text-espresso"
                        : "text-espresso/75"
                      : isHovered || isActive
                        ? "text-white"
                        : "text-cream/85"
                  }`}
                >
                  {/* Spring-gliding Glass Hover Pill */}
                  {isHovered && (
                    <motion.span
                      layoutId="eloura-nav-hover-pill"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                      className={`absolute inset-0 rounded-full -z-10 ${
                        isLightStatic
                          ? "bg-espresso/[0.08] border border-espresso/10"
                          : "bg-white/[0.14] border border-white/18 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.25)]"
                      }`}
                    />
                  )}

                  {/* Active Page Indicator Dot */}
                  {isActive && (
                    <motion.span
                      layoutId="eloura-nav-active-dot"
                      className={`w-1 h-1 rounded-full ${
                        isLightStatic ? "bg-terracotta" : "bg-cream"
                      }`}
                    />
                  )}

                  {/* 3D Vertical Editorial Text Roll */}
                  <span className="relative inline-block overflow-hidden h-[13px] leading-[13px]">
                    <span className="block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full">
                      {item.label}
                    </span>
                    <span
                      aria-hidden="true"
                      className="block absolute inset-x-0 top-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full font-medium"
                    >
                      {item.label}
                    </span>
                  </span>
                </Link>
              );
            })}
          </div>

          {/* Right: Admin + Magnetic Bag Pill + Mobile Menu Trigger */}
          <div className="flex items-center gap-4 sm:gap-5">
            <Link
              href="/admin"
              className={`hidden md:inline text-[10px] uppercase tracking-[0.24em] transition-colors ${
                isLightStatic
                  ? "text-espresso/70 hover:text-terracotta"
                  : "text-cream/75 hover:text-white"
              }`}
            >
              Admin
            </Link>

            <Magnet strength={0.18}>
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                aria-label="Open Order Bag"
                className={`inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.24em] px-4 py-2 rounded-full border transition ${
                  isLightStatic
                    ? "border-espresso/20 bg-cream/70 text-espresso hover:border-espresso"
                    : "border-white/20 bg-black/32 hover:bg-white/14 backdrop-blur-xl text-cream hover:border-white/40"
                }`}
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Bag</span>
                <motion.span
                  key={totalCount}
                  initial={{ scale: 0.75, opacity: 0.5 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 450, damping: 20 }}
                  className={isLightStatic ? "text-terracotta font-medium" : "text-champagne"}
                >
                  ({totalCount})
                </motion.span>
              </button>
            </Magnet>

            <button
              type="button"
              aria-label="Toggle Menu"
              onClick={() => setMobileOpen((v) => !v)}
              className={`lg:hidden p-1.5 transition ${
                isLightStatic ? "text-espresso" : "text-cream"
              }`}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>

        {/* Animated Mobile Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-auto lg:hidden mt-2 mx-3 rounded-3xl bg-black/85 backdrop-blur-2xl text-cream border border-white/15 px-7 py-8 space-y-4 shadow-2xl"
            >
              {links.map((item, idx) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.04 }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="block font-display text-3xl font-light tracking-wide text-cream hover:text-champagne transition"
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
              <div className="pt-4 border-t border-white/15 flex items-center justify-between text-[10px] uppercase tracking-[0.24em]">
                <Link
                  href="/admin"
                  onClick={() => setMobileOpen(false)}
                  className="text-cream/65 hover:text-white"
                >
                  Admin Desk
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    setDrawerOpen(true);
                  }}
                  className="text-champagne"
                >
                  Order Bag ({totalCount})
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
