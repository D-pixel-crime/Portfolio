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
            index="05"
            label="Competitive Programming"
            title="Algorithms & Problem Solving"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {achievements.map((item) => {
            const profileUrl = links.profiles[item.id];

            return (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-lg border border-border-subtle bg-surface p-5 transition-colors hover:border-border-strong"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs tracking-[0.12em] uppercase text-ink-muted">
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

                  <p className="mt-4 font-mono text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                    {item.metric}
                  </p>
                  <p className="mt-1 text-sm font-medium text-accent">
                    {item.rank}
                  </p>
                </div>

                <p className="mt-4 border-t border-border-subtle pt-3.5 text-sm text-ink-secondary">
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
