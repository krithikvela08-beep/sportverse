import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import Reveal from "../ui/Reveal.jsx";
import SectionHeading from "../ui/SectionHeading.jsx";
import { RANKINGS } from "../../data/sportsData.js";

const trendIcon = {
  up: <TrendingUp size={16} className="text-emerald2" />,
  down: <TrendingDown size={16} className="text-hotpink" />,
  same: <Minus size={16} className="text-white/40" />,
};

export default function Rankings() {
  const max = Math.max(...RANKINGS.map((r) => r.points));
  return (
    <section id="rankings" className="mx-auto max-w-5xl px-4 py-20 sm:px-6">
      <SectionHeading
        eyebrow="Who rules the world"
        title="World Rankings"
        subtitle="The global power index across nations and disciplines."
      />

      <Reveal>
        <div className="glass mt-12 overflow-hidden rounded-3xl">
          {RANKINGS.map((r, i) => (
            <div
              key={r.rank}
              className="group flex items-center gap-4 border-b border-white/5 px-5 py-4 transition hover:bg-white/5 last:border-0"
            >
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-display text-sm font-bold ${
                  i < 3
                    ? "bg-gradient-to-br from-sunset to-hotpink text-white shadow-glow"
                    : "bg-white/5 text-white/60"
                }`}
              >
                {r.rank}
              </span>
              <span className="text-2xl">{r.flag}</span>
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold">{r.name}</p>
                <p className="text-xs text-white/45">{r.sport}</p>
              </div>
              <div className="hidden w-40 sm:block">
                <div className="h-2 overflow-hidden rounded-full bg-white/5">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-electric via-neon to-hotpink"
                    style={{ width: `${(r.points / max) * 100}%` }}
                  />
                </div>
              </div>
              <span className="w-16 text-right font-display font-bold tabular-nums">
                {r.points}
              </span>
              <span className="w-5">{trendIcon[r.trend]}</span>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
