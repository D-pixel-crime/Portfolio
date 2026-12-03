import { portfolioConfig } from "@/config/portfolio";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Education() {
  const { education } = portfolioConfig;

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="border-b border-border-subtle py-20 sm:py-28"
    >
      <Container>
        <div id="education-heading">
          <SectionHeading
            label="Education"
            title="Academic Background"
          />
        </div>

        <div className="grid grid-cols-1 gap-10 border-t border-border-subtle pt-8 sm:pt-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3 text-sm">
              <span className="text-ink-muted">{education.graduation}</span>
              <span aria-hidden="true" className="text-border-strong">
                ·
              </span>
              <span className="text-ink-secondary">
                CGPA:{" "}
                <span className="font-mono font-medium text-accent">
                  {education.cgpa}
                </span>
              </span>
            </div>

            <h3 className="mt-3 font-serif text-2xl font-normal leading-snug tracking-[-0.015em] text-ink sm:text-[1.85rem]">
              {education.institution}
            </h3>
            <p className="mt-2 text-[15px] text-ink-secondary sm:text-base">
              {education.degree}
            </p>
          </div>

          <div className="border-t border-border-subtle pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
            <p className="text-xs font-medium tracking-[0.12em] uppercase text-ink-muted">
              Relevant Coursework
            </p>
            <ul className="mt-4 grid grid-cols-1 gap-x-6 gap-y-2.5 text-sm leading-snug text-ink-secondary sm:grid-cols-2">
              {education.coursework.map((course) => (
                <li key={course} className="flex items-baseline gap-2">
                  <span aria-hidden="true" className="text-accent">
                    ·
                  </span>
                  <span>{course}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
