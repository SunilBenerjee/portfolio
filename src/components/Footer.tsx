import { profile } from "@/data/profile";
import { Container } from "./ui/Container";
import { GitHubIcon } from "./ui/GitHubIcon";
import { LinkedInIcon } from "./ui/LinkedInIcon";

export function Footer() {
  return (
    <footer className="border-t border-border py-10">
      <Container className="flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-between sm:text-left">
        <div>
          <p className="font-mono text-sm font-semibold">{profile.name}</p>
          <p className="text-sm text-foreground-subtle">{profile.role}</p>
        </div>

        <div className="flex items-center gap-5">
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm text-foreground-muted transition-colors hover:text-foreground"
          >
            <LinkedInIcon />
            LinkedIn
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm text-foreground-muted transition-colors hover:text-foreground"
          >
            <GitHubIcon />
            GitHub
          </a>
          <a
            href={profile.resume}
            target="_blank"
            rel="noreferrer"
            className="text-sm text-foreground-muted transition-colors hover:text-foreground"
          >
            Resume
          </a>
        </div>

        <p className="text-sm text-foreground-subtle">
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>
      </Container>
    </footer>
  );
}
