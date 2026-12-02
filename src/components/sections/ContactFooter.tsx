import {
  getConfiguredSocialLinks,
  portfolioConfig,
} from "@/config/portfolio";
import { Container } from "@/components/ui/Container";
import { ArrowUpRightIcon, DownloadIcon } from "@/components/ui/Icons";
import { Tag } from "@/components/ui/Tag";

const TARGET_ROLES = [
  "Software Development/Engineering",
  "Backend & Systems Engineering",
  "AI Engineering",
];

export function ContactFooter() {
  const { identity, links } = portfolioConfig;
  const externalProfiles = getConfiguredSocialLinks();

  return (
    <footer id="contact" className="py-16 sm:py-24">
      <Container>
        <div className="rounded-lg border border-border-subtle bg-surface p-6 sm:p-10">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="min-w-0 flex-1">
              <p className="font-mono text-xs tracking-[0.14em] uppercase text-ink-muted">
                <span className="text-accent">07</span>
                <span className="mx-2 text-border-strong">/</span>
                Contact
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-[-0.025em] text-ink sm:text-3xl">
                Open to Internships &amp; Full-Time Roles
              </h2>

              <div
                aria-label="Target engineering roles"
                className="mt-4 flex flex-wrap gap-2"
              >
                {TARGET_ROLES.map((role) => (
                  <Tag
                    key={role}
                    className="border-border-strong bg-canvas text-ink"
                  >
                    {role}
                  </Tag>
                ))}
              </div>

              <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-ink-secondary">
                Reach out directly for internships, engineering roles, or technical discussions.
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-3">
              {links.email ? (
                <a
                  href={`mailto:${links.email}`}
                  className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 font-mono text-xs font-semibold text-accent-ink transition-colors hover:bg-accent-hover"
                >
                  <span>{links.email}</span>
                  <ArrowUpRightIcon className="h-3.5 w-3.5" />
                </a>
              ) : null}

              {links.resumeUrl ? (
                <a
                  href={links.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-md border border-border-strong bg-canvas px-4 py-3 font-mono text-xs font-medium text-ink transition-colors hover:border-ink-muted"
                >
                  <DownloadIcon className="h-3.5 w-3.5 text-accent" />
                  <span>Resume</span>
                  <ArrowUpRightIcon className="h-3.5 w-3.5 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              ) : null}
            </div>
          </div>

          {externalProfiles.length > 0 ? (
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-border-subtle pt-6">
              {externalProfiles.map((profile) => (
                <a
                  key={profile.label}
                  href={profile.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1 font-mono text-xs text-ink-secondary transition-colors hover:text-ink"
                >
                  <span>{profile.label}</span>
                  <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              ))}
            </div>
          ) : null}
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 text-xs text-ink-muted sm:flex-row sm:items-center">
          <p className="font-mono">
            {identity.name} · {identity.institution}
          </p>
          <p className="font-mono">
            Built with Next.js, TypeScript & Tailwind CSS
          </p>
        </div>
      </Container>
    </footer>
  );
}
