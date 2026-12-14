import Reveal from "@/components/ui/Reveal";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import Tag from "@/components/ui/Tag";
import { stack } from "@/lib/content";

export default function StackDiagram() {
  return (
    <Section id="stack" surface="default">
      <SectionHeading
        kicker="System layout"
        title="How the stack is laid out"
        description="Skills organized the way an actual request travels — from the screen someone taps, down through APIs and real-time sockets, into backend rules, databases, and Gen AI workflows."
      />

      <div className="mt-12 flex flex-col">
        {stack.map((layer, i) => (
          <Reveal key={layer.layer} delayMs={i * 70}>
            <div className="grid gap-4 rounded-lg border border-line bg-panel p-5 shadow-2xs transition-colors hover:border-line-strong sm:p-6 md:grid-cols-[240px_1fr] md:items-start md:gap-8">
              <div className="flex items-start gap-3">
                <Tag tone={layer.tone} className="mt-0.5 font-semibold">
                  L{stack.length - i}
                </Tag>
                <div>
                  <h3 className="text-base font-semibold text-ink">
                    {layer.layer}
                  </h3>
                  <p className="font-mono text-[12px] text-muted-dim">
                    {layer.note}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {layer.items.map((item) => (
                  <Tag
                    key={item}
                    className="px-2.5 py-1 text-[12px] transition-colors hover:border-accent hover:text-accent"
                  >
                    {item}
                  </Tag>
                ))}
              </div>
            </div>

            {i < stack.length - 1 && (
              <div className="ml-8 flex h-5 items-center md:ml-[28px]">
                <div className="h-full w-px bg-gradient-to-b from-accent/50 to-wire/50" />
              </div>
            )}
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
