import Reveal from "@/components/ui/Reveal";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import SurfaceCard from "@/components/ui/SurfaceCard";
import { achievements, education } from "@/lib/content";

export default function Education() {
  return (
    <Section id="education" surface="default">
      <SectionHeading kicker="Records" title="Education & achievements" />

      <div className="mt-12 grid gap-8 md:grid-cols-2">
        <Reveal>
          <SurfaceCard className="h-full">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
              education
            </p>
            <div className="mt-6 space-y-6">
              {education.map((ed) => (
                <div
                  key={ed.school}
                  className="relative border-l-2 border-accent/40 pl-5"
                >
                  <p className="font-mono text-[12px] font-medium text-wire">
                    {ed.period}
                  </p>
                  <h3 className="mt-1 font-semibold text-ink">{ed.school}</h3>
                  <p className="text-sm text-muted">{ed.degree}</p>
                  <p className="mt-1 font-mono text-[12px] text-muted-dim">
                    {ed.location}
                  </p>
                </div>
              ))}
            </div>
          </SurfaceCard>
        </Reveal>

        <Reveal delayMs={100}>
          <SurfaceCard className="h-full">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-spark">
              achievements
            </p>
            <ul className="mt-6 space-y-4">
              {achievements.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 rounded-lg border border-line bg-panel-soft px-4 py-3.5 text-[15px] leading-relaxed text-ink"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-2 w-2 shrink-0 rounded-full bg-mint"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </SurfaceCard>
        </Reveal>
      </div>
    </Section>
  );
}
