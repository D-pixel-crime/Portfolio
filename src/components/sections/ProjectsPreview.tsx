import { portfolioConfig } from "@/config/portfolio";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArrowUpRightIcon } from "@/components/ui/Icons";

export function ProjectsPreview() {
  const { projects, links } = portfolioConfig;

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-border-subtle py-20 sm:py-28"
    >
      <Container>
        <div id="projects-heading">
          <SectionHeading
            label="Featured"
            title="Projects"
            description="A few things I've built."
          />
        </div>

        <div className="divide-y divide-border-subtle border-y border-border-subtle">
          {projects.map((project) => {
            const repoUrl = links.projects[project.id];

            return (
              <article
                key={project.id}
                className="group grid grid-cols-1 items-start gap-4 py-8 transition-colors sm:py-10 md:grid-cols-12 md:gap-8"
              >
                <div className="md:col-span-1 md:pt-2">
                  <span className="font-mono text-xs text-ink-muted">
                    {project.index}
                  </span>
                </div>

                <div className="md:col-span-4">
                  <h3 className="font-serif text-2xl font-normal leading-tight tracking-[-0.02em] text-ink transition-colors group-hover:text-accent sm:text-[1.85rem]">
                    {project.name}
                  </h3>
                  <p className="mt-1.5 text-xs font-medium tracking-[0.12em] uppercase text-accent">
                    {project.category}
                  </p>
                </div>

                <div className="md:col-span-5">
                  <p className="text-[15px] leading-[1.7] text-ink-secondary">
                    {project.description}
                  </p>
                  <ul
                    aria-label={`${project.name} technologies`}
                    className="mt-3.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-ink-muted"
                  >
                    {project.stack.map((tech, idx) => (
                      <li
                        key={tech}
                        className="inline-flex items-center gap-2.5"
                      >
                        <span>{tech}</span>
                        {idx < project.stack.length - 1 ? (
                          <span aria-hidden="true" className="text-border-strong">
                            ·
                          </span>
                        ) : null}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-1 md:col-span-2 md:flex md:justify-end md:pt-1.5">
                  {repoUrl ? (
                    <a
                      href={repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-ink underline decoration-border-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                    >
                      <span>Source</span>
                      <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
