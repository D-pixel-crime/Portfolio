import { portfolioConfig } from "@/config/portfolio";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tag } from "@/components/ui/Tag";

export function About() {
  const { about } = portfolioConfig;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-border-subtle py-20 sm:py-28"
    >
      <Container>
        <div id="about-heading">
          <SectionHeading
            index="01"
            label="About"
            title="Background & Stack"
          />
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="text-[15px] leading-[1.75] text-ink-secondary sm:text-base">
              {about.summary}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {about.skills.map((group) => (
              <div
                key={group.label}
                className="rounded-lg border border-border-subtle bg-surface p-5"
              >
                <h3 className="font-mono text-xs tracking-[0.12em] uppercase text-ink-muted">
                  {group.label}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <Tag key={item}>{item}</Tag>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
