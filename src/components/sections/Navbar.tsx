"use client";

import { useState } from "react";
import { portfolioConfig } from "@/config/portfolio";
import { Container } from "@/components/ui/Container";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border-subtle bg-canvas/92 backdrop-blur-sm">
      <Container>
        <div className="flex h-16 items-center justify-between">
          <a
            href="#"
            className="group inline-flex items-baseline gap-2.5 text-ink transition-colors hover:text-accent"
          >
            <span className="font-mono text-sm font-semibold tracking-tight">
              dkp<span className="text-accent">.</span>
            </span>
            <span className="hidden text-sm font-medium tracking-tight text-ink-secondary transition-colors group-hover:text-ink sm:inline">
              {portfolioConfig.identity.name}
            </span>
          </a>

          <nav aria-label="Primary" className="hidden md:flex items-center gap-7">
            {portfolioConfig.navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-ink-secondary transition-colors hover:text-ink"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded border border-border-subtle bg-surface text-ink-secondary transition-colors hover:border-border-strong hover:text-ink md:hidden"
          >
            <svg
              viewBox="0 0 18 18"
              fill="none"
              aria-hidden="true"
              className="h-4 w-4"
            >
              {menuOpen ? (
                <path
                  d="M4.5 4.5L13.5 13.5M13.5 4.5L4.5 13.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M3 5.5H15M3 9H15M3 12.5H15"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>
        </div>
      </Container>

      {menuOpen ? (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="border-t border-border-subtle bg-canvas md:hidden"
        >
          <Container className="py-4">
            <ul className="flex flex-col gap-1">
              {portfolioConfig.navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="block rounded px-2 py-2.5 text-sm text-ink-secondary transition-colors hover:bg-surface hover:text-ink"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </Container>
        </nav>
      ) : null}
    </header>
  );
}
