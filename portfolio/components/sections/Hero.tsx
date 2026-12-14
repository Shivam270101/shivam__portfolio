import AiBackdrop from "@/components/ui/AiBackdrop";
import Section from "@/components/ui/Section";
import { profile, projects } from "@/lib/content";

export default function Hero() {
  return (
    <Section
      id="top"
      surface="neural"
      backdrop={<AiBackdrop />}
      containerClassName="py-24 md:py-32"
    >
      <div className="max-w-3xl">
        <div
          className="hero-in inline-flex items-center gap-2 rounded-full border border-line-strong bg-panel/90 px-3.5 py-1 font-mono text-xs text-ink shadow-xs"
          style={{ animationDelay: "0.05s" }}
        >
          <span className="h-2 w-2 rounded-full bg-mint" />
          <span>
            {profile.availability} · {profile.location}
          </span>
        </div>

        <h1
          className="hero-in mt-6 text-[clamp(2.5rem,7vw,4.5rem)] font-bold leading-[0.98] tracking-tight text-ink"
          style={{ animationDelay: "0.14s" }}
        >
          {profile.name}
        </h1>

        <p
          className="hero-in mt-5 flex flex-wrap items-center gap-2 font-mono text-sm text-muted md:text-base"
          style={{ animationDelay: "0.24s" }}
        >
          <span className="font-semibold text-accent">$</span>
          <span>whoami</span>
          <span className="cursor-blink font-bold text-spark">_</span>
        </p>

        <p
          className="hero-in mt-1.5 bg-gradient-to-r from-accent via-wire to-spark bg-clip-text font-mono text-base font-semibold text-transparent md:text-lg"
          style={{ animationDelay: "0.32s" }}
        >
          {profile.role} — {profile.headlineRole}
        </p>

        <p
          className="hero-in mt-6 max-w-2xl text-[15px] leading-relaxed text-muted md:text-base"
          style={{ animationDelay: "0.42s" }}
        >
          {profile.summary}
        </p>

        <div
          className="hero-in mt-9 flex flex-wrap items-center gap-3.5"
          style={{ animationDelay: "0.52s" }}
        >
          <a
            href={`mailto:${profile.email}`}
            className="rounded-md bg-gradient-to-r from-accent to-wire px-5 py-2.5 font-mono text-[13px] font-medium text-white shadow-sm transition-transform hover:-translate-y-0.5"
          >
            Email me
          </a>
          <a
            href="#projects"
            className="rounded-md border border-line-strong bg-panel px-5 py-2.5 font-mono text-[13px] font-medium text-ink transition-colors hover:border-accent hover:text-accent"
          >
            View {projects.length} projects
          </a>
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-2 py-1 font-mono text-[13px] text-muted underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent"
          >
            {profile.github}
          </a>
        </div>
      </div>
    </Section>
  );
}
