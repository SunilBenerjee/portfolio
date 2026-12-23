import { education, certifications } from "@/data/profile";
import { Container } from "./ui/Container";
import { RevealOnScroll } from "./ui/RevealOnScroll";
import { SectionHeading } from "./ui/SectionHeading";

function CapIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M2 9 12 4l10 5-10 5L2 9Z" />
      <path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5" />
    </svg>
  );
}

function BadgeIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <circle cx="12" cy="9" r="6" />
      <path d="m8.5 14 -1.5 8 5-3 5 3-1.5-8" />
    </svg>
  );
}

export function Education() {
  return (
    <section id="education" className="py-24 sm:py-32">
      <Container className="flex flex-col gap-14">
        <SectionHeading
          eyebrow="Learning"
          title="Education & Certifications"
        />

        <div className="grid gap-5 md:grid-cols-2">
          {education.map((item, i) => (
            <RevealOnScroll
              key={item.degree}
              delay={i * 80}
              className="flex gap-4 rounded-2xl border border-border bg-background-elevated p-6"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                <CapIcon />
              </span>
              <div>
                <h3 className="font-semibold">{item.degree}</h3>
                <p className="mt-1 text-sm text-foreground-muted">{item.institute}</p>
                <p className="mt-1 text-sm text-foreground-subtle">Completed {item.completed}</p>
              </div>
            </RevealOnScroll>
          ))}

          {certifications.map((cert, i) => (
            <RevealOnScroll
              key={cert.name}
              delay={(education.length + i) * 80}
              className="flex gap-4 rounded-2xl border border-border bg-background-elevated p-6"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                <BadgeIcon />
              </span>
              <div>
                <h3 className="font-semibold">{cert.name}</h3>
                <p className="mt-1 text-sm text-foreground-muted">
                  {cert.issuer}
                  {cert.year ? ` · ${cert.year}` : ""}
                </p>
                {cert.url ? (
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 inline-block text-sm font-medium text-accent hover:underline"
                  >
                    View certificate
                  </a>
                ) : null}
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </Container>
    </section>
  );
}
