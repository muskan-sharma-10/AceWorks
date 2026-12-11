import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  variant?: "dark" | "light";
  showTagline?: boolean;
  className?: string;
}

export function BrandLogo({
  variant = "dark",
  showTagline = true,
  className,
}: BrandLogoProps) {
  const isLight = variant === "light";

  return (
    <Link
      href="/"
      className={cn(
        "inline-flex items-center gap-2.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-sm transition-all duration-300",
        className
      )}
      aria-label="AceWorks — Unlocking win-win outcomes"
    >
      {/* Exact 'a.' geometric brand mark — seamless on both light and dark backgrounds */}
      <svg
        width="36"
        height="34"
        viewBox="0 0 98 96"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 transition-transform duration-300 group-hover:scale-[1.03]"
      >
        <path
          fill={isLight ? "#E0AC4B" : "#D59E3C"}
          fillRule="evenodd"
          clipRule="evenodd"
          d="M12.2 31.2C14.1 16.5 26.4 5.5 41.8 5.5C58.3 5.5 71.6 18.8 71.6 35.3V67.3C71.6 83.8 58.3 97.1 41.8 97.1C25.3 97.1 12 83.8 12 67.3C12 50.8 25.3 37.5 41.8 37.5C47.4 37.5 52.6 39 56.9 41.7V35.3C56.9 27 50.2 20.2 41.8 20.2C34.7 20.2 28.7 25 27.1 31.2H12.2ZM41.8 53C33.9 53 27.5 59.4 27.5 67.3C27.5 75.2 33.9 81.6 41.8 81.6C49.7 81.6 56.1 75.2 56.1 67.3C56.1 59.4 49.7 53 41.8 53Z"
        />
        <circle
          cx="85.5"
          cy="87.7"
          r="8.8"
          fill={isLight ? "#E26254" : "#A93D33"}
        />
      </svg>

      {/* Wordmark & Tagline */}
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-heading text-[21px] sm:text-[23px] font-bold tracking-[-0.02em] leading-none transition-colors duration-300",
            isLight ? "text-white" : "text-[#A93D33]"
          )}
        >
          AceWorks
        </span>
        {showTagline && (
          <span
            className={cn(
              "mt-[3px] font-sans text-[9.5px] sm:text-[10px] font-medium tracking-[0.015em] leading-none whitespace-nowrap transition-colors duration-300",
              isLight ? "text-cream/80" : "text-charcoal"
            )}
          >
            Unlocking win-win outcomes
          </span>
        )}
      </span>
    </Link>
  );
}
