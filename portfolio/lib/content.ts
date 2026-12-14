import profileJson from "@/content/profile.json";
import stackJson from "@/content/stack.json";
import experienceJson from "@/content/experience.json";
import projectsJson from "@/content/projects.json";
import genaiJson from "@/content/genai.json";
import educationJson from "@/content/education.json";
import type {
  EducationData,
  ExperienceItem,
  GenAIData,
  ProfileData,
  ProjectCategory,
  ProjectItem,
  StackLayer,
} from "@/types/portfolio";

export const profile: ProfileData = profileJson as ProfileData;
export const stack: StackLayer[] = stackJson as StackLayer[];
export const experience: ExperienceItem[] = experienceJson as ExperienceItem[];
export const projects: ProjectItem[] = projectsJson as ProjectItem[];
export const genAi: GenAIData = genaiJson as GenAIData;

const educationData = educationJson as EducationData;
export const education = educationData.education;
export const achievements = educationData.achievements;

/** Derives unique project filter categories in appearance order from content/projects.json. */
export function getProjectCategories(): Array<"All" | ProjectCategory> {
  const seen = new Set<ProjectCategory>();
  for (const project of projects) {
    seen.add(project.category);
  }
  return ["All", ...Array.from(seen)];
}

/** Formats the entire portfolio as clean Markdown for /llms.txt and AI consumption. */
export function formatPortfolioAsMarkdown(): string {
  const lines: string[] = [
    `# ${profile.name} — ${profile.role}`,
    "",
    `> ${profile.headlineRole} | ${profile.location} | ${profile.availability}`,
    "",
    profile.summary,
    "",
    `- GitHub: ${profile.githubUrl}`,
    `- LinkedIn: ${profile.linkedinUrl}`,
    `- Email: ${profile.email}`,
    "",
    "## Tech Stack",
    ...stack.map((s) => `- **${s.layer}**: ${s.items.join(", ")}`),
    "",
    "## Experience",
    ...experience.flatMap((e) => [
      `### ${e.role} — ${e.company} (${e.period})`,
      ...e.commits.map((c) => `- ${c}`),
      "",
    ]),
    "## Projects",
    ...projects.flatMap((p) => [
      `### ${p.id}: ${p.name} (${p.period})`,
      `${p.tagline} — [${p.repoName}](${p.repoUrl})`,
      `- Stack: ${p.stack.join(", ")}`,
      ...p.points.map((pt) => `- ${pt}`),
      "",
    ]),
    "## Generative AI",
    "### Applications",
    ...genAi.applications.flatMap((a) => [
      `- **${a.title}** (${a.badge}): ${a.description} ([source](${a.repoUrl}))`,
    ]),
    "### Tools & Models",
    ...genAi.tools.map((t) => `- **${t.name}**: ${t.role}`),
    "### Concepts",
    ...genAi.concepts.map((c) => `- **${c.name}**: ${c.detail}`),
    "",
    "## Education & Achievements",
    ...education.map((ed) => `- **${ed.degree}**, ${ed.school} (${ed.period})`),
    ...achievements.map((a) => `- ${a}`),
  ];

  return lines.join("\n");
}
