import Link from "next/link";
import type { Metadata } from "next";
import { companyInfo } from "@/data/company";
import { servicesData } from "@/data/services";
import { projectsData } from "@/data/projects";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { AnimatedImage } from "@/components/ui/AnimatedImage";
import { AnimatedBackgroundImage } from "@/components/ui/AnimatedBackgroundImage";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { CtaBand } from "@/components/ui/CtaBand";

export const metadata: Metadata = {
  title: "STRATUM BUILDWORKS | Construction & Civil Engineering — Sri Lanka",
  description:
    "STRATUM BUILDWORKS — Built on Precision. Designed to Last. Residential, commercial, civil engineering, and restoration portfolio demonstration in Sri Lanka.",
};

export default function HomePage() {
  const homeServices = servicesData.filter((s) => s.featuredOnHome);
  const featuredProjects = projectsData.filter((p) => p.featured).slice(0, 4);

  return (
    <>
      {/* 1. Split Architectural Hero with Animated Background Image */}
      <section className="relative overflow-hidden bg-black text-white border-b border-[#1E293B]">
        <AnimatedBackgroundImage
          src={companyInfo.hero.imageUrl}
          alt={companyInfo.hero.imageAlt}
          priority
          overlayClassName="bg-black/78"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 lg:py-22">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Editorial Column */}
            <div className="lg:col-span-7">
              <SectionLabel light>{companyInfo.hero.label}</SectionLabel>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-extrabold text-white tracking-tight leading-[1.05] whitespace-pre-line">
                {companyInfo.hero.headline}
              </h1>
              <p className="mt-5 text-base sm:text-lg text-[#CBD5E1] max-w-xl leading-relaxed">
                {companyInfo.hero.subheadline}
              </p>

              <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <Link
                  href="/projects"
                  className="inline-flex items-center justify-center gap-3 px-7 py-4 bg-[#1D4ED8] text-white text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#1E40AF] transition-colors"
                >
                  <span>Explore Our Projects</span>
                  <span aria-hidden="true">→</span>
                </Link>
                <Link
                  href="/request-quote"
                  className="inline-flex items-center justify-center gap-3 px-7 py-4 border border-white text-white bg-black/50 text-xs uppercase tracking-[0.16em] font-semibold hover:bg-white hover:text-black transition-colors"
                >
                  <span>Discuss Your Project</span>
                </Link>
              </div>

              <div className="mt-10 pt-6 border-t border-[#1E293B] grid grid-cols-2 gap-6">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#60A5FA] font-semibold">
                    Practice Focus
                  </p>
                  <p className="mt-1 text-xs sm:text-sm text-[#E2E8F0] leading-relaxed">
                    Colombo, Kandy, Galle &amp; regional Sri Lanka.
                  </p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#60A5FA] font-semibold">
                    Sample Portfolio
                  </p>
                  <p className="mt-1 text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
                    {companyInfo.tagline}
                  </p>
                </div>
              </div>
            </div>

            {/* Right Compact Animated Architectural Frame */}
            <div className="lg:col-span-5">
              <AnimatedImage
                src={companyInfo.hero.imageUrl}
                alt={companyInfo.hero.imageAlt}
                sizes="(max-width: 1024px) 92vw, 440px"
                priority
                aspectClassName="aspect-[4/3]"
                darkBorder
                caption="Representative Architecture — Falconix Demo"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Company Introduction — Split-Screen Layout */}
      <section className="bg-[#F8FAFC] border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-18 lg:py-22">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5">
              <AnimatedImage
                src={companyInfo.intro.imageUrl}
                alt={companyInfo.intro.imageAlt}
                sizes="(max-width: 1024px) 92vw, 440px"
                aspectClassName="aspect-[4/3]"
                caption="Architectural & Structural Precision"
              />
            </div>

            <div className="lg:col-span-7">
              <SectionLabel>{companyInfo.intro.label}</SectionLabel>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-black leading-[1.12]">
                {companyInfo.intro.headline}
              </h2>
              <p className="mt-5 text-base text-[#090B0F] leading-relaxed">
                {companyInfo.intro.body}
              </p>
              <p className="mt-4 text-sm text-[#475569] leading-relaxed">
                {companyInfo.intro.secondaryBody}
              </p>

              <div className="mt-8">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.18em] font-semibold text-[#1D4ED8] border-b border-[#1D4ED8] pb-1.5 hover:text-black hover:border-black transition-colors"
                >
                  <span>Read Our Practice Story</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Company Highlights — Animated Background + Sample Statistics */}
      <section className="relative overflow-hidden bg-black text-white border-b border-[#1E293B]">
        <AnimatedBackgroundImage
          src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=720&q=65"
          alt="Engineering review background"
          overlayClassName="bg-black/86"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#1E293B]">
            <div>
              <SectionLabel light>SAMPLE BENCHMARKS</SectionLabel>
              <h2 className="font-display text-2xl sm:text-3xl font-bold">
                Practice Scale &amp; Capacity
              </h2>
            </div>
            <p className="text-xs uppercase tracking-[0.16em] text-[#94A3B8]">
              Fictional demonstration figures — not real company achievements
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#1E293B]">
            {companyInfo.stats.map((stat) => (
              <div
                key={stat.id}
                className="py-8 sm:px-6 first:sm:pl-0 last:sm:pr-0"
              >
                <p className="font-display text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm font-semibold text-[#E2E8F0]">
                  {stat.label}
                </p>
                <p className="mt-1 text-[11px] uppercase tracking-[0.14em] text-[#60A5FA]">
                  {stat.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Services Overview — Compact Grid */}
      <section className="bg-white border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-18 lg:py-22">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <SectionLabel>CORE CAPABILITIES</SectionLabel>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-black">
                Disciplined Delivery Across Four Sectors.
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-[#1D4ED8] border-b border-[#1D4ED8] pb-1 hover:text-black hover:border-black transition-colors shrink-0"
            >
              <span>All Services</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {homeServices.map((service) => (
              <article
                key={service.id}
                className="group bg-[#F8FAFC] border border-[#CBD5E1] hover:border-[#1D4ED8] transition-colors p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-4">
                  <Link href={`/services/${service.slug}`} className="block">
                    <AnimatedImage
                      src={service.imageUrl}
                      alt={service.imageAlt}
                      sizes="(max-width: 768px) 92vw, 480px"
                      aspectClassName="aspect-[16/10]"
                    />
                  </Link>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono tracking-[0.2em] text-[#1D4ED8] font-semibold">
                      {service.code} / SERVICE
                    </span>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-black group-hover:text-[#1D4ED8] transition-colors">
                    <Link href={`/services/${service.slug}`}>
                      {service.title}
                    </Link>
                  </h3>
                  <p className="text-sm text-[#475569] leading-relaxed">
                    {service.shortDescription}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#CBD5E1]">
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] font-semibold text-black group-hover:text-[#1D4ED8] transition-colors"
                  >
                    <span>Explore Scope &amp; Deliverables</span>
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Featured Projects */}
      <section className="bg-[#F8FAFC] border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-18 lg:py-22">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <SectionLabel>SELECTED WORKS (SAMPLE)</SectionLabel>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-black">
                Featured Portfolio Case Studies.
              </h2>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-[#1D4ED8] border-b border-[#1D4ED8] pb-1 hover:text-black hover:border-black transition-colors shrink-0"
            >
              <span>View All 8 Sample Projects</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {featuredProjects.map((project, idx) => (
              <ProjectCard
                key={project.id}
                project={project}
                priority={idx < 2}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 6. Our Process — Editorial Timeline */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-18 lg:py-22">
          <div className="max-w-2xl mb-12">
            <SectionLabel>OUR PROCESS</SectionLabel>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-black">
              Structured From Site Survey to Handover.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-[#CBD5E1]">
            {companyInfo.process.map((stage) => (
              <div
                key={stage.number}
                className="pt-8 pb-6 sm:pr-6 border-b lg:border-b-0 lg:border-r last:lg:border-r-0 border-[#CBD5E1] lg:pl-6 first:lg:pl-0"
              >
                <span className="font-display text-3xl font-extrabold text-[#1D4ED8]">
                  {stage.number}
                </span>
                <h3 className="mt-4 font-display text-xl font-bold text-black">
                  {stage.title}
                </h3>
                <p className="mt-3 text-sm text-[#475569] leading-relaxed">
                  {stage.summary}
                </p>
                <ul className="mt-5 space-y-1.5 border-t border-[#E2E8F0] pt-4">
                  {stage.deliverables.map((item) => (
                    <li
                      key={item}
                      className="text-xs text-[#090B0F] flex items-center gap-2"
                    >
                      <span
                        className="w-1.5 h-1.5 bg-[#1D4ED8] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Final CTA */}
      <CtaBand />
    </>
  );
}
