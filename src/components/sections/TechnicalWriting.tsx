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
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-12">
          <div id="writing-heading" className="lg:col-span-5">
            <SectionHeading
              label={writing.platform}
              title={writing.title}
              align="stack"
              className="mb-0"
            />
          </div>

          <div className="lg:col-span-7 lg:border-l lg:border-border-subtle lg:pl-12">
            <p className="max-w-xl text-[15px] leading-[1.75] text-ink-secondary sm:text-base">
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
