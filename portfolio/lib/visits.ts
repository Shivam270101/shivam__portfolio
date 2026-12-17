import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";

const LOCAL_STORE_PATH = path.join(process.cwd(), ".data", "visits-dev.json");
const UUID_V4_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export class VisitorStoreError extends Error {
  status: number;

  constructor(message: string, status = 503) {
    super(message);
    this.name = "VisitorStoreError";
    this.status = status;
  }
}

export interface VisitRecordResult {
  count: number;
  incremented: boolean;
}

interface LocalStoreData {
  totalVisits: number;
  visitors: Record<string, string>;
}

let localWriteQueue: Promise<unknown> = Promise.resolve();

/** Returns the configured deduplication window in hours (default: 24). */
export function getDedupWindowHours(): number {
  const raw = Number.parseInt(process.env.VISIT_DEDUP_HOURS ?? "24", 10);
  if (!Number.isFinite(raw) || raw < 1) return 24;
  return Math.min(raw, 8760);
}

function getSigningSecret(): string {
  const configured =
    process.env.VISITOR_HASH_SECRET ?? process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (configured && configured.trim().length > 0) {
    return configured.trim();
  }
  if (process.env.NODE_ENV !== "production" || process.env.ALLOW_LOCAL_VISITS_STORE === "true") {
    return "local-dev-portfolio-visitor-secret";
  }
  throw new VisitorStoreError("Visitor signing secret is not configured.", 503);
}

function signValue(value: string, secret: string): string {
  return crypto
    .createHmac("sha256", secret)
    .update(value)
    .digest("base64url");
}

/** Issues a signed `<uuid>.<sig>` token for the HTTP-only visitor cookie. */
export function createSignedVisitorToken(): {
  visitorId: string;
  token: string;
} {
  const visitorId = crypto.randomUUID();
  const sig = signValue(visitorId, getSigningSecret());
  return { visitorId, token: `${visitorId}.${sig}` };
}

/** Verifies the signed visitor cookie token and extracts the UUID if valid. */
export function verifySignedVisitorToken(token: string | undefined): string | null {
  if (!token) return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;

  const [visitorId, providedSig] = parts;
  if (!UUID_V4_RE.test(visitorId) || !providedSig) return null;

  const expectedSig = signValue(visitorId, getSigningSecret());
  const providedBuf = Buffer.from(providedSig);
  const expectedBuf = Buffer.from(expectedSig);

  if (providedBuf.length !== expectedBuf.length) return null;
  return crypto.timingSafeEqual(providedBuf, expectedBuf) ? visitorId : null;
}

/** Derives a one-way cryptographic hash of the visitor ID so raw IDs are never stored. */
export function hashVisitorId(visitorId: string): string {
  return crypto
    .createHmac("sha256", getSigningSecret())
    .update(`visitor:${visitorId}`)
    .digest("hex");
}

function getSupabaseConfig() {
  const url = process.env.SUPABASE_URL?.trim();
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (!url || !serviceRoleKey) return null;
  return { url: url.replace(/\/$/, ""), serviceRoleKey };
}

function isLocalStoreAllowed(): boolean {
  if (process.env.VERCEL === "1") return false;
  return (
    process.env.NODE_ENV !== "production" ||
    process.env.ALLOW_LOCAL_VISITS_STORE === "true"
  );
}

async function callSupabaseRpc<T>(
  fnName: string,
  payload: Record<string, unknown>,
  config: { url: string; serviceRoleKey: string },
): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${config.url}/rest/v1/rpc/${fnName}`, {
      method: "POST",
      headers: {
        apikey: config.serviceRoleKey,
        Authorization: `Bearer ${config.serviceRoleKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });
  } catch (error) {
    console.error(`[visits] Supabase RPC "${fnName}" network failure:`, error);
    throw new VisitorStoreError("Unable to reach visitor database.", 503);
  }

  if (!response.ok) {
    const detail = await response.text().catch(() => "");
    console.error(
      `[visits] Supabase RPC "${fnName}" failed (${response.status}): ${detail}`,
    );
    throw new VisitorStoreError("Visitor database request failed.", 503);
  }

  return (await response.json()) as T;
}

