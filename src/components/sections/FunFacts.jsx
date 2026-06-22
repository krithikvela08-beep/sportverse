import TiltCard from "../ui/TiltCard.jsx";
import Reveal from "../ui/Reveal.jsx";
import SectionHeading from "../ui/SectionHeading.jsx";
import { FUN_FACTS, ACHIEVEMENTS } from "../../data/sportsData.js";

export default function FunFacts() {
  return (
    <section id="facts" className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <SectionHeading
        eyebrow="Did you know?"
        title="Fun Facts & Achievements"
        subtitle="Mind-bending records and milestones from across the sporting universe."
      />

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {FUN_FACTS.map((f, i) => (
          <Reveal key={f.id} delay={i * 0.05}>
            <TiltCard className="glass h-full p-6">
              <span className="text-4xl">{f.emoji}</span>
              <h3 className="mt-4 font-display text-lg font-bold">{f.title}</h3>
              <p className="mt-2 text-sm text-white/55">{f.text}</p>
            </TiltCard>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <div className="mt-8 grid gap-4 rounded-3xl glass p-6 sm:grid-cols-2 lg:grid-cols-4">
          {ACHIEVEMENTS.map((a) => (
            <div key={a.id} className="text-center">
              <p className="text-3xl">{a.emoji}</p>
              <p className="mt-2 font-display text-3xl font-bold gradient-text">{a.value}</p>
              <p className="mt-1 text-sm text-white/55">{a.label}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
