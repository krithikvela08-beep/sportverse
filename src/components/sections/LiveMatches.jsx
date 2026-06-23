import { motion } from "framer-motion";
import { Radio, MapPin } from "lucide-react";
import TiltCard from "../ui/TiltCard.jsx";
import Reveal from "../ui/Reveal.jsx";
import { LIVE_MATCHES, SPORT_CATEGORIES } from "../../data/sportsData.js";

function MatchCard({ m, index }) {
  return (
    <Reveal delay={index * 0.06}>
      <TiltCard className="glass h-full p-5">
        <div className="flex items-center justify-between">
          <span className="chip bg-white/5 text-white/70">
            <span>{m.emoji}</span> {m.league}
          </span>
          <span className="chip bg-hotpink/20 text-hotpink">
            <Radio size={12} className="animate-pulseglow" /> {m.status}
          </span>
        </div>

        <div className="mt-5 space-y-3">
          <Team team={m.home} />
          <div className="flex items-center gap-3">
            <div className="h-px flex-1 bg-white/10" />
            <span className="rounded-lg bg-white/5 px-2 py-0.5 text-xs font-semibold text-emerald2">
              {m.minute}
            </span>
            <div className="h-px flex-1 bg-white/10" />
          </div>
          <Team team={m.away} />
        </div>

        <div className="mt-5 flex items-center gap-1.5 text-xs text-white/45">
          <MapPin size={12} /> {m.venue}
        </div>
      </TiltCard>
    </Reveal>
  );
}

function Team({ team }) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <span className="text-2xl">{team.flag}</span>
        <span className="font-semibold">{team.name}</span>
      </div>
      <span className="font-display text-xl font-bold tabular-nums">{team.score}</span>
    </div>
  );
}

export default function LiveMatches({ activeSport = "all", onSelect }) {
  const activeName =
    activeSport === "all"
      ? null
      : SPORT_CATEGORIES.find((c) => c.id === activeSport)?.name;

  const matches = activeName
    ? LIVE_MATCHES.filter((m) => m.sport === activeName)
    : LIVE_MATCHES;

  const chips = [{ id: "all", name: "All Sports", emoji: "✨" }, ...SPORT_CATEGORIES];

  return (
    <section id="live" className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="chip glass mb-4 text-white/70">
            <span className="h-1.5 w-1.5 rounded-full bg-hotpink animate-pulseglow" /> Featured now
          </span>
          <h2 className="section-title">
            <span className="gradient-text">Match Center</span>
          </h2>
          <p className="mt-3 max-w-xl text-white/60">
            Showcase scoreboards across every sport — sample fixtures, the same every visit.
          </p>
        </div>
        <motion.span
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="chip glass text-emerald2"
        >
          {matches.length} {matches.length === 1 ? "match" : "matches"}
        </motion.span>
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

      {matches.length > 0 ? (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {matches.map((m, i) => (
            <MatchCard key={m.id} m={m} index={i} />
          ))}
        </div>
      ) : (
        <div className="mt-8 glass rounded-2xl p-10 text-center text-white/55">
          No featured matches for this sport right now — check back soon.
        </div>
      )}
    </section>
  );
}
