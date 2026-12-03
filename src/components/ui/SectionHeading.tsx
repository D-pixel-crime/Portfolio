interface SectionHeadingProps {
  label: string;
  title: string;
  description?: string;
  align?: "row" | "stack";
}

export function SectionHeading({
  label,
  title,
  description,
  align = "row",
}: SectionHeadingProps) {
  const layoutClass =
    align === "stack"
      ? "mb-8 flex flex-col gap-3"
      : "mb-10 sm:mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between";

  return (
    <div className={layoutClass}>
      <div className="space-y-2.5">
        <p className="text-xs font-medium tracking-[0.14em] uppercase text-accent">
          {label}
        </p>
        <h2 className="font-serif text-3xl font-normal tracking-[-0.02em] text-ink sm:text-[2.25rem] sm:leading-[1.14]">
          {title}
        </h2>
      </div>
      {description ? (
        <p className="max-w-sm text-[15px] leading-relaxed text-ink-secondary">
          {description}
        </p>
      ) : null}
    </div>
  );
}
