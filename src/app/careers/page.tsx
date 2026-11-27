import type { Metadata } from "next";
import { careerBenefits, jobOpenings } from "@/data/careers";
import { PageBanner } from "@/components/ui/PageBanner";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { CareersApplicationSection } from "@/components/careers/CareersApplicationSection";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Explore sample engineering, site supervision, quantity surveying, and architectural design openings at STRATUM BUILDWORKS.",
};

export default function CareersPage() {
  return (
    <>
      <PageBanner
        label="CAREERS (SAMPLE LISTINGS)"
        title="Build With Engineering Discipline."
        description="We value site rigor, clear documentation, and respectful teamwork. All positions listed below are sample demonstration openings for this portfolio site."
        backgroundImage="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=720&q=65"
      />

      {/* Culture & Benefits */}
      <section className="bg-[#F8FAFC] border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-20">
          <SectionLabel>PRACTICE CULTURE &amp; BENEFITS</SectionLabel>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-black mb-10">
            An Environment Built for Technical Growth.
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {careerBenefits.map((benefit, idx) => (
              <div
                key={benefit.title}
                className="bg-white border border-[#CBD5E1] border-t-2 border-t-[#1D4ED8] p-6 space-y-2"
              >
                <span className="text-xs font-mono text-[#1D4ED8] font-semibold">
                  0{idx + 1}
                </span>
                <h3 className="font-display text-lg font-bold text-black">
                  {benefit.title}
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Openings + Form */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-22">
          <CareersApplicationSection openings={jobOpenings} />
        </div>
      </section>
    </>
  );
}
