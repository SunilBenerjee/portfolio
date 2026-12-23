import { testimonials } from "@/data/profile";
import { Container } from "./ui/Container";
import { RevealOnScroll } from "./ui/RevealOnScroll";
import { SectionHeading } from "./ui/SectionHeading";

// Hidden until real testimonials are added in src/data/profile.ts.
export function Testimonials() {
  if (testimonials.length === 0) return null;

  return (
    <section className="py-24 sm:py-32 bg-surface/40">
      <Container className="flex flex-col gap-14">
        <SectionHeading
          eyebrow="Recommendations"
          title="What People Say"
          align="center"
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item, i) => (
            <RevealOnScroll
              key={item.name}
              delay={i * 80}
              as="figure"
              className="flex flex-col gap-5 rounded-2xl border border-border bg-background-elevated p-6"
            >
              <blockquote className="text-foreground-muted leading-relaxed">
                &ldquo;{item.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-auto">
                <p className="font-semibold">{item.name}</p>
                <p className="text-sm text-foreground-subtle">
                  {item.role}, {item.company}
                </p>
              </figcaption>
            </RevealOnScroll>
          ))}
        </div>
      </Container>
    </section>
  );
}
