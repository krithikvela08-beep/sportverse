import { useEffect, useState, useCallback, useRef } from "react";
import { getLiveMatches } from "../data/liveScores.js";
import { LIVE_MATCHES } from "../data/sportsData.js";

const REFRESH_MS = 30000;

// Demo data used if the network/API is unreachable, so the UI is never empty.
const FALLBACK = LIVE_MATCHES.map((m) => ({ ...m, demo: true }));

export default function useLiveScores() {
  const [matches, setMatches] = useState(FALLBACK);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [updatedAt, setUpdatedAt] = useState(null);
  const timer = useRef(null);

  const load = useCallback(async () => {
    try {
      const data = await getLiveMatches();
      setMatches(data.length ? data : FALLBACK);
      setError(false);
    } catch {
      setError(true);
      setMatches(FALLBACK);
    } finally {
      setLoading(false);
      setUpdatedAt(new Date());
    }
  }, []);

  useEffect(() => {
    load();
    timer.current = setInterval(load, REFRESH_MS);
    return () => clearInterval(timer.current);
  }, [load]);

  return { matches, loading, error, updatedAt, refresh: load };
}
