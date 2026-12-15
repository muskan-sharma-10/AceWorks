import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { BrandLogo } from "@/components/common/brand-logo";
import {
  BRAND,
  CONTACT_PLACEHOLDERS,
  FOOTER_BUSINESS_LINKS,
  NAV_ITEMS,
} from "@/data/site-content";

const SOCIAL_LINKS = [
  { label: "LinkedIn", href: process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN },
  { label: "X", href: process.env.NEXT_PUBLIC_SOCIAL_X },
  { label: "Instagram", href: process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM },
].filter((item): item is { label: string; href: string } => Boolean(item.href));

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-forest text-cream border-t border-forest-muted">
      <div className="container py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <BrandLogo variant="light" />
            <p className="mt-5 font-heading text-base font-medium text-gold leading-snug max-w-sm">
              {BRAND.primaryStatement}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-cream/75 max-w-sm">
              {BRAND.coreDefinition}
            </p>
            <div className="mt-6">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 border border-gold/50 bg-gold/10 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-gold rounded-sm hover:bg-gold hover:text-forest transition-colors"
              >
                <span>Start a Partnership Enquiry</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
            </div>
            {SOCIAL_LINKS.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-4">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs uppercase tracking-[0.16em] text-cream/80 hover:text-gold transition-colors"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold mb-5">
              Quick Links
            </h3>
            <ul className="grid grid-cols-2 sm:grid-cols-1 gap-y-3 gap-x-4">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-cream/80 hover:text-white transition-colors inline-block"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Partnerships & Enquiries */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold mb-5">
              Partnerships
            </h3>
            <ul className="space-y-3">
              {FOOTER_BUSINESS_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-sm text-cream/80 hover:text-white transition-colors inline-block"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Placeholders */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold mb-5">
              Connect
            </h3>
            <div className="space-y-3 text-sm text-cream/75">
              <p>
                <span className="block text-[11px] uppercase tracking-[0.15em] text-cream/50 mb-0.5">
                  Email
                </span>
                {CONTACT_PLACEHOLDERS.email ? (
                  <a
                    href={`mailto:${CONTACT_PLACEHOLDERS.email}`}
                    className="hover:text-white transition-colors break-all"
                  >
                    {CONTACT_PLACEHOLDERS.email}
                  </a>
                ) : (
                  <span className="text-cream/65">To be confirmed</span>
                )}
              </p>
              <p>
                <span className="block text-[11px] uppercase tracking-[0.15em] text-cream/50 mb-0.5">
                  Phone
                </span>
                {CONTACT_PLACEHOLDERS.phone ? (
                  <a
                    href={`tel:${CONTACT_PLACEHOLDERS.phone.replace(/\s+/g, "")}`}
                    className="hover:text-white transition-colors"
                  >
                    {CONTACT_PLACEHOLDERS.phone}
                  </a>
                ) : (
                  <span className="text-cream/65">To be confirmed</span>
                )}
              </p>
              <p>
                <span className="block text-[11px] uppercase tracking-[0.15em] text-cream/50 mb-0.5">
                  Address
                </span>
                <span className={CONTACT_PLACEHOLDERS.address ? "" : "text-cream/65"}>
                  {CONTACT_PLACEHOLDERS.address || "To be confirmed"}
                </span>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-cream/12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-cream/60">
          <p>&copy; {currentYear} {BRAND.name}. All rights reserved.</p>
          <p className="tracking-wide">
            Origin-Facing Agri-Commerce &amp; Supply Chain Orchestration
          </p>
        </div>
      </div>
    </footer>
  );
}
