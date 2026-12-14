import Reveal from "@/components/ui/Reveal";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import SurfaceCard from "@/components/ui/SurfaceCard";
import Tag from "@/components/ui/Tag";
import { genAi } from "@/lib/content";

export default function GenAI() {
  return (
    <Section id="genai" surface="tinted">
      <SectionHeading
        kicker="Generative AI"
        title="AI tools, concepts & applications"
        description="Building AI-powered features into backend services while exploring RAG, local LLM inference, and AI-assisted full-stack development."
      />

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {genAi.applications.map((app, idx) => (
          <Reveal key={app.title} delayMs={idx * 80}>
            <SurfaceCard
              accentBar="genai"
              hoverLift
              className="flex h-full flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <Tag tone="wire" pill>
                    {app.badge}
                  </Tag>
                  <a
                    href={app.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-xs text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-wire"
                  >
                    source repo ↗
                  </a>
                </div>

                <h3 className="mt-4 text-xl font-bold tracking-tight text-ink">
                  {app.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {app.description}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {app.highlights.map((item, i) => (
                    <li
                      key={i}
                      className="flex gap-2.5 text-[14px] leading-relaxed text-muted"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-spark" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </SurfaceCard>
          </Reveal>
        ))}
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <Reveal>
          <SurfaceCard className="h-full">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
              ai tools &amp; models
            </p>
            <div className="mt-5 space-y-3">
              {genAi.tools.map((tool) => (
                <div
                  key={tool.name}
                  className="flex flex-col justify-between gap-1 rounded-lg border border-line bg-panel-soft px-4 py-3 sm:flex-row sm:items-center sm:gap-4"
                >
                  <span className="font-mono text-xs font-semibold text-ink">
                    {tool.name}
                  </span>
                  <span className="text-xs text-muted">{tool.role}</span>
                </div>
              ))}
            </div>
          </SurfaceCard>
        </Reveal>

        <Reveal delayMs={90}>
          <SurfaceCard className="h-full">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-mint">
              concepts &amp; patterns
            </p>
            <div className="mt-5 space-y-3">
              {genAi.concepts.map((concept) => (
                <div
                  key={concept.name}
                  className="rounded-lg border border-line bg-panel-soft px-4 py-3"
                >
                  <p className="font-mono text-xs font-semibold text-wire">
                    {concept.name}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-muted">
                    {concept.detail}
                  </p>
                </div>
              ))}
            </div>
          </SurfaceCard>
        </Reveal>
      </div>
    </Section>
  );
}
