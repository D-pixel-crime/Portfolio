import Image from "next/image";
import {
  getConfiguredSocialLinks,
  portfolioConfig,
} from "@/config/portfolio";
import { Container } from "@/components/ui/Container";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  DownloadIcon,
} from "@/components/ui/Icons";

export function Hero() {
  const { identity, links } = portfolioConfig;
  const hasResume = Boolean(links.resumeUrl);
  const hasPhoto = Boolean(links.photoUrl);
  const quickProfiles = getConfiguredSocialLinks();

  const stats = [
    { label: "University", value: "Indian Institute of Information Technology, Gwalior" },
    { label: "Academic Score", value: "9.13 CGPA" },
    { label: "Graduation", value: "Class of 2027" },
    { label: "Problem Solving", value: "1000+ Problems Solved" },
  ];

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-border-subtle"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-engineering-grid [mask-image:radial-gradient(ellipse_80%_75%_at_50%_20%,#000_45%,transparent_100%)]"
      />

      <Container className="relative pt-16 pb-16 sm:pt-24 sm:pb-24">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="order-2 lg:order-1 lg:col-span-8">
            <div className="mb-7 inline-flex items-center gap-2.5 rounded border border-border-subtle bg-surface px-3 py-1.5">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-xs bg-accent"
              />
              <span className="font-mono text-[11px] tracking-[0.12em] uppercase text-ink-secondary">
                {identity.eyebrow}
              </span>
            </div>

            <h1
              id="hero-heading"
              className="text-[2.25rem] font-semibold leading-[1.08] tracking-[-0.03em] text-ink sm:text-5xl lg:text-[3.25rem]"
            >
              {identity.headline}
            </h1>

            <p className="mt-3 text-xl font-medium tracking-[-0.015em] text-ink-secondary sm:text-2xl">
              {identity.supportingHeadline}
            </p>

            <p className="mt-5 max-w-2xl text-base leading-[1.7] text-ink-secondary sm:text-lg">
              {identity.intro}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-semibold text-accent-ink transition-colors hover:bg-accent-hover"
              >
                <span>View Projects</span>
                <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>

              {hasResume ? (
                <a
                  href={links.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-md border border-border-strong bg-surface px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-ink-muted hover:bg-surface-elevated"
                >
                  <DownloadIcon className="h-4 w-4 text-accent" />
                  <span>Download Resume</span>
                  <ArrowUpRightIcon className="h-3.5 w-3.5 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              ) : (
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-md border border-border-strong bg-surface px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-ink-muted hover:bg-surface-elevated"
                >
                  <span>Get in Touch</span>
                </a>
              )}
            </div>

            {quickProfiles.length > 0 ? (
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
                {quickProfiles.map((profile) => (
                  <a
                    key={profile.label}
                    href={profile.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1 font-mono text-xs text-ink-muted transition-colors hover:text-ink"
                  >
                    <span>{profile.label}</span>
                    <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                ))}
              </div>
            ) : null}
          </div>

          <div className="order-1 lg:order-2 lg:col-span-4 lg:flex lg:justify-end">
            <div className="w-44 sm:w-52 lg:w-full lg:max-w-[296px] rounded-lg border border-border-subtle bg-surface p-2">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-md bg-canvas">
                {hasPhoto ? (
                  <Image
                    src={links.photoUrl}
                    alt={identity.name}
                    fill
                    unoptimized
                    priority
                    sizes="(max-width: 1024px) 208px, 296px"
                    className="object-cover object-center"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center border border-dashed border-border-strong/60 px-4 text-center">
                    <span className="font-mono text-xl font-semibold tracking-tight text-ink">
                      DKP
                    </span>
                    <span className="mt-2 font-mono text-[11px] leading-relaxed text-ink-muted">
                      Set links.photoUrl in portfolio.ts
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <dl className="mt-14 grid grid-cols-2 border border-border-subtle bg-surface/85 sm:mt-18 lg:grid-cols-4">
          {stats.map((stat, idx) => (
            <div
              key={stat.value}
              className={`p-4 sm:p-5 ${
                idx < 2 ? "border-b border-border-subtle lg:border-b-0" : ""
              } ${idx % 2 === 0 ? "border-r border-border-subtle" : ""} ${
                idx < 3 ? "lg:border-r lg:border-border-subtle" : ""
              }`}
            >
              <dt className="font-mono text-[11px] tracking-[0.12em] uppercase text-ink-muted">
                {stat.label}
              </dt>
              <dd className="mt-1.5 text-sm font-medium text-ink">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
