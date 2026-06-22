import { Trophy, MapPin } from "lucide-react";
import TiltCard from "../ui/TiltCard.jsx";
import Reveal from "../ui/Reveal.jsx";
import SectionHeading from "../ui/SectionHeading.jsx";
import { TEAMS } from "../../data/sportsData.js";

export default function Teams() {
  return (
    <section id="teams" className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <SectionHeading
        eyebrow="Dynasties & dynamos"
        title="Team Profiles"
        subtitle="Storied clubs and franchises with history etched in silverware."
      />

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {TEAMS.map((t, i) => (
          <Reveal key={t.id} delay={i * 0.05}>
            <TiltCard className="glass h-full p-6">
              <div className="flex items-center gap-4">
                <div
                  className="flex h-16 w-16 items-center justify-center rounded-2xl text-3xl"
                  style={{
                    background: `linear-gradient(135deg, ${t.color}33, ${t.color}11)`,
                    boxShadow: `0 0 30px -10px ${t.color}`,
                  }}
                >
                  {t.emoji}
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold">{t.name}</h3>
                  <p className="flex items-center gap-1 text-sm text-white/55">
                    <MapPin size={13} /> {t.flag} {t.city}
                  </p>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="glass rounded-2xl p-3 text-center">
                  <p className="font-display text-2xl font-bold" style={{ color: t.color }}>
                    {t.trophies}
                  </p>
                  <p className="text-xs text-white/50">Trophies</p>
                </div>
                <div className="glass rounded-2xl p-3 text-center">
                  <p className="font-display text-2xl font-bold">{t.founded}</p>
                  <p className="text-xs text-white/50">Founded</p>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-1.5 text-sm text-white/50">
                <Trophy size={14} className="text-sunset" /> {t.sport} powerhouse
              </div>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
