import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/data/projects";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";

export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  return {
    title: `${project.title} — Case Study`,
    description: project.description,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: `${project.title} — Case Study`,
      description: project.description,
      url: `/projects/${project.slug}`,
    },
  };
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-4 font-mono text-sm uppercase tracking-[0.15em] text-accent">
      {children}
    </h2>
  );
}

function Check() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="mt-1 shrink-0 text-accent" aria-hidden>
      <path d="M2.5 7.5 5.5 10.5 11.5 3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default async function ProjectPage({
  params,
}: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(index + 1) % projects.length];

  return (
    <div className="flex min-h-full flex-1 flex-col">
      <Navbar />
      <main id="main-content" className="flex-1">
        <section className="relative overflow-hidden pt-36 pb-16 sm:pt-44">
          <div
            className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-60`}
            aria-hidden
          />
          <Container className="relative flex max-w-4xl flex-col gap-6">
            <Link
              href="/#projects"
              className="inline-flex w-fit items-center gap-2 text-sm text-foreground-muted transition-colors hover:text-foreground"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M11 7H3M6 3 2 7l4 4" />
              </svg>
              All projects
            </Link>
            <span className="text-xs font-mono uppercase tracking-[0.15em] text-accent">
              Case Study · {project.category}
            </span>
            <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
              {project.title}
            </h1>
            <p className="max-w-2xl text-lg leading-relaxed text-foreground-muted text-balance">
              {project.description}
            </p>
            <dl className="flex flex-wrap gap-x-10 gap-y-4 pt-2 text-sm">
              {project.role ? (
                <div>
                  <dt className="text-foreground-subtle">My role</dt>
                  <dd className="font-medium">{project.role}</dd>
                </div>
              ) : null}
              <div>
                <dt className="text-foreground-subtle">Stack</dt>
                <dd className="font-medium">{project.stack.join(", ")}</dd>
              </div>
            </dl>
          </Container>
        </section>

        <Container className="flex max-w-4xl flex-col gap-14 pb-24">
          {project.outcome ? (
            <div className="rounded-2xl border border-accent/30 bg-accent-soft p-6">
              <SectionTitle>Result</SectionTitle>
              <p className="text-lg font-medium">{project.outcome}</p>
            </div>
          ) : null}

          <section>
            <SectionTitle>The Problem</SectionTitle>
            <p className="text-lg leading-relaxed text-foreground-muted">
              {project.problem}
            </p>
          </section>

          <section>
            <SectionTitle>Approach</SectionTitle>
            <ul className="flex flex-col gap-3">
              {project.approach.map((step) => (
                <li key={step} className="flex gap-3 leading-relaxed text-foreground-muted">
                  <Check />
                  {step}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <SectionTitle>Challenges &amp; Solutions</SectionTitle>
            <div className="grid gap-4 md:grid-cols-2">
              {project.challenges.map((challenge) => (
                <div
                  key={challenge.title}
                  className="rounded-2xl border border-border bg-background-elevated p-6"
                >
                  <h3 className="mb-2 font-semibold">{challenge.title}</h3>
                  <p className="text-sm leading-relaxed text-foreground-muted">
                    {challenge.solution}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <SectionTitle>Key Features</SectionTitle>
            <ul className="grid gap-3 sm:grid-cols-2">
              {project.features.map((feature) => (
                <li key={feature} className="flex gap-3 text-sm leading-relaxed text-foreground-muted">
                  <Check />
                  {feature}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <SectionTitle>Tech Stack</SectionTitle>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <Badge key={tech}>{tech}</Badge>
              ))}
            </div>
          </section>

          <div className="flex flex-col gap-4 border-t border-border pt-10 sm:flex-row sm:items-center sm:justify-between">
            <Link
              href={`/projects/${next.slug}`}
              className="group inline-flex flex-col gap-1"
            >
              <span className="text-sm text-foreground-subtle">Next case study</span>
              <span className="inline-flex items-center gap-2 font-semibold transition-colors group-hover:text-accent">
                {next.title}
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M3 7h8M8 3l4 4-4 4" />
                </svg>
              </span>
            </Link>
            <Link
              href="/#contact"
              className="inline-flex w-fit items-center rounded-lg bg-accent px-5 py-3 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent-hover"
            >
              Let&apos;s talk about a similar project
            </Link>
          </div>
        </Container>
      </main>
      <Footer />
    </div>
  );
}
