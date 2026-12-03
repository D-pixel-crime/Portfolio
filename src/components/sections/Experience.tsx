import { portfolioConfig } from "@/config/portfolio";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Experience() {
  const { experience } = portfolioConfig;

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-border-subtle py-20 sm:py-28"
    >
      <Container>
        <div id="experience-heading">
          <SectionHeading
            label="Experience"
            title="Previous Roles"
          />
        </div>

        <div className="relative ml-1.5 border-l border-border-strong pl-6 sm:pl-10 space-y-12 sm:space-y-14">
          {experience.map((item) => (
            <article
              key={`${item.company}-${item.period}`}
              className="relative grid grid-cols-1 gap-5 md:grid-cols-12 md:gap-8"
            >
              <span
                aria-hidden="true"
                className="absolute -left-[29px] sm:-left-[45px] top-2 h-2.5 w-2.5 rounded-full bg-accent ring-4 ring-canvas"
              />

              <div className="md:col-span-5">
                <p className="font-mono text-xs tracking-[0.04em] text-accent">
                  {item.period}
                </p>
                <h3 className="mt-1.5 font-serif text-2xl font-normal tracking-[-0.015em] text-ink">
                  {item.company}
                </h3>
                <p className="mt-1 text-sm text-ink-secondary">
                  {item.role} · {item.mode}
                </p>
              </div>

              <ul className="space-y-2.5 md:col-span-7">
                {item.highlights.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-[15px] leading-[1.68] text-ink-secondary"
                  >
                    <span
                      aria-hidden="true"
                      className="select-none text-ink-muted"
                    >
                      —
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
