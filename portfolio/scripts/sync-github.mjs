import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");

const profile = JSON.parse(
  fs.readFileSync(path.join(rootDir, "content", "profile.json"), "utf8"),
);
const projects = JSON.parse(
  fs.readFileSync(path.join(rootDir, "content", "projects.json"), "utf8"),
);

const username = profile.githubUsername;
const trackedRepoNames = new Set(
  projects.map((p) => (p.repoName || "").toLowerCase()),
);

async function main() {
  const url = `https://api.github.com/users/${username}/repos?sort=updated&per_page=30`;
  const res = await fetch(url, {
    headers: {
      Accept: "application/vnd.github+json",
      "User-Agent": "portfolio-github-sync",
    },
  });

  if (!res.ok) {
    console.error(`GitHub API error: ${res.status} ${res.statusText}`);
    process.exit(1);
  }

  const repos = await res.json();
  const untracked = repos.filter(
    (repo) =>
      !repo.fork &&
      repo.name.toLowerCase() !== username.toLowerCase() &&
      !trackedRepoNames.has(repo.name.toLowerCase()),
  );

  if (process.argv.includes("--json")) {
    console.log(
      JSON.stringify(
        {
          username,
          trackedCount: projects.length,
          untracked: untracked.map((r) => ({
            name: r.name,
            description: r.description,
            language: r.language,
            pushed_at: r.pushed_at,
            html_url: r.html_url,
          })),
        },
        null,
        2,
      ),
    );
    return;
  }

  console.log(`GitHub sync check for @${username}`);
  console.log(`Tracked projects in content/projects.json: ${projects.length}`);

  if (untracked.length === 0) {
    console.log("All major repositories are tracked.");
    return;
  }

  console.log(`\nOther public repositories (${untracked.length}):`);
  for (const repo of untracked) {
    const updated = repo.pushed_at?.slice(0, 10) ?? "unknown";
    console.log(
      `- ${repo.name} (${repo.language ?? "n/a"}, pushed ${updated}) -> ${repo.html_url}`,
    );
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
