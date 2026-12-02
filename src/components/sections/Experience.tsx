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
            index="03"
            label="Experience"
            title="Previous Roles"
          />
        </div>

        <div className="divide-y divide-border-subtle border-y border-border-subtle">
          {experience.map((item) => (
            <article
              key={`${item.company}-${item.period}`}
              className="grid grid-cols-1 gap-6 py-8 md:grid-cols-12 md:gap-8"
            >
              <div className="md:col-span-4">
                <p className="font-mono text-xs tracking-[0.08em] uppercase text-accent">
                  {item.period}
                </p>
                <h3 className="mt-2 text-xl font-semibold tracking-[-0.015em] text-ink">
                  {item.company}
                </h3>
                <p className="mt-1 text-sm text-ink-secondary">
                  {item.role} · {item.mode}
                </p>
              </div>

              <ul className="space-y-2.5 md:col-span-8">
                {item.highlights.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-[15px] leading-relaxed text-ink-secondary"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-xs bg-ink-muted"
                    />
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
