interface SectionHeadingProps {
  index: string;
  label: string;
  title: string;
  description?: string;
}

export function SectionHeading({
  index,
  label,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="mb-10 sm:mb-12 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div className="space-y-2.5">
        <p className="font-mono text-xs tracking-[0.14em] uppercase text-ink-muted">
          <span className="text-accent">{index}</span>
          <span className="mx-2 text-border-strong">/</span>
          {label}
        </p>
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-ink">
          {title}
        </h2>
      </div>
      {description ? (
        <p className="max-w-md text-sm sm:text-[15px] leading-relaxed text-ink-secondary">
          {description}
        </p>
      ) : null}
    </div>
  );
}
