import Image from "next/image";

interface AnimatedBackgroundImageProps {
  src: string;
  alt: string;
  priority?: boolean;
  overlayClassName?: string;
}

/**
 * Renders a compact, compressed architectural background image with subtle
 * continuous motion and a solid dark/blue scrim (no gradients) for contrast.
 */
export function AnimatedBackgroundImage({
  src,
  alt,
  priority = false,
  overlayClassName = "bg-[#050A14]/80",
}: AnimatedBackgroundImageProps) {
  return (
    <div
      className="absolute inset-0 overflow-hidden pointer-events-none select-none"
      aria-hidden="true"
    >
      <Image
        src={src}
        alt={alt}
        fill
        quality={65}
        priority={priority}
        sizes="(max-width: 768px) 100vw, 960px"
        className="object-cover animate-bg-drift saturate-[0.65] contrast-[1.06]"
      />
      <div className={`absolute inset-0 ${overlayClassName}`} />
    </div>
  );
}
