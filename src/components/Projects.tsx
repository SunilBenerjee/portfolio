import Link from "next/link";
import { projects } from "@/data/projects";
import { Container } from "./ui/Container";
import { RevealOnScroll } from "./ui/RevealOnScroll";
import { SectionHeading } from "./ui/SectionHeading";
import { Badge } from "./ui/Badge";

export function Projects() {
  return (
    <section id="projects" className="py-24 sm:py-32 bg-surface/40">
      <Container className="flex flex-col gap-14">
        <SectionHeading
          eyebrow="Selected Work"
          title="Featured Projects"
          description="Production systems I've designed and built, most of them as lead developer: education platforms, business tools, travel technology and real-time engineering."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, i) => (
            <RevealOnScroll
              key={project.slug}
              delay={(i % 2) * 80}
              className="group relative overflow-hidden rounded-3xl border border-border bg-background-elevated transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-2xl hover:shadow-black/5"
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-60 pointer-events-none`}
                aria-hidden
              />

              <div className="relative flex h-full flex-col gap-5 p-7 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-mono uppercase tracking-[0.15em] text-accent">
                    {project.category}
                  </span>
                  {project.role ? (
                    <span className="rounded-full border border-border bg-surface/80 px-2.5 py-1 text-xs font-medium text-foreground-muted">
                      {project.role}
                    </span>
                  ) : null}
                </div>

                <h3 className="text-2xl font-semibold tracking-tight">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="after:absolute after:inset-0 after:content-['']"
                  >
                    {project.title}
                  </Link>
                </h3>

                <p className="text-foreground-muted leading-relaxed">
                  {project.description}
                </p>

                {project.outcome ? (
                  <p className="rounded-xl border border-accent/30 bg-accent-soft px-4 py-3 text-sm font-medium text-foreground">
                    {project.outcome}
                  </p>
                ) : null}

                <div className="mt-auto flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <Badge key={tech}>{tech}</Badge>
                  ))}
                </div>

                <span className="inline-flex items-center gap-2 text-sm font-medium text-accent">
                  Read case study
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden
                  >
                    <path d="M3 7h8M8 3l4 4-4 4" />
                  </svg>
                </span>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </Container>
    </section>
  );
}
