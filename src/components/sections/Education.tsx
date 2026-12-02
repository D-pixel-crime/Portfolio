import { portfolioConfig } from "@/config/portfolio";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tag } from "@/components/ui/Tag";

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
            index="02"
            label="Education"
            title="Academic Background"
          />
        </div>

        <div className="rounded-lg border border-border-subtle bg-surface p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-xs text-accent">
                  {education.graduation}
                </span>
                <span aria-hidden="true" className="text-border-strong">
                  ·
                </span>
                <span className="font-mono text-xs text-ink">
                  CGPA: <span className="text-accent">{education.cgpa}</span>
                </span>
              </div>

              <h3 className="mt-3 text-xl font-semibold tracking-[-0.015em] text-ink sm:text-2xl">
                {education.institution}
              </h3>
              <p className="mt-1.5 text-sm text-ink-secondary sm:text-[15px]">
                {education.degree}
              </p>
            </div>

            <div className="border-t border-border-subtle pt-5 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              <p className="mb-3 font-mono text-[11px] tracking-[0.12em] uppercase text-ink-muted">
                Relevant Coursework
              </p>
              <div className="flex flex-wrap gap-2">
                {education.coursework.map((course) => (
                  <Tag key={course}>{course}</Tag>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
