import Reveal from "@/components/ui/Reveal";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import SurfaceCard from "@/components/ui/SurfaceCard";
import Tag from "@/components/ui/Tag";
import { experience } from "@/lib/content";

export default function Experience() {
  return (
    <Section id="experience" surface="tinted">
      <SectionHeading
        kicker="Work log"
        title="Experience"
        description="Roles so far, read like a commit history — newest at the top."
      />

      <div className="mt-12 space-y-10">
        {experience.map((job, index) => (
          <Reveal key={job.company} delayMs={index * 100}>
            <SurfaceCard className="grid gap-6 md:grid-cols-[240px_1fr] md:gap-8">
              <div>
                <Tag tone="accent" className="text-[12px]">
                  {job.period}
                </Tag>
                <h3 className="mt-2.5 text-lg font-semibold text-ink">
                  {job.role}
                </h3>
                <p className="text-sm font-medium text-muted">{job.company}</p>
                <p className="mt-1 font-mono text-[12px] text-muted-dim">
                  {job.location}
                </p>
              </div>

              <ul className="space-y-3.5 border-l border-line-strong pl-6">
                {job.commits.map((commit, idx) => (
                  <li
                    key={idx}
                    className="relative text-[15px] leading-relaxed text-muted"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute -left-[29.5px] top-[7px] h-2.5 w-2.5 rounded-full border-2 border-wire bg-panel"
                    />
                    <span className="font-mono text-[12px] font-medium text-spark">
                      commit&nbsp;
                    </span>
                    <span className="text-ink">{commit}</span>
                  </li>
                ))}
              </ul>
            </SurfaceCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
