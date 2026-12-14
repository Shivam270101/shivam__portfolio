import type { ReactNode } from "react";

type AccentBar = "none" | "primary" | "genai";

const barClasses: Record<Exclude<AccentBar, "none">, string> = {
  primary: "bg-gradient-to-r from-accent via-wire to-spark",
  genai: "bg-gradient-to-r from-wire via-accent to-spark",
};

interface SurfaceCardProps {
  children: ReactNode;
  accentBar?: AccentBar;
  hoverLift?: boolean;
  className?: string;
}

/** Shared panel surface with optional gradient header bar and hover elevation. */
export default function SurfaceCard({
  children,
  accentBar = "none",
  hoverLift = false,
  className = "",
}: SurfaceCardProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-line bg-panel p-6 sm:p-7 ${hoverLift ? "lift-on-hover" : ""} ${className}`}
    >
      {accentBar !== "none" && (
        <div
          aria-hidden="true"
          className={`absolute inset-x-0 top-0 h-1 ${barClasses[accentBar]}`}
        />
      )}
      {children}
    </div>
  );
}
