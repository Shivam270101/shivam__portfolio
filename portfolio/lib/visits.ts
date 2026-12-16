import fs from "node:fs/promises";
import path from "node:path";

const STORE_PATH = path.join(process.cwd(), ".data", "visits.json");
const KV_KEY = "portfolio:unique_visits";

declare global {
  var __portfolioVisitCount: number | undefined;
}

let writeQueue: Promise<unknown> = Promise.resolve();

function getKvConfig() {
  const url =
    process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
  const token =
    process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;
  return url && token ? { url: url.replace(/\/$/, ""), token } : null;
}

async function readLocalCount(): Promise<number> {
  try {
    const raw = await fs.readFile(STORE_PATH, "utf8");
    const parsed = JSON.parse(raw) as { count?: unknown };
    if (typeof parsed.count === "number" && Number.isFinite(parsed.count)) {
      globalThis.__portfolioVisitCount = parsed.count;
      return parsed.count;
    }
  } catch {
    // File does not exist yet or filesystem is read-only.
  }
  return globalThis.__portfolioVisitCount ?? 0;
}

async function writeLocalCount(nextCount: number): Promise<number> {
  globalThis.__portfolioVisitCount = nextCount;
  try {
    await fs.mkdir(path.dirname(STORE_PATH), { recursive: true });
    await fs.writeFile(
      STORE_PATH,
      JSON.stringify({ count: nextCount, updatedAt: new Date().toISOString() }),
      "utf8",
    );
  } catch {
    // Ignore write errors on read-only serverless filesystems; keep in-memory count.
  }
  return nextCount;
}

/** Reads the current portfolio visitor count without modifying it. */
export async function getVisitorCount(): Promise<number> {
  const kv = getKvConfig();
  if (kv) {
    try {
      const res = await fetch(`${kv.url}/get/${KV_KEY}`, {
        headers: { Authorization: `Bearer ${kv.token}` },
        cache: "no-store",
      });
      if (res.ok) {
        const data = (await res.json()) as { result?: string | number | null };
        const value = Number(data.result ?? 0);
        if (Number.isFinite(value)) return value;
      }
    } catch {
      // Fall through to local store if KV is unreachable.
    }
  }

  return readLocalCount();
}

/** Increments the portfolio visitor count atomically and returns the new total. */
export async function incrementVisitorCount(): Promise<number> {
  const kv = getKvConfig();
  if (kv) {
    try {
      const res = await fetch(`${kv.url}/incr/${KV_KEY}`, {
        method: "POST",
        headers: { Authorization: `Bearer ${kv.token}` },
        cache: "no-store",
      });
      if (res.ok) {
        const data = (await res.json()) as { result?: string | number | null };
        const value = Number(data.result);
        if (Number.isFinite(value)) return value;
      }
    } catch {
      // Fall through to local store if KV is unreachable.
    }
  }

  const next = writeQueue.then(async () => {
    const current = await readLocalCount();
    return writeLocalCount(current + 1);
  });
  writeQueue = next.catch(() => undefined);
  return next;
}
