import { portfolioConfig } from "@/config/portfolio";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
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
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div id="writing-heading" className="lg:col-span-5">
            <SectionHeading
              label={writing.platform}
              title="Technical Blog"
              description="Writing about software engineering and systems."
              align="stack"
            />
          </div>

          <div className="border-t border-border-subtle pt-8 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-12">
            <p className="text-xs font-medium tracking-[0.12em] uppercase text-ink-muted">
              {writing.platform} · Software Engineering · Systems
            </p>

            <h3 className="mt-3 font-serif text-2xl font-normal tracking-[-0.015em] text-ink sm:text-[1.85rem]">
              {writing.title}
            </h3>

            <p className="mt-3 max-w-xl text-[15px] leading-[1.7] text-ink-secondary">
              {writing.description}
            </p>

            {links.substack ? (
              <div className="mt-6">
                <a
                  href={links.substack}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 border-b border-ink pb-1 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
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
