import { portfolioConfig } from "@/config/portfolio";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tag } from "@/components/ui/Tag";
import { ArrowUpRightIcon } from "@/components/ui/Icons";

export function TechnicalWriting() {
  const { writing, links } = portfolioConfig;

  return (
    <section
      id="writing"
      aria-labelledby="writing-heading"
      className="border-b border-border-subtle py-20 sm:py-28"
    >
      <Container>
        <div id="writing-heading">
          <SectionHeading
            index="06"
            label={writing.platform}
            title="Technical Blog"
            description="Writing about software engineering and systems."
          />
        </div>

        <div className="rounded-lg border border-border-subtle bg-surface p-6 transition-colors hover:border-border-strong sm:p-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <Tag>{writing.platform}</Tag>
                <Tag>Software Engineering</Tag>
                <Tag>Systems</Tag>
              </div>

              <h3 className="mt-4 text-xl font-semibold tracking-[-0.015em] text-ink sm:text-2xl">
                {writing.title}
              </h3>

              <p className="mt-2.5 max-w-2xl text-[15px] leading-relaxed text-ink-secondary">
                {writing.description}
              </p>
            </div>

            {links.substack ? (
              <div className="shrink-0">
                <a
                  href={links.substack}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-md border border-border-strong bg-canvas px-5 py-3 font-mono text-xs font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  <span>Read on Substack</span>
                  <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            ) : null}
          </div>
        </div>
      </Container>
    </section>
  );
}
