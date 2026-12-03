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
    {
      label: "University",
      value: "Indian Institute of Information Technology, Gwalior",
      colSpan: "col-span-2 lg:col-span-5",
    },
    {
      label: "Academic Score",
      value: "9.13 CGPA",
      colSpan: "col-span-1 lg:col-span-2",
    },
    {
      label: "Graduation",
      value: "Class of 2027",
      colSpan: "col-span-1 lg:col-span-2",
    },
    {
      label: "Problem Solving",
      value: "1000+ Problems Solved",
      colSpan: "col-span-2 lg:col-span-3",
    },
  ];

  return (
    <section
      aria-labelledby="hero-heading"
      className="border-b border-border-subtle"
    >
      <Container className="pt-12 pb-14 sm:pt-20 sm:pb-20 lg:pt-24 lg:pb-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="order-2 lg:order-1 lg:col-span-7">
            <div className="mb-6 flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-6 bg-accent" />
              <span className="text-xs font-medium tracking-[0.14em] uppercase text-ink-muted">
                {identity.eyebrow}
              </span>
            </div>

            <h1
              id="hero-heading"
              className="font-serif text-[2.35rem] font-normal leading-[1.06] tracking-[-0.025em] text-ink sm:text-5xl lg:text-[3.5rem]"
            >
              {identity.headline}
            </h1>

            <p className="mt-3.5 font-serif text-xl italic leading-snug text-ink-secondary sm:text-[1.6rem]">
              {identity.supportingHeadline}
            </p>

            <p className="mt-6 max-w-xl text-base leading-[1.75] text-ink-secondary sm:text-[17px]">
              {identity.intro}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2.5 rounded-[2px] bg-ink px-5 py-3 text-sm font-medium text-canvas transition-colors hover:bg-accent"
              >
                <span>View Projects</span>
                <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>

              {hasResume ? (
                <a
                  href={links.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-[2px] border border-border-strong px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-ink"
                >
                  <DownloadIcon className="h-4 w-4 text-accent" />
                  <span>Download Resume</span>
                  <ArrowUpRightIcon className="h-3.5 w-3.5 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              ) : (
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-[2px] border border-border-strong px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-ink"
                >
                  <span>Get in Touch</span>
                </a>
              )}
            </div>

            {quickProfiles.length > 0 ? (
              <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-2">
                {quickProfiles.map((profile) => (
                  <a
                    key={profile.label}
                    href={profile.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1 text-sm text-ink-muted transition-colors hover:text-accent"
                  >
                    <span>{profile.label}</span>
                    <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                ))}
              </div>
            ) : null}
          </div>

          <div className="order-1 lg:order-2 lg:col-span-5 lg:flex lg:justify-end">
            <div className="w-56 sm:w-68 lg:w-full lg:max-w-[340px]">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2px] bg-surface ring-1 ring-ink/8">
                {hasPhoto ? (
                  <Image
                    src={links.photoUrl}
                    alt={identity.name}
                    fill
                    unoptimized
                    priority
                    sizes="(max-width: 640px) 224px, (max-width: 1024px) 272px, 340px"
                    className="object-cover object-top brightness-[0.985] sepia-[0.04]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center border border-dashed border-border-strong/60 px-4 text-center">
                    <span className="font-serif text-2xl tracking-tight text-ink">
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

        <dl className="mt-14 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-border-subtle pt-7 sm:mt-20 lg:grid-cols-12">
          {stats.map((stat) => (
            <div key={stat.value} className={stat.colSpan}>
              <dt className="text-xs tracking-[0.08em] uppercase text-ink-muted">
                {stat.label}
              </dt>
              <dd className="mt-1 text-sm font-medium text-ink">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
