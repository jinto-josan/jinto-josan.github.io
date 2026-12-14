import fs from "node:fs/promises";
import path from "node:path";

const ORG = "jmjlabs";
const OUT_FILE = path.resolve("src/data/jmjlabs-repos.json");

const PREFIX_MAP = [
  { prefix: "cli-", domain: "CLI & Shell" },
  { prefix: "ast-", domain: "Parsers & Compilers" },
  { prefix: "net-", domain: "Networking & Protocols" },
  { prefix: "db-", domain: "Storage & Infrastructure" },
  { prefix: "infra-", domain: "Storage & Infrastructure" },
  { prefix: "app-", domain: "Web & Applications" },
  { prefix: "game-", domain: "Games & Graphics" },
  { prefix: "sec-", domain: "Security" },
  { prefix: "ai-", domain: "AI & Agents" },
  { prefix: "robo-", domain: "Robotics & Hardware" },
  { prefix: "hw-", domain: "Robotics & Hardware" },
];

const TOPIC_MAP = {
  "robotics": "Robotics & Hardware",
  "embedded": "Robotics & Hardware",
  "iot": "Robotics & Hardware",
  "ai-agents": "AI & Agents",
  "mcp": "AI & Agents",
  "unix-cli": "CLI & Shell",
  "compilers-and-parsers": "Parsers & Compilers",
  "network-programming": "Networking & Protocols",
  "storage-engines": "Storage & Infrastructure",
  "fullstack-web": "Web & Applications",
  "gamedev": "Games & Graphics",
  "cybersecurity": "Security",
};

function resolveDomain(name, topics = []) {
  const lower = name.toLowerCase();
  for (const { prefix, domain } of PREFIX_MAP) {
    if (lower.startsWith(prefix)) return domain;
  }
  for (const t of topics) {
    if (TOPIC_MAP[t]) return TOPIC_MAP[t];
  }
  return "Core & Open Source";
}

function resolveDemoUrl(repo) {
  if (repo.homepage && repo.homepage.trim().startsWith("http")) {
    return repo.homepage.trim();
  }
  if (repo.has_pages) {
    return `https://${ORG}.github.io/${repo.name}/`;
  }
  return null;
}

async function fetchAllPublicRepos() {
  const headers = {
    Accept: "application/vnd.github+json",
    "User-Agent": "jinto-josan-portfolio-sync",
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  const all = [];
  let page = 1;

  while (true) {
    const url = `https://api.github.com/users/${ORG}/repos?type=public&per_page=100&page=${page}&sort=updated`;
    const res = await fetch(url, { headers });

    if (!res.ok) {
      console.warn(`[sync-jmjlabs] GitHub API returned ${res.status}. Keeping fallback JSON.`);
      return null;
    }

    const batch = await res.json();
    if (!Array.isArray(batch) || batch.length === 0) break;

    all.push(...batch);
    if (batch.length < 100) break;
    page += 1;
  }

  return all
    .filter((r) => !r.private && !r.fork && r.name !== ".github" && !r.name.includes("template"))
    .map((r) => ({
      name: r.name,
      description: r.description || "Systems implementation & source repository.",
      htmlUrl: r.html_url,
      demoUrl: resolveDemoUrl(r),
      language: r.language || "Multi",
      topics: r.topics || [],
      stars: r.stargazers_count || 0,
      domain: resolveDomain(r.name, r.topics || []),
      updatedAt: r.pushed_at || r.updated_at,
    }))
    .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
}

async function main() {
  try {
    const repos = await fetchAllPublicRepos();
    if (repos) {
      await fs.mkdir(path.dirname(OUT_FILE), { recursive: true });
      await fs.writeFile(OUT_FILE, JSON.stringify(repos, null, 2) + "\n", "utf8");
      console.log(`[sync-jmjlabs] Synced ${repos.length} public repositories from @${ORG}.`);
    }
  } catch (err) {
    console.warn("[sync-jmjlabs] Offline or rate-limited; using existing jmjlabs-repos.json.", err.message);
  }
}

main();
