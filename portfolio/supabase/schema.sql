-- ============================================================================
-- Portfolio Visitor Counter Schema (Supabase / PostgreSQL)
-- Run this once in the Supabase SQL Editor before deploying to Vercel.
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.portfolio_metrics (
  id TEXT PRIMARY KEY,
  total_visits BIGINT NOT NULL DEFAULT 0 CHECK (total_visits >= 0),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

INSERT INTO public.portfolio_metrics (id, total_visits)
VALUES ('global', 0)
ON CONFLICT (id) DO NOTHING;

CREATE TABLE IF NOT EXISTS public.portfolio_visitors (
  visitor_hash TEXT PRIMARY KEY,
  last_visited_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  visit_count INTEGER NOT NULL DEFAULT 1 CHECK (visit_count >= 1)
);

CREATE INDEX IF NOT EXISTS idx_portfolio_visitors_last_visited_at
  ON public.portfolio_visitors (last_visited_at);

-- Lock down tables: accessible only via server-side service_role credentials.
ALTER TABLE public.portfolio_metrics ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.portfolio_visitors ENABLE ROW LEVEL SECURITY;

-- Read current total visits without modifying state.
CREATE OR REPLACE FUNCTION public.get_portfolio_visits()
RETURNS BIGINT
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT COALESCE(
    (SELECT total_visits FROM public.portfolio_metrics WHERE id = 'global'),
    0::BIGINT
  );
$$;

-- Atomically deduplicate a visitor within p_window_hours and increment total_visits.
CREATE OR REPLACE FUNCTION public.record_portfolio_visit(
  p_visitor_hash TEXT,
  p_window_hours INTEGER DEFAULT 24
)
RETURNS TABLE (
  total_visits BIGINT,
  incremented BOOLEAN
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_last_visited TIMESTAMPTZ;
  v_window_hours INTEGER := GREATEST(COALESCE(p_window_hours, 24), 1);
  v_total BIGINT;
  v_incremented BOOLEAN := FALSE;
BEGIN
  IF p_visitor_hash IS NULL OR length(trim(p_visitor_hash)) < 16 THEN
    RAISE EXCEPTION 'Invalid visitor hash';
  END IF;

  -- Serialize concurrent requests from the exact same visitor identifier.
  PERFORM pg_advisory_xact_lock(hashtext(p_visitor_hash));

  SELECT pv.last_visited_at
  INTO v_last_visited
  FROM public.portfolio_visitors AS pv
  WHERE pv.visitor_hash = p_visitor_hash;

  IF v_last_visited IS NULL
     OR v_last_visited <= NOW() - make_interval(hours => v_window_hours) THEN
    INSERT INTO public.portfolio_visitors (visitor_hash, last_visited_at, visit_count)
    VALUES (p_visitor_hash, NOW(), 1)
    ON CONFLICT (visitor_hash) DO UPDATE
    SET last_visited_at = NOW(),
        visit_count = public.portfolio_visitors.visit_count + 1;

    INSERT INTO public.portfolio_metrics (id, total_visits, updated_at)
    VALUES ('global', 1, NOW())
    ON CONFLICT (id) DO UPDATE
    SET total_visits = public.portfolio_metrics.total_visits + 1,
        updated_at = NOW()
    RETURNING public.portfolio_metrics.total_visits INTO v_total;

    v_incremented := TRUE;
  ELSE
    SELECT COALESCE(pm.total_visits, 0::BIGINT)
    INTO v_total
    FROM public.portfolio_metrics AS pm
    WHERE pm.id = 'global';

    v_total := COALESCE(v_total, 0::BIGINT);
  END IF;

  RETURN QUERY SELECT v_total, v_incremented;
END;
$$;

REVOKE ALL ON FUNCTION public.get_portfolio_visits() FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.record_portfolio_visit(TEXT, INTEGER) FROM PUBLIC, anon, authenticated;

GRANT EXECUTE ON FUNCTION public.get_portfolio_visits() TO service_role;
GRANT EXECUTE ON FUNCTION public.record_portfolio_visit(TEXT, INTEGER) TO service_role;
