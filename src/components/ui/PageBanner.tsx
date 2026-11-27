import { SectionLabel } from "./SectionLabel";
import { AnimatedBackgroundImage } from "./AnimatedBackgroundImage";

interface PageBannerProps {
  label: string;
  title: string;
  description: string;
  dark?: boolean;
  backgroundImage?: string;
}

export function PageBanner({
  label,
  title,
  description,
  dark = true,
  backgroundImage = "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=720&q=65",
}: PageBannerProps) {
  return (
    <section
      className={`relative overflow-hidden ${
        dark
          ? "bg-black text-white border-b border-[#1E293B]"
          : "bg-[#F8FAFC] text-[#090B0F] border-b border-[#CBD5E1]"
      }`}
    >
      {dark && (
        <AnimatedBackgroundImage
          src={backgroundImage}
          alt="Architectural background structure"
          priority
          overlayClassName="bg-black/80"
        />
      )}

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-18 lg:py-22">
        <SectionLabel light={dark}>{label}</SectionLabel>
        <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight max-w-4xl leading-[1.08]">
          {title}
        </h1>
        <p
          className={`mt-5 text-base sm:text-lg max-w-2xl leading-relaxed ${
            dark ? "text-[#E2E8F0]" : "text-[#475569]"
          }`}
        >
          {description}
        </p>
      </div>
    </section>
  );
}
