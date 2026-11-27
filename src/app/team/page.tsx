import type { Metadata } from "next";
import { teamData } from "@/data/team";
import { PageBanner } from "@/components/ui/PageBanner";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { AnimatedImage } from "@/components/ui/AnimatedImage";
import { CtaBand } from "@/components/ui/CtaBand";

export const metadata: Metadata = {
  title: "Our Team",
  description:
    "Meet the fictional leadership, civil engineering, architectural, and quantity surveying professionals of STRATUM BUILDWORKS.",
};

export default function TeamPage() {
  return (
    <>
      <PageBanner
        label="OUR TEAM (SAMPLE PROFILES)"
        title="Engineers, Architects, and Builders."
        description="STRATUM BUILDWORKS brings together structural discipline, architectural coordination, and commercial cost control. All profiles below are fictional sample personas for portfolio demonstration."
        backgroundImage="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=720&q=65"
      />

      <section className="bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-22">
          <SectionLabel>LEADERSHIP &amp; KEY PERSONNEL</SectionLabel>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-6">
            {teamData.map((member, idx) => (
              <article
                key={member.id}
                className="bg-white border border-[#CBD5E1] p-6 flex flex-col"
              >
                <div className="mb-5 max-w-[220px]">
                  <AnimatedImage
                    src={member.imageUrl}
                    alt={member.imageAlt}
                    sizes="(max-width: 640px) 70vw, 220px"
                    priority={idx < 3}
                    aspectClassName="aspect-square"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] uppercase tracking-[0.16em] text-[#1D4ED8] font-semibold">
                  <span>{member.designation}</span>
                  <span className="text-[#475569]">{member.department}</span>
                </div>
                <h2 className="mt-2 font-display text-2xl font-bold text-black">
                  {member.name}
                </h2>
                <p className="mt-1 text-xs uppercase tracking-[0.14em] text-[#475569]">
                  {member.experience}
                </p>
                <p className="mt-3 text-sm text-[#475569] leading-relaxed">
                  {member.bio}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        label="JOIN THE PRACTICE"
        headline="LOOKING TO BUILD YOUR\nENGINEERING CAREER?"
        buttonText="View Sample Openings"
        href="/careers"
      />
    </>
  );
}
