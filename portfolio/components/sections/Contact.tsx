import Reveal from "@/components/ui/Reveal";
import Section from "@/components/ui/Section";
<<<<<<< HEAD
import VisitorCounter from "@/components/ui/VisitorCounter";
=======
>>>>>>> 835dd69bfb81fca445796cafc467d43b73e78b57
import { profile } from "@/lib/content";

export default function Contact() {
  return (
    <Section id="contact" surface="prism" asFooter>
      <Reveal className="rounded-2xl border border-line-strong bg-panel/90 p-8 shadow-sm backdrop-blur-sm sm:p-10">
        <p className="inline-flex items-center gap-2 font-mono text-[13px] font-medium text-accent">
          <span className="h-1.5 w-1.5 rounded-full bg-mint" />
          <span>Get in touch</span>
        </p>

        <h2 className="mt-3 max-w-2xl text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
          Open to full stack roles — happy to talk about what you&apos;re
          building.
        </h2>

        <div className="mt-8 flex flex-wrap gap-3.5">
          <a
            href={`mailto:${profile.email}`}
            className="rounded-md bg-gradient-to-r from-accent to-wire px-5 py-2.5 font-mono text-[13px] font-medium text-white shadow-sm transition-transform hover:-translate-y-0.5"
          >
            {profile.email}
          </a>
          <a
            href={`tel:${profile.phone.replace(/\s+/g, "")}`}
            className="rounded-md border border-line-strong bg-panel-soft px-5 py-2.5 font-mono text-[13px] font-medium text-ink transition-colors hover:border-accent hover:text-accent"
          >
            {profile.phone}
          </a>
        </div>

        <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-line pt-6 font-mono text-[13px] text-muted">
          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent"
          >
            {profile.linkedin} ↗
          </a>
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent"
          >
            {profile.github} ↗
          </a>
          <span className="text-muted-dim">{profile.location}</span>
        </div>
      </Reveal>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 font-mono text-[12px] text-muted-dim">
        <span>
          {"// "}
          {profile.name} · built with Next.js
        </span>
<<<<<<< HEAD
        <div className="flex flex-wrap items-center gap-4">
          <a
            href="/llms.txt"
            className="underline decoration-line underline-offset-4 transition-colors hover:text-accent"
          >
            /llms.txt
          </a>
          <VisitorCounter />
        </div>
=======
        <a
          href="/llms.txt"
          className="underline decoration-line underline-offset-4 transition-colors hover:text-accent"
        >
          /llms.txt
        </a>
>>>>>>> 835dd69bfb81fca445796cafc467d43b73e78b57
      </div>
    </Section>
  );
}
