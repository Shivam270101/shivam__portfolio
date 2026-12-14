"use client";

import { useState } from "react";
import Reveal from "@/components/ui/Reveal";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import Tag from "@/components/ui/Tag";
import { getProjectCategories, projects } from "@/lib/content";
import type { AccentTone, ProjectCategory, ProjectItem } from "@/types/portfolio";

const categoryTones: Record<ProjectCategory, AccentTone> = {
  "Java / Spring": "spark",
  "MERN / Next.js": "wire",
  ".NET / C#": "accent",
};

function BlurredSideCard({
  project,
  directionLabel,
  onSelect,
}: {
  project: ProjectItem;
  directionLabel: string;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-label={`Focus ${project.name}`}
      className="group relative flex h-full w-full flex-col justify-between overflow-hidden rounded-xl border border-line bg-panel/75 p-5 text-left transition-all duration-300 scale-[0.94] opacity-55 blur-[3px] hover:scale-[0.97] hover:opacity-85 hover:blur-[1px]"
    >
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-accent/60 via-wire/60 to-spark/60" />

      <div>
        <div className="flex items-center justify-between gap-2 pt-1 font-mono text-[11px] text-muted-dim">
          <span>{project.id}</span>
          <span>{directionLabel}</span>
        </div>

        <h3 className="mt-3 text-lg font-semibold text-ink">{project.name}</h3>
        <p className="mt-1 line-clamp-2 text-xs text-muted">{project.tagline}</p>

        <ul className="mt-4 space-y-1.5">
          {project.points.slice(0, 2).map((point, idx) => (
            <li
              key={idx}
              className="line-clamp-2 text-xs leading-relaxed text-muted-dim"
            >
              • {point}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-5 flex flex-wrap gap-1.5 border-t border-line pt-3">
        {project.stack.slice(0, 4).map((tech) => (
          <Tag key={tech} className="px-2 py-0.5 text-[10px] text-muted">
            {tech}
          </Tag>
        ))}
      </div>
    </button>
  );
}

function ActiveProjectCard({
  project,
  index,
  total,
}: {
  project: ProjectItem;
  index: number;
  total: number;
}) {
  return (
    <article
      key={project.id}
      className="project-focus relative z-20 flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-line-strong bg-panel p-6 shadow-[var(--shadow-hover)] sm:p-8"
    >
      <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-accent via-wire to-spark" />

      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <div className="flex items-center gap-2.5">
            <span className="rounded bg-accent-soft px-2 py-0.5 font-mono text-[11px] font-semibold text-accent">
              {String(index + 1).padStart(2, "0")} /{" "}
              {String(total).padStart(2, "0")}
            </span>
            <span className="font-mono text-[12px] text-muted-dim">
              {project.id}
            </span>
            <Tag tone={categoryTones[project.category]} pill>
              {project.badge}
            </Tag>
          </div>
          <span className="font-mono text-[12px] text-muted-dim">
            {project.period}
          </span>
        </div>

        <h3 className="mt-5 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
          {project.name}
        </h3>
        <p className="mt-1.5 text-sm font-medium text-muted sm:text-base">
          {project.tagline}
        </p>

        <ul className="mt-6 space-y-3">
          {project.points.map((point, idx) => (
            <li
              key={idx}
              className="flex gap-3 text-[14px] leading-relaxed text-muted sm:text-[15px]"
            >
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-wire" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-7 border-t border-line pt-5">
        <div className="flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <Tag key={tech}>{tech}</Tag>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono text-xs text-mint">
            ● active spotlight
          </span>
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md bg-gradient-to-r from-accent to-wire px-4 py-2 font-mono text-xs font-semibold text-white shadow-xs transition-transform hover:-translate-y-0.5"
          >
            <span>view on github</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </article>
  );
}

const categories = getProjectCategories();

export default function Projects() {
  const [activeFilter, setActiveFilter] =
    useState<"All" | ProjectCategory>("All");
  const [activeIndex, setActiveIndex] = useState(0);

  const filtered =
    activeFilter === "All"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  const total = filtered.length;
  const currentIndex = total > 0 ? activeIndex % total : 0;
  const activeProject = filtered[currentIndex];
  const prevIndex = total > 0 ? (currentIndex - 1 + total) % total : 0;
  const nextIndex = total > 0 ? (currentIndex + 1) % total : 0;

  function handleFilterChange(filter: "All" | ProjectCategory) {
    setActiveFilter(filter);
    setActiveIndex(0);
  }

  function step(delta: number) {
    if (total <= 1) return;
    setActiveIndex((prev) => (prev + delta + total) % total);
  }

  return (
    <Section
      id="projects"
      surface="default"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
      }}
    >
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading
          kicker="Modules"
          title="Things I've built"
          description="Step through each project one by one in spotlight view — the active build comes forward in focus while neighboring projects stay blurred in the background."
        />

        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Filter projects by stack"
        >
          {categories.map((filter) => {
            const count =
              filter === "All"
                ? projects.length
                : projects.filter((p) => p.category === filter).length;
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => handleFilterChange(filter)}
                className={`rounded-md border px-3 py-1.5 font-mono text-xs transition-colors ${
                  isActive
                    ? "border-accent bg-accent text-white"
                    : "border-line-strong bg-panel text-muted hover:border-accent hover:text-ink"
                }`}
              >
                {filter} ({count})
              </button>
            );
          })}
        </div>
      </div>

      <Reveal className="mt-12">
        {total === 1 && activeProject && (
          <div className="mx-auto max-w-3xl">
            <ActiveProjectCard project={activeProject} index={0} total={1} />
          </div>
        )}

        {total === 2 && activeProject && (
          <div className="grid items-stretch gap-5 md:grid-cols-[1.55fr_0.9fr]">
            <ActiveProjectCard
              project={activeProject}
              index={currentIndex}
              total={total}
            />
            <div className="hidden md:block">
              <BlurredSideCard
                project={filtered[nextIndex]}
                directionLabel="next →"
                onSelect={() => setActiveIndex(nextIndex)}
              />
            </div>
          </div>
        )}

        {total >= 3 && activeProject && (
          <div className="grid items-stretch gap-4 lg:grid-cols-[0.72fr_1.6fr_0.72fr]">
            <div className="hidden lg:block">
              <BlurredSideCard
                project={filtered[prevIndex]}
                directionLabel="← prev"
                onSelect={() => setActiveIndex(prevIndex)}
              />
            </div>

            <ActiveProjectCard
              project={activeProject}
              index={currentIndex}
              total={total}
            />

            <div className="hidden lg:block">
              <BlurredSideCard
                project={filtered[nextIndex]}
                directionLabel="next →"
                onSelect={() => setActiveIndex(nextIndex)}
              />
            </div>
          </div>
        )}

        {total > 1 && (
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {filtered.map((item, idx) => {
              const isCurrent = idx === currentIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-current={isCurrent ? "true" : undefined}
                  className={`rounded-lg border px-3.5 py-2.5 text-left transition-all duration-300 ${
                    isCurrent
                      ? "border-accent bg-panel shadow-sm scale-100 opacity-100 blur-none"
                      : "border-line bg-panel-soft/70 opacity-60 blur-[1.2px] hover:opacity-95 hover:blur-none hover:border-line-strong"
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-[10px]">
                    <span
                      className={
                        isCurrent
                          ? "font-semibold text-accent"
                          : "text-muted-dim"
                      }
                    >
                      {item.id}
                    </span>
                    <span className="text-muted-dim">
                      {isCurrent ? "active" : "queued"}
                    </span>
                  </div>
                  <p className="mt-1 truncate text-xs font-semibold text-ink">
                    {item.name}
                  </p>
                </button>
              );
            })}
          </div>
        )}
      </Reveal>
    </Section>
  );
}
