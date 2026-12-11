import type { Metadata } from "next";
import { Suspense } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { CONTACT_PLACEHOLDERS } from "@/data/site-content";
import { PageHero } from "@/components/common/page-hero";
import { Reveal } from "@/components/motion/reveal";
import { ContactForm } from "@/components/contact/contact-form";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Let's Start a Conversation. Connect with Aceworks for producer partnerships, buyer partnerships, business collaborations, or general enquiries.",
};

export default function ContactPage() {
  const isServiceConfigured = Boolean(
    process.env.CONTACT_FORM_ENDPOINT ||
      process.env.NEXT_PUBLIC_CONTACT_ENDPOINT
  );

  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        heading="Let's Start a Conversation."
        description="Whether you represent an origin producer network, a commercial procurement team, or an ecosystem service partner, we welcome structured partnership discussions."
      />

      <section className="bg-cream/60 py-20 lg:py-28">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Contact Information & Partnership Pathways */}
            <Reveal className="lg:col-span-5 space-y-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-olive mb-3">
                  Direct Channels
                </p>
                <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-forest leading-snug">
                  Connect With Our Partnerships Team
                </h2>
                <p className="mt-3 text-sm sm:text-base text-charcoal/80 leading-relaxed">
                  Share your requirements through the enquiry form or use the
                  configured contact placeholders below once live company
                  details are supplied.
                </p>
              </div>

              <div className="space-y-4">
                <div className="bg-white border border-forest/10 rounded-sm p-5 flex items-start gap-4">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-forest/8 text-forest">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-olive">
                      Email Placeholder
                    </p>
                    <p className="mt-1 text-sm font-medium text-forest break-all">
                      {CONTACT_PLACEHOLDERS.email}
                    </p>
                  </div>
                </div>

                <div className="bg-white border border-forest/10 rounded-sm p-5 flex items-start gap-4">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-forest/8 text-forest">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-olive">
                      Phone Placeholder
                    </p>
                    <p className="mt-1 text-sm font-medium text-forest">
                      {CONTACT_PLACEHOLDERS.phone}
                    </p>
                  </div>
                </div>

                <div className="bg-white border border-forest/10 rounded-sm p-5 flex items-start gap-4">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-forest/8 text-forest">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-olive">
                      Business Location Placeholder
                    </p>
                    <p className="mt-1 text-sm font-medium text-forest">
                      {CONTACT_PLACEHOLDERS.location}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-forest text-cream rounded-sm p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold mb-2">
                  Enquiry Pathways
                </p>
                <ul className="space-y-2 text-sm text-cream/85 leading-relaxed">
                  <li>
                    <strong className="text-white">Producer Partnership:</strong>{" "}
                    Origin networks, grower collectives, and regional suppliers.
                  </li>
                  <li>
                    <strong className="text-white">Buyer Partnership:</strong>{" "}
                    Commercial procurement, roasters, processors, and brands.
                  </li>
                  <li>
                    <strong className="text-white">
                      Business Collaboration:
                    </strong>{" "}
                    Processing, quality testing, logistics, and finance partners.
                  </li>
                </ul>
              </div>
            </Reveal>

            {/* Enquiry Form */}
            <Reveal delay={0.1} className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="bg-white border border-forest/12 rounded-sm p-10 h-[560px]" />
                }
              >
                <ContactForm isServiceConfigured={isServiceConfigured} />
              </Suspense>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
