interface SectionLabelProps {
  children: React.ReactNode;
  light?: boolean;
}

export function SectionLabel({ children, light = false }: SectionLabelProps) {
  return (
    <div className="inline-flex items-center gap-3 mb-4">
      <span
        className={`w-6 h-0.5 ${light ? "bg-[#60A5FA]" : "bg-[#1D4ED8]"}`}
        aria-hidden="true"
      />
      <span
        className={`text-[11px] uppercase tracking-[0.22em] font-semibold ${
          light ? "text-[#CBD5E1]" : "text-[#475569]"
        }`}
      >
        {children}
      </span>
    </div>
  );
}
