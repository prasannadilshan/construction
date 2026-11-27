import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getServiceBySlug, servicesData } from "@/data/services";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { AnimatedImage } from "@/components/ui/AnimatedImage";
import { AnimatedBackgroundImage } from "@/components/ui/AnimatedBackgroundImage";
import { CtaBand } from "@/components/ui/CtaBand";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return servicesData.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return { title: "Service Not Found" };
  }
  return {
    title: service.title,
    description: service.shortDescription,
  };
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const otherServices = servicesData.filter((s) => s.slug !== service.slug);

  return (
    <>
      <section className="relative overflow-hidden bg-black text-white border-b border-[#1E293B]">
        <AnimatedBackgroundImage
          src={service.imageUrl}
          alt={service.imageAlt}
          priority
          overlayClassName="bg-black/82"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-18">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#CBD5E1] hover:text-[#60A5FA] transition-colors mb-8"
          >
            <span aria-hidden="true">←</span>
            <span>All Services</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8">
              <SectionLabel light>{service.code} / SERVICE SPECIFICATION</SectionLabel>
              <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
                {service.title}
              </h1>
              <p className="mt-5 text-base sm:text-lg text-[#CBD5E1] max-w-2xl leading-relaxed">
                {service.shortDescription}
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <Link
                href="/request-quote"
                className="inline-flex items-center gap-3 px-7 py-4 bg-[#1D4ED8] text-white text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#1E40AF] transition-colors"
              >
                <span>Request a Quotation</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <AnimatedImage
                src={service.imageUrl}
                alt={service.imageAlt}
                sizes="(max-width: 1024px) 92vw, 440px"
                priority
                aspectClassName="aspect-[16/10]"
                caption={service.title}
              />
              <div>
                <SectionLabel>OVERVIEW</SectionLabel>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-black">
                  Engineering &amp; Execution Approach
                </h2>
                <p className="mt-4 text-sm sm:text-base text-[#475569] leading-relaxed">
                  {service.fullDescription}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="bg-[#F8FAFC] p-7 border border-[#CBD5E1]">
                <h3 className="text-xs uppercase tracking-[0.18em] font-bold text-black mb-4">
                  Typical Project Scope
                </h3>
                <ul className="space-y-3 text-sm text-[#090B0F]">
                  {service.typicalScope.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="text-[#1D4ED8] font-bold" aria-hidden="true">
                        —
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-[#F8FAFC] p-7 border border-[#CBD5E1]">
                <h3 className="text-xs uppercase tracking-[0.18em] font-bold text-black mb-4">
                  Key Deliverables
                </h3>
                <ul className="space-y-3 text-sm text-[#090B0F]">
                  {service.keyDeliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="text-black font-bold" aria-hidden="true">
                        —
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Other Services */}
      <section className="bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16">
          <SectionLabel>EXPLORE OTHER DISCIPLINES</SectionLabel>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-4">
            {otherServices.map((item) => (
              <Link
                key={item.id}
                href={`/services/${item.slug}`}
                className="bg-white p-6 border border-[#CBD5E1] hover:border-[#1D4ED8] transition-colors group"
              >
                <span className="text-xs font-mono text-[#1D4ED8] font-semibold">
                  {item.code}
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-black group-hover:text-[#1D4ED8] transition-colors">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs text-[#475569] leading-relaxed">
                  {item.shortDescription}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
