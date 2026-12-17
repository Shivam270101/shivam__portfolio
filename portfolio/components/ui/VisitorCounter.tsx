"use client";

import { useEffect, useState } from "react";

type CounterState =
  | { status: "loading" }
  | { status: "ready"; count: number }
  | { status: "error" };

let inFlightVisitRequest: Promise<number | null> | null = null;

async function recordAndFetchVisits(): Promise<number | null> {
  try {
    const response = await fetch("/api/visits", {
      method: "POST",
      cache: "no-store",
      credentials: "same-origin",
    });

    if (!response.ok) return null;

    const data = (await response.json()) as { count?: unknown };
    if (
      typeof data.count !== "number" ||
      !Number.isFinite(data.count) ||
      data.count < 0
    ) {
      return null;
    }

    return Math.floor(data.count);
  } catch {
    return null;
  }
}

/**
 * Displays the backend-verified portfolio visit total in the footer.
 * Relies on the server + HTTP-only cookie + DB window rather than localStorage.
 */
export default function VisitorCounter() {
  const [state, setState] = useState<CounterState>({ status: "loading" });

  useEffect(() => {
    let active = true;

    if (!inFlightVisitRequest) {
      inFlightVisitRequest = recordAndFetchVisits().finally(() => {
        inFlightVisitRequest = null;
      });
    }

    void inFlightVisitRequest.then((count) => {
      if (!active) return;
      if (count === null) {
        setState({ status: "error" });
        return;
      }
      setState({ status: "ready", count });
    });

    return () => {
      active = false;
    };
  }, []);

  return (
    <div
      aria-live="polite"
      title={
        state.status === "error"
          ? "Visitor count is temporarily unavailable"
          : "Total unique portfolio visits (24h deduplication window)"
      }
      className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-panel/90 px-3.5 py-1.5 font-mono text-[12px] text-muted shadow-2xs transition-colors"
    >
      <span aria-hidden="true" className="text-[13px] leading-none">
        👁
      </span>
      <span className="text-muted">Total Portfolio Visits:</span>

      {state.status === "loading" && (
        <span
          aria-label="Loading visitor count"
          className="inline-block h-3.5 w-12 animate-pulse rounded bg-line-strong"
        />
      )}

      {state.status === "ready" && (
        <span className="font-semibold tabular-nums text-ink transition-opacity duration-300">
          {state.count.toLocaleString()}
        </span>
      )}

      {state.status === "error" && (
        <span className="font-medium text-muted-dim">Unavailable</span>
      )}
    </div>
  );
}
