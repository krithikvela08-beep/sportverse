import { Sparkles } from "lucide-react";
import Reveal from "../ui/Reveal.jsx";
import { SPORT_OF_THE_DAY as S } from "../../data/sportsData.js";

export default function SportOfTheDay() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2rem] glass-strong">
          <img
            src={S.image}
            alt={S.name}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/40" />

          <div className="relative grid gap-8 p-8 sm:p-12 lg:grid-cols-2 lg:items-center">
            <div>
              <span className="chip glass mb-4 text-sunset">
                <Sparkles size={14} /> Sport of the Day
              </span>
              <h2 className="font-display text-4xl font-bold sm:text-5xl">
                <span className="gradient-text">{S.title}</span>
              </h2>
              <p className="mt-4 max-w-lg text-white/65">{S.blurb}</p>

              <div className="mt-8 grid grid-cols-3 gap-4">
                {[S.stat1, S.stat2, S.stat3].map((st) => (
                  <div key={st.label} className="glass rounded-2xl p-4 text-center">
                    <p className="font-display text-2xl font-bold gradient-text">{st.value}</p>
                    <p className="mt-1 text-xs text-white/55">{st.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-center">
              <div className="relative">
                <div className="absolute inset-0 animate-pulseglow rounded-full bg-electric/30 blur-3xl" />
                <span className="relative block text-[10rem] leading-none animate-float">
                  {S.emoji}
                </span>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
