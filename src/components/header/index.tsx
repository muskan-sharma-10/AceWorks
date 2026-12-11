"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import { NAV_ITEMS } from "@/data/site-content";
import { BrandLogo } from "@/components/common/brand-logo";
import { cn } from "@/lib/utils";

export default function Header() {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHome = pathname === "/";
  const isTransparent = isHome && !scrolled && !mobileOpen;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen]);

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300",
        isTransparent
          ? "bg-transparent border-b border-white/15"
          : "bg-cream/95 backdrop-blur-md border-b border-forest/12 shadow-[0_4px_24px_-12px_rgba(24,61,43,0.12)]"
      )}
    >
      <div className="container">
        <div className="flex h-20 items-center justify-between gap-4">
          <BrandLogo variant={isTransparent ? "light" : "dark"} />

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "relative py-2 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-sm",
                    isTransparent
                      ? isActive
                        ? "text-white"
                        : "text-white/80 hover:text-white"
                      : isActive
                        ? "text-forest"
                        : "text-charcoal/75 hover:text-forest"
                  )}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="desktop-nav-indicator"
                      transition={
                        prefersReduced
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 380, damping: 32 }
                      }
                      className={cn(
                        "absolute inset-x-0 -bottom-0.5 h-[2px]",
                        isTransparent ? "bg-gold" : "bg-forest"
                      )}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center">
            <Link
              href="/contact"
              className={cn(
                "group inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-sm transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold",
                isTransparent
                  ? "bg-gold text-forest hover:bg-white"
                  : "bg-forest text-white hover:bg-forest-deep"
              )}
            >
              <span>Partner With Us</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
          </div>

          {/* Mobile Hamburger Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className={cn(
              "lg:hidden inline-flex items-center justify-center h-11 w-11 rounded-sm border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold",
              isTransparent
                ? "border-white/25 text-white hover:bg-white/10"
                : "border-forest/15 text-forest hover:bg-forest/5"
            )}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Full-Screen Dropdown Navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: prefersReduced ? 0 : 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden fixed inset-x-0 top-20 bottom-0 bg-cream border-t border-forest/10 overflow-y-auto z-40"
          >
            <div className="container py-8 flex flex-col justify-between min-h-full">
              <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-forest/10">
                {NAV_ITEMS.map((item) => {
                  const isActive =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(item.href);

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      aria-current={isActive ? "page" : undefined}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "flex items-center justify-between py-4 min-h-[52px] text-lg font-heading font-medium transition-colors",
                        isActive
                          ? "text-forest"
                          : "text-charcoal/80 hover:text-forest"
                      )}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="text-xs uppercase tracking-[0.18em] text-gold font-semibold">
                          Active
                        </span>
                      )}
                    </Link>
                  );
                })}
              </nav>

              <div className="pt-8 pb-6 border-t border-forest/10 mt-8">
                <p className="text-xs uppercase tracking-[0.2em] text-olive mb-3">
                  From Origin to Opportunity
                </p>
                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-2 w-full bg-forest text-white py-4 px-6 text-base font-semibold rounded-sm hover:bg-forest-deep transition-colors"
                >
                  <span>Partner With Us</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
