import { portfolioConfig } from "@/config/portfolio";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function About() {
  const { about } = portfolioConfig;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-border-subtle py-20 sm:py-28"
    >
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <div id="about-heading" className="lg:col-span-4">
            <SectionHeading
              label="Toolkit"
              title="Skills & Technologies"
              align="stack"
            />
          </div>

          <div className="divide-y divide-border-subtle border-y border-border-subtle lg:col-span-8">
            {about.skills.map((group) => (
              <div
                key={group.label}
                className="grid grid-cols-1 gap-3 py-6 sm:grid-cols-12 sm:items-baseline sm:gap-6"
              >
                <h3 className="text-sm font-medium text-ink sm:col-span-4">
                  {group.label}
                </h3>
                <ul className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1.5 text-[15px] leading-relaxed text-ink-secondary sm:col-span-8">
                  {group.items.map((item, idx) => (
                    <li key={item} className="inline-flex items-baseline gap-2.5">
                      <span>{item}</span>
                      {idx < group.items.length - 1 ? (
                        <span aria-hidden="true" className="text-border-strong">
                          ·
                        </span>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
