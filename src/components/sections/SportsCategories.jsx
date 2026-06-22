import { ArrowUpRight, Users } from "lucide-react";
import TiltCard from "../ui/TiltCard.jsx";
import Reveal from "../ui/Reveal.jsx";
import SectionHeading from "../ui/SectionHeading.jsx";
import { SPORT_CATEGORIES } from "../../data/sportsData.js";

export default function SportsCategories() {
  return (
    <section id="features" className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <SectionHeading
        eyebrow="Explore the universe"
        title="Six worlds. One platform."
        subtitle="Dive into the sports that move billions. Each category is a portal to its own galaxy of action."
      />

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {SPORT_CATEGORIES.map((s, i) => (
          <Reveal key={s.id} delay={i * 0.06}>
            <TiltCard className="group glass h-full p-6">
              <div className="flex items-start justify-between">
                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${s.gradient} text-3xl shadow-lg`}
                >
                  {s.emoji}
                </div>
                <ArrowUpRight className="text-white/40 transition group-hover:text-white" />
              </div>

              <h3 className="mt-5 font-display text-xl font-bold">{s.name}</h3>
              <p className="mt-1 text-sm text-white/55">{s.tagline}</p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {s.leagues.map((l) => (
                  <span key={l} className="chip bg-white/5 text-white/60">
                    {l}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex items-center gap-1.5 text-sm text-white/50">
                <Users size={14} style={{ color: s.accent }} />
                <span className="font-semibold text-white/80">{s.fans}</span> fans worldwide
              </div>

              <div
                className="mt-5 h-1 w-full rounded-full bg-gradient-to-r opacity-70"
                style={{ backgroundImage: `linear-gradient(90deg, ${s.accent}, transparent)` }}
              />
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
