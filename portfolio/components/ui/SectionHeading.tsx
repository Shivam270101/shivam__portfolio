interface SectionHeadingProps {
  kicker: string;
  title: string;
  description?: string;
}

/** Standard section header with kicker dot, title, and optional summary. */
export default function SectionHeading({
  kicker,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="max-w-2xl">
      <p className="inline-flex items-center gap-2 font-mono text-[13px] font-medium text-accent">
        <span className="h-1.5 w-1.5 rounded-full bg-spark" />
        <span>{kicker}</span>
      </p>
      <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-[15px] leading-relaxed text-muted">
          {description}
        </p>
      )}
    </div>
  );
}
