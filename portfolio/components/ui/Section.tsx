import type { ReactNode } from "react";

type SectionSurface = "default" | "tinted" | "prism" | "neural";

const surfaceClasses: Record<SectionSurface, string> = {
  default: "bg-bg",
  tinted: "bg-bg-deep/55",
  prism: "blueprint-grid hero-prism bg-bg",
  neural: "ai-neural-bg",
};

interface SectionProps {
  id: string;
  surface?: SectionSurface;
  backdrop?: ReactNode;
  className?: string;
  containerClassName?: string;
  asFooter?: boolean;
  onKeyDown?: React.KeyboardEventHandler<HTMLElement>;
  children: ReactNode;
}

/** Consistent full-bleed section shell with unified max-w-6xl inner container. */
export default function Section({
  id,
  surface = "default",
  backdrop,
  className = "",
  containerClassName = "py-20",
  asFooter = false,
  onKeyDown,
  children,
}: SectionProps) {
  const Tag = asFooter ? "footer" : "section";
  return (
    <Tag
      id={id}
      onKeyDown={onKeyDown}
      className={`relative overflow-hidden ${asFooter ? "" : "border-b border-line"} ${surfaceClasses[surface]} ${className}`}
    >
      {backdrop}
      <div className={`relative z-10 mx-auto max-w-6xl px-6 ${containerClassName}`}>
        {children}
      </div>
    </Tag>
  );
}
