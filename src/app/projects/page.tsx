import type { Metadata } from "next";
import { projectsData } from "@/data/projects";
import { PageBanner } from "@/components/ui/PageBanner";
import { ProjectFilterGrid } from "@/components/projects/ProjectFilterGrid";
import { CtaBand } from "@/components/ui/CtaBand";

export const metadata: Metadata = {
  title: "Projects Portfolio",
  description:
    "Explore sample residential, commercial, industrial, and restoration projects across Sri Lanka by STRATUM BUILDWORKS.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageBanner
        label="PORTFOLIO DEMONSTRATION"
        title="Selected Construction & Engineering Works."
        description="Eight fictional case studies across Colombo, Kandy, Galle, Negombo, Gampaha, and Kurunegala. Representative architectural photography is used for demonstration purposes."
        backgroundImage="https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=720&q=65"
      />

      <section className="bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 lg:py-20">
          <ProjectFilterGrid projects={projectsData} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
