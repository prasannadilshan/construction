import Link from "next/link";
import type { ProjectItem } from "@/data/projects";
import { AnimatedImage } from "@/components/ui/AnimatedImage";

interface ProjectCardProps {
  project: ProjectItem;
  priority?: boolean;
}

export function ProjectCard({ project, priority = false }: ProjectCardProps) {
  return (
    <article className="group flex flex-col bg-white border border-[#CBD5E1] hover:border-[#1D4ED8] transition-colors p-5 sm:p-6">
      <Link href={`/projects/${project.slug}`} className="block mb-5">
        <AnimatedImage
          src={project.mainImage}
          alt={project.mainImageAlt}
          sizes="(max-width: 768px) 92vw, (max-width: 1200px) 44vw, 480px"
          priority={priority}
          aspectClassName="aspect-[16/10]"
          caption={`${project.location} · ${project.year}`}
        />
      </Link>

      <div className="flex items-center justify-between gap-3 mb-2.5">
        <span className="px-2.5 py-1 bg-[#EFF6FF] border border-[#DBEAFE] text-[#1D4ED8] text-[10px] uppercase tracking-[0.16em] font-semibold">
          {project.category}
        </span>
        <span className="text-[11px] uppercase tracking-[0.14em] text-[#475569]">
          {project.projectSize}
        </span>
      </div>

      <h3 className="font-display text-xl sm:text-2xl font-bold text-black group-hover:text-[#1D4ED8] transition-colors">
        <Link href={`/projects/${project.slug}`}>{project.title}</Link>
      </h3>

      <p className="mt-2.5 text-sm text-[#475569] leading-relaxed line-clamp-2 flex-1">
        {project.shortDescription}
      </p>

      <div className="mt-5 pt-4 border-t border-[#E2E8F0] flex items-center justify-between">
        <Link
          href={`/projects/${project.slug}`}
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] font-semibold text-black group-hover:text-[#1D4ED8] transition-colors"
        >
          <span>View Project</span>
          <span
            aria-hidden="true"
            className="transition-transform duration-300 group-hover:translate-x-1"
          >
            →
          </span>
        </Link>
        <span className="text-[11px] uppercase tracking-[0.14em] text-[#475569]">
          Sample Case Study
        </span>
      </div>
    </article>
  );
}
