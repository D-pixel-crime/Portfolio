import { portfolioConfig } from "@/config/portfolio";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArrowUpRightIcon } from "@/components/ui/Icons";

export function Achievements() {
  const { achievements, links } = portfolioConfig;

  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="border-b border-border-subtle py-20 sm:py-28"
    >
      <Container>
        <div id="achievements-heading">
          <SectionHeading
            label="Competitive Programming"
            title="Algorithms & Problem Solving"
          />
        </div>

        <div className="grid grid-cols-1 divide-y divide-border-subtle border-y border-border-subtle md:grid-cols-3 md:divide-x md:divide-y-0">
          {achievements.map((item) => {
            const profileUrl = links.profiles[item.id];

            return (
              <div
                key={item.id}
                className="flex flex-col justify-between py-7 md:px-8 md:py-9 first:md:pl-0 last:md:pr-0"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium tracking-[0.12em] uppercase text-ink-muted">
                      {item.platform}
                    </span>
                    {profileUrl ? (
                      <a
                        href={profileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${item.platform} profile`}
                        className="text-ink-muted transition-colors hover:text-accent"
                      >
                        <ArrowUpRightIcon className="h-4 w-4" />
                      </a>
                    ) : null}
                  </div>

                  <p className="mt-5 font-serif text-4xl font-normal leading-none tracking-[-0.02em] text-ink sm:text-[2.75rem]">
                    {item.metric}
                  </p>
                  <p className="mt-2 text-sm font-medium text-accent">
                    {item.rank}
                  </p>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-ink-secondary">
                  {item.detail}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
