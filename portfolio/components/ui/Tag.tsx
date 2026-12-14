import type { ReactNode } from "react";
import type { AccentTone } from "@/types/portfolio";

const toneClasses: Record<AccentTone, string> = {
  neutral: "border-line-strong bg-panel-soft text-ink",
  accent: "border-accent/35 bg-accent-soft text-accent",
  wire: "border-wire/35 bg-wire/10 text-wire",
  spark: "border-spark/35 bg-spark/10 text-spark",
  mint: "border-mint/35 bg-mint/10 text-mint",
};

interface TagProps {
  children: ReactNode;
  tone?: AccentTone;
  pill?: boolean;
  className?: string;
}

/** Unified chip/badge primitive across stack layers, projects, and Gen AI cards. */
export default function Tag({
  children,
  tone = "neutral",
  pill = false,
  className = "",
}: TagProps) {
  return (
    <span
      className={`inline-flex items-center border font-mono font-medium ${pill ? "rounded-full px-2.5 py-0.5 text-[11px]" : "rounded-md px-2.5 py-1 text-[11px]"} ${toneClasses[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
