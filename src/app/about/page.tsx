import Link from "next/link";
import type { Metadata } from "next";
import { companyInfo } from "@/data/company";
import { teamData } from "@/data/team";
import { PageBanner } from "@/components/ui/PageBanner";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { AnimatedImage } from "@/components/ui/AnimatedImage";
import { AnimatedBackgroundImage } from "@/components/ui/AnimatedBackgroundImage";
import { CtaBand } from "@/components/ui/CtaBand";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about STRATUM BUILDWORKS — our construction philosophy, safety commitments, sample history, and multidisciplinary leadership team.",
};

export default function AboutPage() {
  const leadershipPreview = teamData.slice(0, 3);

  return (
    <>
      <PageBanner
        label="ABOUT STRATUM BUILDWORKS"
        title="Precision Engineering Meets Architectural Permanence."
        description="A fictional Sri Lankan construction and civil engineering practice demonstration, structured around disciplined site supervision, material longevity, and transparent project governance."
        backgroundImage="https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?auto=format&fit=crop&w=720&q=65"
      />

      {/* Company Story */}
      <section className="bg-white border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-18 lg:py-22">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <SectionLabel>COMPANY STORY (SAMPLE)</SectionLabel>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-black leading-[1.12]">
                Built for Sri Lanka&apos;s Climate, Terrain, and Urban Growth.
              </h2>
              <p className="mt-4 text-xs uppercase tracking-[0.16em] text-[#1D4ED8] font-semibold">
                Portfolio Demonstration Brand — No Real Accreditations Claimed
              </p>
            </div>
            <div className="lg:col-span-7 space-y-5 text-base text-[#090B0F] leading-relaxed">
              <p>
                STRATUM BUILDWORKS was conceived as a benchmark corporate
                identity for a modern Sri Lankan engineering contractor. In a
                region defined by coastal humidity, heavy monsoon rainfall, and
                varied geotechnical profiles from Colombo&apos;s alluvial plains
                to Kandy&apos;s hillside ridges, lasting buildings require more
                than surface finishes.
              </p>
              <p className="text-[#475569]">
                Our fictional practice model integrates architectural planning,
                structural engineering, and quantity surveying under one roof—eliminating
                the fragmented communication that often delays residential and
                commercial builds.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-[#F8FAFC] border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-22">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
            <div className="bg-white border border-[#CBD5E1] border-t-4 border-t-black p-7 sm:p-8">
              <SectionLabel>OUR VISION</SectionLabel>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-black">
                To set a dependable benchmark for structural clarity and build
                quality across Sri Lanka.
              </h3>
              <p className="mt-4 text-sm sm:text-base text-[#475569] leading-relaxed">
                We envision built environments where every residential home,
                workplace, and civil structure ages gracefully with minimal
                maintenance burden.
              </p>
            </div>

            <div className="bg-white border border-[#CBD5E1] border-t-4 border-t-[#1D4ED8] p-7 sm:p-8">
              <SectionLabel>OUR MISSION</SectionLabel>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-black">
                Deliver every project through documented engineering, honest
                costing, and disciplined site teams.
              </h3>
              <p className="mt-4 text-sm sm:text-base text-[#475569] leading-relaxed">
                From initial feasibility and BOQ preparation to final MEP
                commissioning, we keep clients informed at every milestone.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-white border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-18 lg:py-22">
          <SectionLabel>CORE VALUES</SectionLabel>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-black mb-12">
            Principles That Govern Every Site.
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {companyInfo.values.map((val) => (
              <div
                key={val.code}
                className="border-t-2 border-[#CBD5E1] hover:border-[#1D4ED8] transition-colors pt-6 flex flex-col"
              >
                <span className="text-xs font-mono text-[#1D4ED8] font-semibold">
                  {val.code}
                </span>
                <h3 className="mt-3 font-display text-lg font-bold text-black">
                  {val.title}
                </h3>
                <p className="mt-2.5 text-sm text-[#475569] leading-relaxed">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Construction Philosophy & Safety */}
      <section className="relative overflow-hidden bg-black text-white border-b border-[#1E293B]">
        <AnimatedBackgroundImage
          src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=720&q=65"
          alt="Engineering inspection background"
          overlayClassName="bg-black/84"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-18 lg:py-22">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <SectionLabel light>CONSTRUCTION PHILOSOPHY &amp; SAFETY</SectionLabel>
              <h2 className="font-display text-3xl sm:text-4xl font-bold leading-[1.12]">
                Quality Is Measured Before the Concrete Sets.
              </h2>
              <p className="mt-5 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                Our site methodology emphasizes verifiable engineering checks:
                slump testing on ready-mix deliveries, reinforcement cover
                verification, moisture testing prior to waterproofing, and
                daily occupational safety briefings.
              </p>
              <ul className="mt-7 space-y-3 border-t border-[#1E293B] pt-6 text-sm text-[#E2E8F0]">
                <li>— Daily PPE &amp; scaffolding safety inspections</li>
                <li>— Independent concrete cube compressive strength testing</li>
                <li>— Documented RFI and variation approval workflows</li>
                <li>
                  — Note: Demonstration standards only; no external ISO
                  certifications are claimed
                </li>
              </ul>
            </div>

            <div className="lg:col-span-6">
              <AnimatedImage
                src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=640&q=65"
                alt="Engineering inspection and site quality control — representative photography"
                sizes="(max-width: 1024px) 92vw, 480px"
                aspectClassName="aspect-[16/10]"
                darkBorder
                caption="Field QA Inspection Protocol (Sample)"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Company Timeline */}
      <section className="bg-white border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-18 lg:py-22">
          <SectionLabel>PRACTICE TIMELINE (SAMPLE)</SectionLabel>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-black mb-12">
            Evolution of the Practice.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 border-t border-[#CBD5E1] pt-8">
            {companyInfo.timeline.map((item) => (
              <div key={item.year} className="space-y-3">
                <p className="font-display text-3xl font-extrabold text-[#1D4ED8]">
                  {item.year}
                </p>
                <h3 className="font-display text-lg font-bold text-black">
                  {item.title}
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Preview */}
      <section className="bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-18 lg:py-22">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div>
              <SectionLabel>LEADERSHIP PREVIEW (SAMPLE PROFILES)</SectionLabel>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-black">
                Multidisciplinary Principals.
              </h2>
            </div>
            <Link
              href="/team"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-[#1D4ED8] border-b border-[#1D4ED8] pb-1 hover:text-black hover:border-black transition-colors shrink-0"
            >
              <span>Meet Full Team</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {leadershipPreview.map((member) => (
              <article
                key={member.id}
                className="bg-white border border-[#CBD5E1] p-5"
              >
                <div className="mb-4 max-w-[220px]">
                  <AnimatedImage
                    src={member.imageUrl}
                    alt={member.imageAlt}
                    sizes="(max-width: 768px) 80vw, 220px"
                    aspectClassName="aspect-square"
                  />
                </div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#1D4ED8] font-semibold">
                  {member.designation}
                </p>
                <h3 className="mt-1 font-display text-xl font-bold text-black">
                  {member.name}
                </h3>
                <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                  {member.bio}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
