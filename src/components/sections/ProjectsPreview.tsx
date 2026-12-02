import { portfolioConfig } from "@/config/portfolio";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tag } from "@/components/ui/Tag";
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
            index="04"
            label="Featured"
            title="Projects"
            description="A few things I've built."
          />
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((project) => {
            const repoUrl = links.projects[project.id];

            return (
              <article
                key={project.id}
                className="group flex flex-col justify-between rounded-lg border border-border-subtle bg-surface p-6 transition-colors hover:border-border-strong sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-xs tracking-[0.12em] uppercase text-ink-muted">
                      <span className="text-accent">{project.index}</span>
                      <span className="mx-2 text-border-strong">/</span>
                      {project.category}
                    </span>

                    {repoUrl ? (
                      <a
                        href={repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-xs text-ink-secondary transition-colors hover:text-accent"
                      >
                        <span>Source</span>
                        <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>
                    ) : null}
                  </div>

                  <h3 className="mt-4 text-xl font-semibold tracking-[-0.02em] text-ink sm:text-2xl">
                    {project.name}
                  </h3>

                  <p className="mt-2.5 text-[15px] leading-relaxed text-ink-secondary">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-border-subtle pt-4">
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <Tag key={tech}>{tech}</Tag>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