async function readLocalStore(): Promise<LocalStoreData> {
  try {
    const raw = await fs.readFile(LOCAL_STORE_PATH, "utf8");
    const parsed = JSON.parse(raw) as Partial<LocalStoreData>;
    const totalVisits =
      typeof parsed.totalVisits === "number" &&
      Number.isFinite(parsed.totalVisits) &&
      parsed.totalVisits >= 0
        ? Math.floor(parsed.totalVisits)
        : 0;
    const visitors =
      parsed.visitors && typeof parsed.visitors === "object"
        ? parsed.visitors
        : {};
    return { totalVisits, visitors };
  } catch (error) {
    const code = (error as NodeJS.ErrnoException)?.code;
    if (code && code !== "ENOENT") {
      throw new VisitorStoreError("Local visitor store unreadable.", 503);
    }
    return { totalVisits: 0, visitors: {} };
  }
}

async function writeLocalStore(data: LocalStoreData): Promise<void> {
  await fs.mkdir(path.dirname(LOCAL_STORE_PATH), { recursive: true });
  const tempPath = `${LOCAL_STORE_PATH}.${process.pid}.${Date.now()}.tmp`;
  await fs.writeFile(tempPath, JSON.stringify(data, null, 2), "utf8");
  await fs.rename(tempPath, LOCAL_STORE_PATH);
}

/** Fetches the current total portfolio visits from persistent storage. */
export async function getPortfolioVisits(): Promise<number> {
  if (process.env.FORCE_VISITS_ERROR === "true") {
    throw new VisitorStoreError("Simulated visitor store failure.", 503);
  }

  const supabase = getSupabaseConfig();
  if (supabase) {
    const result = await callSupabaseRpc<number | string>(
      "get_portfolio_visits",
      {},
      supabase,
    );
    const count = Number(result);
    if (!Number.isFinite(count) || count < 0) {
      throw new VisitorStoreError("Invalid visitor count received.", 502);
    }
    return Math.floor(count);
  }

  if (!isLocalStoreAllowed()) {
    throw new VisitorStoreError("Visitor counter database is not configured.", 503);
  }

  const store = await readLocalStore();
  return store.totalVisits;
}

/** Atomically records a visit if the visitor has not been counted within windowHours. */
export async function recordPortfolioVisit(
  visitorHash: string,
  windowHours: number,
): Promise<VisitRecordResult> {
  if (process.env.FORCE_VISITS_ERROR === "true") {
    throw new VisitorStoreError("Simulated visitor store failure.", 503);
  }

  const supabase = getSupabaseConfig();
  if (supabase) {
    const rows = await callSupabaseRpc<
      Array<{ total_visits: number | string; incremented: boolean }>
    >(
      "record_portfolio_visit",
      {
        p_visitor_hash: visitorHash,
        p_window_hours: windowHours,
      },
      supabase,
    );

    const row = Array.isArray(rows) ? rows[0] : null;
    const count = row ? Number(row.total_visits) : Number.NaN;
    if (!row || !Number.isFinite(count) || count < 0) {
      throw new VisitorStoreError("Invalid visitor update response.", 502);
    }

    return {
      count: Math.floor(count),
      incremented: Boolean(row.incremented),
    };
  }

  if (!isLocalStoreAllowed()) {
    throw new VisitorStoreError("Visitor counter database is not configured.", 503);
  }

  const resultPromise = localWriteQueue.then(async (): Promise<VisitRecordResult> => {
    const store = await readLocalStore();
    const now = Date.now();
    const windowMs = windowHours * 60 * 60 * 1000;
    const lastIso = store.visitors[visitorHash];
    const lastMs = lastIso ? Date.parse(lastIso) : Number.NaN;
    const isWithinWindow =
      Number.isFinite(lastMs) && now - lastMs < windowMs;

    if (isWithinWindow) {
      return { count: store.totalVisits, incremented: false };
    }

    const nextTotal = store.totalVisits + 1;
    store.totalVisits = nextTotal;
    store.visitors[visitorHash] = new Date(now).toISOString();
    await writeLocalStore(store);

    return { count: nextTotal, incremented: true };
  });

  localWriteQueue = resultPromise.catch(() => undefined);
  return resultPromise;
}
