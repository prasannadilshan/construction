import Link from "next/link";
import type { Metadata } from "next";
import { servicesData } from "@/data/services";
import { PageBanner } from "@/components/ui/PageBanner";
import { AnimatedImage } from "@/components/ui/AnimatedImage";
import { CtaBand } from "@/components/ui/CtaBand";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Residential construction, commercial buildings, civil engineering, renovation & restoration, and architecture & planning services in Sri Lanka.",
};

export default function ServicesPage() {
  return (
    <>
      <PageBanner
        label="SERVICES & CAPABILITIES"
        title="Comprehensive Construction & Engineering Disciplines."
        description="From private residences to structural civil packages, every service is structured around clear deliverables, transparent costing, and dedicated site leadership."
        backgroundImage="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=720&q=65"
      />

      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-22 space-y-16">
          {servicesData.map((service, index) => (
            <article
              key={service.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start border border-[#CBD5E1] bg-[#F8FAFC] p-6 sm:p-8"
            >
              <div
                className={`lg:col-span-5 ${
                  index % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                <AnimatedImage
                  src={service.imageUrl}
                  alt={service.imageAlt}
                  sizes="(max-width: 1024px) 92vw, 440px"
                  aspectClassName="aspect-[16/10]"
                  caption={`${service.code} · ${service.shortTitle}`}
                />
              </div>

              <div
                className={`lg:col-span-7 ${
                  index % 2 === 1 ? "lg:order-1" : ""
                }`}
              >
                <span className="text-xs font-mono tracking-[0.2em] text-[#1D4ED8] font-semibold">
                  {service.code} / DISCIPLINE
                </span>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-black">
                  {service.title}
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#475569] leading-relaxed">
                  {service.fullDescription}
                </p>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-[#CBD5E1] pt-5">
                  <div>
                    <h3 className="text-[11px] uppercase tracking-[0.18em] text-black font-semibold mb-2.5">
                      Typical Scope
                    </h3>
                    <ul className="space-y-1.5 text-sm text-[#475569]">
                      {service.typicalScope.slice(0, 3).map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="text-[#1D4ED8]" aria-hidden="true">
                            —
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-[11px] uppercase tracking-[0.18em] text-black font-semibold mb-2.5">
                      Key Deliverables
                    </h3>
                    <ul className="space-y-1.5 text-sm text-[#475569]">
                      {service.keyDeliverables.slice(0, 3).map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="text-black" aria-hidden="true">
                            —
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <Link
                    href={`/services/${service.slug}`}
                    className="px-6 py-3 bg-[#1D4ED8] text-white text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#1E40AF] transition-colors"
                  >
                    Service Details →
                  </Link>
                  <Link
                    href={`/request-quote?type=${encodeURIComponent(service.shortTitle)}`}
                    className="px-6 py-3 border border-black bg-white text-black text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#EFF6FF] transition-colors"
                  >
                    Request Quotation
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
