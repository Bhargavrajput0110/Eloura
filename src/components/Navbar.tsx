"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ShoppingBag } from "lucide-react";
import { useOrderBag } from "./OrderProvider";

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
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { totalCount, setDrawerOpen } = useOrderBag();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const useDarkBg = scrolled || theme === "dark";
  const isLightStatic = !scrolled && theme === "light";

  const navBg = scrolled
    ? "bg-burgundy-deep/92 backdrop-blur-xl border-b border-champagne/15"
    : theme === "light"
      ? "bg-limestone/90 backdrop-blur-md border-b border-espresso/10"
      : theme === "dark"
        ? "bg-burgundy/85 backdrop-blur-md border-b border-champagne/12"
        : "bg-transparent";

  const textClass = isLightStatic
    ? "text-espresso"
    : "text-cream";

  const mutedTextClass = isLightStatic
    ? "text-espresso/75 hover:text-terracotta"
    : "text-cream/80 hover:text-champagne";

  const links = [
    { label: "Menu", href: "/menu" },
    { label: "Order", href: "/order" },
    { label: "Events", href: "/events" },
    { label: "Spaces", href: "/#spaces" },
    { label: "Reserve", href: "/#reserve" },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      {announcementText ? (
        <div className="bg-terracotta text-cream text-[10px] tracking-[0.28em] uppercase py-1.5 px-4 text-center">
          {announcementText}
        </div>
      ) : null}

      <nav className={`transition-all duration-500 ${navBg}`}>
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 h-18 sm:h-20 flex items-center justify-between">
          {/* Left: Brand Wordmark */}
          <Link
            href="/"
            className={`font-display text-2xl sm:text-[26px] tracking-[0.34em] font-normal transition-colors ${textClass}`}
          >
            {brandName}
          </Link>

          {/* Center: Clean Minimal Editorial Links */}
          <div className="hidden lg:flex items-center gap-9">
            {links.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-[10px] uppercase tracking-[0.26em] transition-colors ${mutedTextClass}`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Right: Quiet Utilities */}
          <div className="flex items-center gap-5 sm:gap-6">
            <Link
              href="/admin"
              className={`hidden md:inline text-[10px] uppercase tracking-[0.24em] transition-colors ${mutedTextClass}`}
            >
              Admin
            </Link>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open Order Bag"
              className={`inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.24em] px-4 py-2 rounded-full border transition ${
                isLightStatic
                  ? "border-espresso/20 text-espresso hover:border-terracotta hover:text-terracotta"
                  : "border-cream/25 bg-burgundy-deep/35 backdrop-blur-sm text-cream hover:border-champagne hover:text-champagne"
              }`}
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Bag</span>
              <span className={useDarkBg || theme === "overlay" ? "text-champagne" : "text-terracotta"}>
                ({totalCount})
              </span>
            </button>

            <button
              type="button"
              aria-label="Toggle Menu"
              onClick={() => setMobileOpen((v) => !v)}
              className={`lg:hidden p-1.5 transition ${textClass}`}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Full-Width Minimal Mobile Menu */}
        {mobileOpen && (
          <div className="lg:hidden bg-burgundy-deep text-cream border-t border-champagne/15 px-7 py-9 space-y-5 shadow-2xl">
            {links.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block font-display text-3xl font-light tracking-wide text-cream hover:text-champagne transition"
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-5 border-t border-cream/15 flex items-center justify-between text-[10px] uppercase tracking-[0.24em]">
              <Link
                href="/admin"
                onClick={() => setMobileOpen(false)}
                className="text-cream/65 hover:text-champagne"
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
          </div>
        )}
      </nav>
    </header>
  );
}
