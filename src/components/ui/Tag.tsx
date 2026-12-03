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
      : "border-border-subtle text-ink-secondary";

  return (
    <span
      className={`inline-flex items-center border-b pb-0.5 font-mono text-xs leading-none tracking-normal ${styles} ${className}`}
    >
      {children}
    </span>
  );
}
