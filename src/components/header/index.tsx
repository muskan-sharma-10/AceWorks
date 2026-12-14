"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import {
  NAV_ITEMS,
  PRODUCT_CATEGORIES,
  SOLUTIONS_LIST,
} from "@/data/site-content";
import { BrandLogo } from "@/components/common/brand-logo";
import { EASE_CORPORATE } from "@/components/motion/variants";
import { cn } from "@/lib/utils";

type DropdownKey = "/solutions" | "/products" | null;

export default function Header() {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null);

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
    setOpenDropdown(null);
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
      onMouseLeave={() => setOpenDropdown(null)}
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

          {/* Desktop Navigation with Animated Dropdowns & Hover Underlines */}
          <nav
            aria-label="Primary navigation"
            className="hidden xl:flex items-center gap-5"
          >
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              const hasDropdown =
                item.href === "/solutions" || item.href === "/products";
              const isDropdownOpen = openDropdown === item.href;

              return (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() =>
                    setOpenDropdown(
                      hasDropdown ? (item.href as DropdownKey) : null
                    )
                  }
                  onMouseLeave={() => {
                    if (hasDropdown) setOpenDropdown(null);
                  }}
                >
                  <Link
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    aria-expanded={hasDropdown ? isDropdownOpen : undefined}
                    onFocus={() =>
                      setOpenDropdown(
                        hasDropdown ? (item.href as DropdownKey) : null
                      )
                    }
                    className={cn(
                      "group relative inline-flex items-center gap-1 py-2 text-[13px] font-medium whitespace-nowrap transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-sm",
                      isTransparent
                        ? isActive
                          ? "text-white"
                          : "text-white/85 hover:text-white"
                        : isActive
                          ? "text-forest"
                          : "text-charcoal/75 hover:text-forest"
                    )}
                  >
                    <span>{item.label}</span>
                    {hasDropdown && (
                      <ChevronDown
                        className={cn(
                          "h-3.5 w-3.5 transition-transform duration-200",
                          isDropdownOpen && "rotate-180"
                        )}
                        aria-hidden="true"
                      />
                    )}

                    {/* Hover underline effect (when not active) */}
                    {!isActive && (
                      <span
                        className={cn(
                          "pointer-events-none absolute inset-x-0 -bottom-0.5 h-[1.5px] origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100",
                          isTransparent ? "bg-gold/80" : "bg-olive"
                        )}
                        aria-hidden="true"
                      />
                    )}

                    {/* Active indicator */}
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

                  {/* Animated Dropdown Menu */}
                  <AnimatePresence>
                    {hasDropdown && isDropdownOpen && (
                      <motion.div
                        initial={
                          prefersReduced
                            ? { opacity: 1 }
                            : { opacity: 0, y: 8, scale: 0.98 }
                        }
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={
                          prefersReduced
                            ? { opacity: 0 }
                            : { opacity: 0, y: 6, scale: 0.98 }
                        }
                        transition={{
                          duration: prefersReduced ? 0 : 0.2,
                          ease: EASE_CORPORATE,
                        }}
                        className={cn(
                          "absolute left-0 top-full pt-2 z-50",
                          item.href === "/solutions" ? "w-80" : "w-72"
                        )}
                      >
                        <div className="bg-white border border-forest/15 rounded-sm shadow-editorial p-3">
                          <div className="px-2.5 pb-2 mb-1.5 border-b border-forest/10 flex items-center justify-between">
                            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-olive">
                              {item.href === "/solutions"
                                ? "Managed B2B Solutions"
                                : "Sourcing Categories"}
                            </span>
                            <Link
                              href={item.href}
                              onClick={() => setOpenDropdown(null)}
                              className="text-[11px] font-semibold text-forest hover:text-olive transition-colors"
                            >
                              View All
                            </Link>
                          </div>

                          {item.href === "/solutions" ? (
                            <ul className="space-y-0.5">
                              {SOLUTIONS_LIST.map((sol) => (
                                <li key={sol.id}>
                                  <Link
                                    href={`/solutions#${sol.id}`}
                                    onClick={() => setOpenDropdown(null)}
                                    className="flex items-start gap-2.5 px-2.5 py-2 rounded-sm hover:bg-cream transition-colors group/sub"
                                  >
                                    <span className="text-[11px] font-semibold text-gold mt-0.5">
                                      {sol.code}.
                                    </span>
                                    <span className="text-xs font-medium text-charcoal group-hover/sub:text-forest transition-colors leading-snug">
                                      {sol.title}
                                    </span>
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          ) : (
                            <ul className="grid grid-cols-1 gap-0.5">
                              {PRODUCT_CATEGORIES.map((cat) => (
                                <li key={cat.id}>
                                  <Link
                                    href="/products"
                                    onClick={() => setOpenDropdown(null)}
                                    className="flex items-center justify-between px-2.5 py-1.5 rounded-sm hover:bg-cream transition-colors group/sub"
                                  >
                                    <span className="text-xs font-medium text-charcoal group-hover/sub:text-forest transition-colors">
                                      {cat.name}
                                    </span>
                                    <span className="text-[10px] font-semibold text-olive">
                                      {cat.items.length} items
                                    </span>
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden xl:flex items-center shrink-0">
            <Link
              href="/solutions"
              className={cn(
                "group inline-flex items-center gap-2 px-4 py-2.5 text-[13px] font-semibold rounded-sm whitespace-nowrap transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold",
                isTransparent
                  ? "bg-gold text-forest hover:bg-white"
                  : "bg-forest text-white hover:bg-forest-deep"
              )}
            >
              <span>Explore Aceworks Solutions</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
          </div>

          {/* Mobile & Tablet Hamburger Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className={cn(
              "xl:hidden inline-flex items-center justify-center h-11 w-11 rounded-sm border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold",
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

      {/* Mobile / Tablet Navigation Drawer with Subtle Stagger */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{
              duration: prefersReduced ? 0 : 0.28,
              ease: EASE_CORPORATE,
            }}
            className="xl:hidden fixed inset-x-0 top-20 bottom-0 bg-cream border-t border-forest/10 overflow-y-auto z-40"
          >
            <div className="container py-6 flex flex-col justify-between min-h-full">
              <motion.nav
                aria-label="Mobile navigation"
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: {},
                  visible: {
                    transition: {
                      staggerChildren: prefersReduced ? 0 : 0.035,
                    },
                  },
                }}
                className="flex flex-col divide-y divide-forest/10"
              >
                {NAV_ITEMS.map((item) => {
                  const isActive =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(item.href);

                  return (
                    <motion.div
                      key={item.href}
                      variants={{
                        hidden: prefersReduced
                          ? { opacity: 1 }
                          : { opacity: 0, x: -8 },
                        visible: {
                          opacity: 1,
                          x: 0,
                          transition: { duration: 0.25, ease: EASE_CORPORATE },
                        },
                      }}
                    >
                      <Link
                        href={item.href}
                        aria-current={isActive ? "page" : undefined}
                        onClick={() => setMobileOpen(false)}
                        className={cn(
                          "flex items-center justify-between py-3.5 min-h-[48px] text-lg font-heading font-medium transition-colors",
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
                    </motion.div>
                  );
                })}
              </motion.nav>

              <div className="pt-6 pb-6 border-t border-forest/10 mt-6 space-y-3">
                <p className="text-xs uppercase tracking-[0.18em] text-olive">
                  Origin-Facing Agri-Commerce Systems
                </p>
                <Link
                  href="/solutions"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-2 w-full bg-forest text-white py-3.5 px-6 text-sm font-semibold rounded-sm hover:bg-forest-deep transition-colors"
                >
                  <span>Explore Aceworks Solutions</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-2 w-full border border-forest/25 text-forest py-3.5 px-6 text-sm font-semibold rounded-sm hover:bg-forest/5 transition-colors"
                >
                  <span>Partner With Us</span>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
