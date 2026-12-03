import {
  getConfiguredSocialLinks,
  portfolioConfig,
} from "@/config/portfolio";
import { Container } from "@/components/ui/Container";
import { ArrowUpRightIcon, DownloadIcon } from "@/components/ui/Icons";

const TARGET_ROLES = [
  "Software Development/Engineering",
  "Backend & Systems Engineering",
  "AI Engineering",
];

export function ContactFooter() {
  const { identity, links } = portfolioConfig;
  const externalProfiles = getConfiguredSocialLinks();

  return (
    <footer id="contact" className="pt-20 pb-12 sm:pt-28 sm:pb-16">
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-accent">
              Contact
            </p>
            <h2 className="mt-3 font-serif text-3xl font-normal leading-[1.12] tracking-[-0.025em] text-ink sm:text-4xl lg:text-[2.65rem]">
              Open to Internships &amp; Full-Time Roles
            </h2>

            <ul
              aria-label="Target engineering roles"
              className="mt-5 flex flex-wrap items-baseline gap-x-2.5 gap-y-1.5 text-sm font-medium text-ink"
            >
              {TARGET_ROLES.map((role, idx) => (
                <li key={role} className="inline-flex items-baseline gap-2.5">
                  <span>{role}</span>
                  {idx < TARGET_ROLES.length - 1 ? (
                    <span aria-hidden="true" className="text-border-strong">
                      ·
                    </span>
                  ) : null}
                </li>
              ))}
            </ul>

            <p className="mt-4 max-w-lg text-[15px] leading-[1.7] text-ink-secondary">
              Reach out directly for internships, engineering roles, or technical discussions.
            </p>
          </div>

          <div className="flex flex-col items-start gap-5 lg:col-span-5 lg:items-end">
            <div className="flex flex-wrap items-center gap-3">
              {links.email ? (
                <a
                  href={`mailto:${links.email}`}
                  className="inline-flex items-center gap-2 rounded-[2px] bg-ink px-5 py-3 font-mono text-xs font-medium text-canvas transition-colors hover:bg-accent"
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
                  className="group inline-flex items-center gap-2 rounded-[2px] border border-border-strong px-4 py-3 text-xs font-medium text-ink transition-colors hover:border-ink"
                >
                  <DownloadIcon className="h-3.5 w-3.5 text-accent" />
                  <span>Resume</span>
                  <ArrowUpRightIcon className="h-3.5 w-3.5 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              ) : null}
            </div>

            {externalProfiles.length > 0 ? (
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                {externalProfiles.map((profile) => (
                  <a
                    key={profile.label}
                    href={profile.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1 text-sm text-ink-secondary transition-colors hover:text-accent"
                  >
                    <span>{profile.label}</span>
                    <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                ))}
              </div>
            ) : null}
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-3 border-t border-border-subtle pt-6 text-xs text-ink-muted sm:flex-row sm:items-center">
          <p>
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
