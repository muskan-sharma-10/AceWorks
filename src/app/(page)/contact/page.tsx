import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { CONTACT_PLACEHOLDERS } from "@/data/site-content";
import { PageHero } from "@/components/common/page-hero";
import { Reveal } from "@/components/motion/reveal";
import { ContactForm } from "@/components/contact/contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Let's Create Better Connections. Connect with Aceworks for Producer / FPO Partnerships, Buyer / Sourcing Enquiries, Processing Partnerships, Institutional Collaborations, or Financial Partnerships.",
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
        heading="Let's Create Better Connections."
        description="Whether you represent a producer organisation, processing enterprise, institutional buyer or ecosystem partner, we would like to hear from you."
        asideImage="/Website Pics/Copy of Contact Us.jpg"
        asideAlt="Forest green wooden Contact Us sign surrounded by natural greenery"
      />

      <section className="bg-cream/60 py-20 lg:py-28">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Contact Information Placeholders & Partnership Pathways */}
            <Reveal className="lg:col-span-5 space-y-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-olive mb-3">
                  Business Contact Channels
                </p>
                <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-forest leading-snug">
                  Connect With Aceworks
                </h2>
                <p className="mt-3 text-sm sm:text-base text-charcoal/80 leading-relaxed">
                  Share your requirements through the enquiry form or connect
                  with our office using the details below.
                </p>
              </div>

              <div className="space-y-4">
                <div className="bg-white border border-forest/10 rounded-sm p-5 flex items-start gap-4">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-forest/8 text-forest">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-olive">
                      Business Email
                    </p>
                    {CONTACT_PLACEHOLDERS.email ? (
                      <a
                        href={`mailto:${CONTACT_PLACEHOLDERS.email}`}
                        className="mt-1 inline-block text-sm font-medium text-forest hover:text-olive transition-colors break-all"
                      >
                        {CONTACT_PLACEHOLDERS.email}
                      </a>
                    ) : (
                      <p className="mt-1 text-sm font-medium text-charcoal/70">
                        To be confirmed
                      </p>
                    )}
                  </div>
                </div>

                <div className="bg-white border border-forest/10 rounded-sm p-5 flex items-start gap-4">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-forest/8 text-forest">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-olive">
                      Phone
                    </p>
                    {CONTACT_PLACEHOLDERS.phone ? (
                      <a
                        href={`tel:${CONTACT_PLACEHOLDERS.phone.replace(/\s+/g, "")}`}
                        className="mt-1 inline-block text-sm font-medium text-forest hover:text-olive transition-colors"
                      >
                        {CONTACT_PLACEHOLDERS.phone}
                      </a>
                    ) : (
                      <p className="mt-1 text-sm font-medium text-charcoal/70">
                        To be confirmed
                      </p>
                    )}
                  </div>
                </div>

                <div className="bg-white border border-forest/10 rounded-sm p-5 flex items-start gap-4">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-forest/8 text-forest">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-olive">
                      Office Address
                    </p>
                    <p className="mt-1 text-sm font-medium text-charcoal/70">
                      {CONTACT_PLACEHOLDERS.address || "To be confirmed"}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-forest text-cream rounded-sm p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold mb-3">
                  Collaboration Tracks
                </p>
                <ul className="space-y-2 text-sm text-cream/85 leading-relaxed">
                  <li>
                    <strong className="text-white">
                      Producer / FPO Partnership:
                    </strong>{" "}
                    FPOs, farmer collectives, and origin producer communities.
                  </li>
                  <li>
                    <strong className="text-white">
                      Buyer / Sourcing Enquiry:
                    </strong>{" "}
                    Institutional buyers, processors, importers, and brands.
                  </li>
                  <li>
                    <strong className="text-white">
                      Processing / Value Addition:
                    </strong>{" "}
                    Regional processors, warehousing, and packaging partners.
                  </li>
                  <li>
                    <strong className="text-white">
                      Institutional &amp; Financial:
                    </strong>{" "}
                    Development agencies, NGOs, banks, NBFCs, and impact
                    partners.
                  </li>
                </ul>
              </div>

              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-forest/10 shadow-card">
                <Image
                  src="/Website Pics/Copy of Grape Vineyard.jpg"
                  alt="Managed agricultural vineyard landscape connecting producer networks and institutional buyers"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </Reveal>

            {/* Enquiry Form */}
            <Reveal delay={0.1} className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="bg-white border border-forest/12 rounded-sm p-10 h-[580px]" />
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
