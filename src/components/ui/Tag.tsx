import type { ReactNode } from "react";

interface TagProps {
  children: ReactNode;
  variant?: "default" | "accent";
  className?: string;
}

export function Tag({ children, variant = "default", className = "" }: TagProps) {
  const styles =
    variant === "accent"
      ? "border-accent-border bg-accent-tint text-accent"
      : "border-border-subtle bg-surface-elevated/60 text-ink-secondary";

  return (
    <span
      className={`inline-flex items-center rounded border px-2.5 py-1 font-mono text-[11px] leading-none tracking-wide ${styles} ${className}`}
    >
      {children}
    </span>
  );
}
