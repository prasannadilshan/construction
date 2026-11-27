import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  getProjectBySlug,
  getRelatedProjects,
  projectsData,
} from "@/data/projects";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { AnimatedImage } from "@/components/ui/AnimatedImage";
import { AnimatedBackgroundImage } from "@/components/ui/AnimatedBackgroundImage";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { ProjectGallery } from "@/components/projects/ProjectGallery";
import { CtaBand } from "@/components/ui/CtaBand";

interface ProjectDetailProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projectsData.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Project Not Found" };
  }
  return {
    title: `${project.title} — ${project.location}`,
    description: project.shortDescription,
  };
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const related = getRelatedProjects(project.slug, project.category, 2);

  return (
    <>
      {/* Header with Animated Background Image */}
      <section className="relative overflow-hidden bg-black text-white border-b border-[#1E293B]">
        <AnimatedBackgroundImage
          src={project.mainImage}
          alt={project.mainImageAlt}
          priority
          overlayClassName="bg-black/82"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-18">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#CBD5E1] hover:text-[#60A5FA] transition-colors mb-8"
          >
            <span aria-hidden="true">←</span>
            <span>Back to Portfolio</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <SectionLabel light>
                {project.category} — SAMPLE CASE STUDY
              </SectionLabel>
              <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
                {project.title}
              </h1>
              <p className="mt-4 text-base sm:text-lg text-[#CBD5E1] max-w-2xl leading-relaxed">
                {project.shortDescription}
              </p>
            </div>

            <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-[#1E293B] pt-6 lg:pt-0 lg:pl-8 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-[#94A3B8]">Location</span>
                <span className="font-medium">{project.location}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#94A3B8]">Year</span>
                <span className="font-medium">{project.year}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#94A3B8]">Status</span>
                <span className="font-medium text-[#60A5FA]">
                  {project.status}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#94A3B8]">Floor Area</span>
                <span className="font-medium">{project.projectSize}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Compact Hero Image + Overview */}
      <section className="bg-white border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-12 lg:py-18">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-7 space-y-6">
              <AnimatedImage
                src={project.mainImage}
                alt={project.mainImageAlt}
                sizes="(max-width: 1024px) 92vw, 560px"
                priority
                aspectClassName="aspect-[16/10]"
                caption="Sample Portfolio Demonstration — Representative Photography"
              />

              <div className="pt-4">
                <SectionLabel>PROJECT OVERVIEW</SectionLabel>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-black">
                  Architectural &amp; Structural Summary
                </h2>
                <p className="mt-4 text-base text-[#090B0F] leading-relaxed">
                  {project.fullDescription}
                </p>
              </div>

              <div className="pt-6 border-t border-[#CBD5E1]">
                <h3 className="text-xs uppercase tracking-[0.18em] font-bold text-black mb-4">
                  Key Project Highlights
                </h3>
                <ul className="space-y-3 text-sm text-[#475569]">
                  {project.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="text-[#1D4ED8] font-bold" aria-hidden="true">
                        —
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <aside className="lg:col-span-5">
              <div className="bg-[#F8FAFC] p-7 sm:p-8 border border-[#CBD5E1] space-y-6">
                <div>
                  <h3 className="text-xs uppercase tracking-[0.18em] font-bold text-black mb-4">
                    Scope of Work
                  </h3>
                  <ul className="space-y-2.5 text-sm text-[#090B0F]">
                    {project.servicesProvided.map((srv) => (
                      <li
                        key={srv}
                        className="py-2 border-b border-[#CBD5E1] last:border-b-0"
                      >
                        {srv}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2">
                  <Link
                    href="/contact"
                    className="block w-full text-center px-6 py-3.5 bg-[#1D4ED8] text-white text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#1E40AF] transition-colors"
                  >
                    Discuss a Similar Project →
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="bg-[#F8FAFC] border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-20">
          <SectionLabel>PROJECT GALLERY</SectionLabel>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-black mb-8">
            Architectural &amp; Site Views
          </h2>
          <ProjectGallery images={project.galleryImages} />
        </div>
      </section>

      {/* Related Projects */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-20">
          <SectionLabel>RELATED SAMPLE WORKS</SectionLabel>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-black mb-10">
            Continue Exploring the Portfolio
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {related.map((item) => (
              <ProjectCard key={item.id} project={item} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
