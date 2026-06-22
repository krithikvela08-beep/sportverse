import { Star, Trophy } from "lucide-react";
import TiltCard from "../ui/TiltCard.jsx";
import Reveal from "../ui/Reveal.jsx";
import SectionHeading from "../ui/SectionHeading.jsx";
import { ATHLETES } from "../../data/sportsData.js";

export default function Athletes({ limit }) {
  const list = limit ? ATHLETES.slice(0, limit) : ATHLETES;
  return (
    <section id="athletes" className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <SectionHeading
        eyebrow="Legends of the game"
        title="Featured Athletes"
        subtitle="The icons rewriting history across the globe — handpicked superstars from every discipline."
      />

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {list.map((a, i) => (
          <Reveal key={a.id} delay={i * 0.05}>
            <TiltCard className="group glass h-full overflow-hidden">
              <div className="relative h-56 overflow-hidden">
                <img
                  src={a.image}
                  alt={a.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
                <span className="absolute left-3 top-3 chip glass-strong text-white/90">
                  {a.emoji} {a.sport}
                </span>
                <span className="absolute right-3 top-3 flex items-center gap-1 rounded-xl bg-electric/80 px-2 py-1 text-xs font-bold backdrop-blur">
                  <Star size={12} className="fill-white" /> {a.rating}
                </span>
                <div className="absolute bottom-3 left-3">
                  <h3 className="font-display text-lg font-bold">{a.name}</h3>
                  <p className="text-sm text-white/70">
                    {a.flag} {a.country} · {a.role}
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-between p-4">
                <span className="flex items-center gap-1.5 text-sm text-white/60">
                  <Trophy size={14} className="text-sunset" /> {a.titles} titles
                </span>
                <span className="chip bg-emerald2/15 text-emerald2">Top form</span>
              </div>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
