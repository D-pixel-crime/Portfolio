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
            className="group inline-flex items-baseline gap-3 text-ink transition-colors"
          >
            <span className="font-serif text-xl font-medium tracking-tight text-ink">
              dkp<span className="text-accent">.</span>
            </span>
            <span className="hidden text-sm text-ink-muted transition-colors group-hover:text-ink sm:inline">
              {portfolioConfig.identity.name}
            </span>
          </a>

          <nav aria-label="Primary" className="hidden md:flex items-center gap-8">
            {portfolioConfig.navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-ink-secondary transition-colors hover:text-accent"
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
            className="inline-flex h-9 w-9 items-center justify-center text-ink-secondary transition-colors hover:text-ink md:hidden"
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
            <ul className="flex flex-col divide-y divide-border-subtle/70">
              {portfolioConfig.navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="block py-3 text-sm text-ink-secondary transition-colors hover:text-accent"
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
