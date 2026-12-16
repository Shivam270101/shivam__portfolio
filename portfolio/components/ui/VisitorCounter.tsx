"use client";

import { useEffect, useState } from "react";

const COUNTED_STORAGE_KEY = "portfolio-visitor-counted";

let inFlightRequest: Promise<number | null> | null = null;

async function fetchOrRegisterVisit(): Promise<number | null> {
  let alreadyCounted = false;
  try {
    alreadyCounted = localStorage.getItem(COUNTED_STORAGE_KEY) === "1";
  } catch {
    alreadyCounted = false;
  }

  try {
    const res = await fetch("/api/visits", {
      method: alreadyCounted ? "GET" : "POST",
      cache: "no-store",
    });

    if (!res.ok) return null;
    const data = (await res.json()) as { count?: unknown };

    if (typeof data.count !== "number") return null;

    if (!alreadyCounted) {
      try {
        localStorage.setItem(COUNTED_STORAGE_KEY, "1");
      } catch {
        // Ignore storage quota errors; server cookie still prevents recounting.
      }
    }

    return data.count;
  } catch {
    return null;
  }
}

/** Displays total unique visitors and avoids recounting on page refresh. */
export default function VisitorCounter() {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    let active = true;

    if (!inFlightRequest) {
      inFlightRequest = fetchOrRegisterVisit().finally(() => {
        inFlightRequest = null;
      });
    }

    void inFlightRequest.then((nextCount) => {
      if (active && nextCount !== null) {
        setCount(nextCount);
      }
    });

    return () => {
      active = false;
    };
  }, []);

  return (
    <span
      className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-panel/85 px-3 py-1 font-mono text-[11px] text-muted shadow-2xs"
      title="Unique portfolio visitors"
    >
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-mint" />
      <span>visitors</span>
      <span className="font-semibold tabular-nums text-ink">
        {count !== null ? count.toLocaleString() : "—"}
      </span>
    </span>
  );
}
