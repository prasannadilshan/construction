import Link from "next/link";
import { SectionLabel } from "./SectionLabel";
import { AnimatedBackgroundImage } from "./AnimatedBackgroundImage";

interface CtaBandProps {
  label?: string;
  headline?: string;
  buttonText?: string;
  href?: string;
}

export function CtaBand({
  label = "START A CONVERSATION",
  headline = "LET'S BUILD SOMETHING\nEXCEPTIONAL.",
  buttonText = "Start Your Project",
  href = "/request-quote",
}: CtaBandProps) {
  return (
    <section className="relative overflow-hidden bg-black text-white border-t border-[#1E293B]">
      <AnimatedBackgroundImage
        src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=720&q=65"
        alt="Structural engineering construction site background"
        overlayClassName="bg-black/82"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-18 lg:py-24">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">
          <div>
            <SectionLabel light>{label}</SectionLabel>
            <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.06] whitespace-pre-line">
              {headline}
            </h2>
          </div>
          <div className="shrink-0">
            <Link
              href={href}
              className="inline-flex items-center gap-3 px-8 py-4 bg-[#1D4ED8] text-white text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#1E40AF] transition-colors"
            >
              <span>{buttonText}</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
