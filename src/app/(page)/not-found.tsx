import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="bg-cream min-h-[75vh] flex items-center pt-28 pb-20">
      <div className="container">
        <div className="max-w-xl">
          <div className="inline-flex items-center gap-2.5 mb-5">
            <span className="h-[1px] w-6 bg-gold" aria-hidden="true" />
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-olive">
              404 — Page Not Found
            </span>
          </div>
          <h1 className="font-heading text-4xl sm:text-5xl font-semibold text-forest leading-tight">
            This route could not be located.
          </h1>
          <p className="mt-5 text-base sm:text-lg text-charcoal/80 leading-relaxed">
            The page you requested may have moved or does not exist. Return to the
            Aceworks homepage to explore our agri-commerce ecosystem.
          </p>
          <Link
            href="/"
            className="mt-8 inline-flex items-center gap-2 bg-forest text-white px-6 py-3.5 text-sm font-semibold rounded-sm hover:bg-forest-deep transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
