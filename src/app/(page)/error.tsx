"use client";

import Link from "next/link";
import { RefreshCw } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="bg-cream min-h-[70vh] flex items-center pt-28 pb-20">
      <div className="container">
        <div className="max-w-xl">
          <div className="inline-flex items-center gap-2.5 mb-5">
            <span className="h-[1px] w-6 bg-gold" aria-hidden="true" />
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-olive">
              Unexpected Error
            </span>
          </div>
          <h1 className="font-heading text-3xl sm:text-4xl font-semibold text-forest">
            {error.message || "Something went wrong while loading this page."}
          </h1>
          <div className="mt-8 flex flex-wrap gap-4">
            <button
              type="button"
              onClick={() => reset()}
              className="inline-flex items-center gap-2 bg-forest text-white px-6 py-3 text-sm font-semibold rounded-sm hover:bg-forest-deep transition-colors"
            >
              <RefreshCw className="h-4 w-4" />
              <span>Try Again</span>
            </button>
            <Link
              href="/"
              className="inline-flex items-center border border-forest/20 px-6 py-3 text-sm font-semibold text-forest rounded-sm hover:bg-forest/5 transition-colors"
            >
              Return Home
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
