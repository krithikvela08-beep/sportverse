import { Radio, MapPin, RefreshCw } from "lucide-react";
import TiltCard from "../ui/TiltCard.jsx";
import Reveal from "../ui/Reveal.jsx";
import { SPORT_CATEGORIES } from "../../data/sportsData.js";
import useLiveScores from "../../hooks/useLiveScores.js";

const STATUS_STYLES = {
  LIVE: "bg-hotpink/20 text-hotpink",
  FINAL: "bg-white/10 text-white/60",
  UPCOMING: "bg-electric/20 text-electric",
};

function MatchCard({ m, index }) {
  return (
    <Reveal delay={index * 0.05}>
      <TiltCard className="glass h-full p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="chip bg-white/5 text-white/70">
            <span>{m.emoji}</span> <span className="truncate">{m.league}</span>
          </span>
          <span className={`chip ${STATUS_STYLES[m.status] || "bg-white/10 text-white/60"}`}>
            {m.status === "LIVE" && <Radio size={12} className="animate-pulseglow" />}
            {m.status}
          </span>
        </div>

        <div className="mt-5 space-y-3">
          <Team team={m.home} />
          <div className="flex items-center gap-3">
            <div className="h-px flex-1 bg-white/10" />
            <span className="rounded-lg bg-white/5 px-2 py-0.5 text-center text-xs font-semibold text-emerald2">
              {m.minute || "—"}
            </span>
            <div className="h-px flex-1 bg-white/10" />
          </div>
          <Team team={m.away} />
        </div>

        <div className="mt-5 flex items-center justify-between text-xs text-white/45">
          <span className="flex items-center gap-1.5 truncate">
            <MapPin size={12} /> {m.venue || "TBD"}
          </span>
          {m.demo && <span className="shrink-0 text-white/30">demo</span>}
        </div>
      </TiltCard>
    </Reveal>
  );
}

function initials(name = "") {
  const p = name.trim().split(/\s+/);
  if (p.length === 1) return p[0].slice(0, 3).toUpperCase();
  return (p[0][0] + p[p.length - 1][0]).toUpperCase();
}

function Team({ team }) {
  return (
    <div className="flex items-center justify-between gap-2">
      <div className="flex min-w-0 items-center gap-3">
        {team.logo ? (
          <img src={team.logo} alt="" className="h-7 w-7 shrink-0 object-contain" loading="lazy" />
        ) : (
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/10 text-[10px] font-bold text-white/80">
            {team.abbrev || initials(team.name)}
          </span>
        )}
        <span className="truncate font-semibold">{team.name}</span>
      </div>
      <span className="shrink-0 font-display text-base font-bold tabular-nums">{team.score}</span>
    </div>
  );
}

function SkeletonCard() {
  return (
    <div className="glass h-44 animate-pulse rounded-2xl p-5">
      <div className="h-4 w-1/2 rounded bg-white/10" />
      <div className="mt-6 h-4 w-3/4 rounded bg-white/10" />
      <div className="mt-4 h-4 w-2/3 rounded bg-white/10" />
    </div>
  );
}

export default function LiveMatches({ activeSport = "all", onSelect }) {
  const { matches, loading, error, updatedAt, refresh } = useLiveScores();

  const activeName =
    activeSport === "all" ? null : SPORT_CATEGORIES.find((c) => c.id === activeSport)?.name;

  const visible = activeName ? matches.filter((m) => m.sport === activeName) : matches;
  const liveCount = matches.filter((m) => m.status === "LIVE").length;
  const chips = [{ id: "all", name: "All Sports", emoji: "✨" }, ...SPORT_CATEGORIES];

  return (
    <section id="live" className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="chip glass mb-4 text-white/70">
            <span className="h-1.5 w-1.5 rounded-full bg-hotpink animate-pulseglow" />
            {liveCount > 0 ? `${liveCount} live now` : "Live scores"}
          </span>
          <h2 className="section-title">
            <span className="gradient-text">Match Center</span>
          </h2>
          <p className="mt-3 max-w-xl text-white/60">
            {error
              ? "Live feed offline — showing sample fixtures."
              : "Real live scores from around the world, auto-updating every 30 seconds."}
          </p>
        </div>
        <button
          onClick={refresh}
          className="chip glass text-emerald2 transition hover:bg-white/10"
          title="Refresh now"
        >
          <RefreshCw size={12} className={loading ? "animate-spin" : ""} />
          {updatedAt
            ? `Updated ${updatedAt.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`
            : "Loading…"}
        </button>
      </div>

      {onSelect && (
        <div className="mt-7 flex flex-wrap gap-2">
          {chips.map((c) => {
            const active = activeSport === c.id;
            return (
              <button
                key={c.id}
                onClick={() => onSelect(c.id)}
                className={`chip transition-all ${
                  active
                    ? "bg-gradient-to-r from-electric to-neon text-white shadow-glow"
                    : "glass text-white/65 hover:text-white"
                }`}
              >
                <span>{c.emoji}</span> {c.name}
              </button>
            );
          })}
        </div>
      )}

      {visible.length > 0 ? (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((m, i) => (
            <MatchCard key={m.id} m={m} index={i} />
          ))}
        </div>
      ) : loading ? (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      ) : (
        <div className="mt-8 glass rounded-2xl p-10 text-center text-white/55">
          <p className="text-2xl">📭</p>
          <p className="mt-2 font-semibold text-white/80">
            No {activeName || "sports"} matches right now
          </p>
          <p className="mt-1 text-sm">
            No live, upcoming or recent games for {activeName || "this sport"} in the last few days.
          </p>
        </div>
      )}
    </section>
  );
}
