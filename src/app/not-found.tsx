import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <div className="flex min-h-full flex-1 flex-col">
      <Navbar />
      <main id="main-content" className="flex flex-1 items-center py-36">
        <Container className="flex flex-col items-center gap-6 text-center">
          <p className="font-mono text-sm text-accent">
            <span>&lt;</span>404<span>/&gt;</span>
          </p>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            Page not found
          </h1>
          <p className="max-w-md text-foreground-muted text-balance">
            The page you&apos;re looking for doesn&apos;t exist or has been moved.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link
              href="/"
              className="inline-flex items-center rounded-lg bg-accent px-5 py-3 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent-hover"
            >
              Back to home
            </Link>
            <Link
              href="/#projects"
              className="inline-flex items-center rounded-lg border border-border bg-surface px-5 py-3 text-sm font-medium transition-colors hover:bg-surface-hover"
            >
              View projects
            </Link>
          </div>
        </Container>
      </main>
      <Footer />
    </div>
  );
}
