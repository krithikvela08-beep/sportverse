import { MapPin, Users } from "lucide-react";
import Reveal from "../ui/Reveal.jsx";
import SectionHeading from "../ui/SectionHeading.jsx";
import { STADIUMS } from "../../data/sportsData.js";

export default function Stadiums() {
  return (
    <section id="stadiums" className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <SectionHeading
        eyebrow="Cathedrals of sport"
        title="Stadium Gallery"
        subtitle="The iconic arenas where legends are born and history is made."
      />

      <div className="mt-12 grid auto-rows-[220px] grid-cols-2 gap-4 lg:grid-cols-4">
        {STADIUMS.map((s, i) => (
          <Reveal
            key={s.id}
            delay={i * 0.05}
            className={i === 0 || i === 3 ? "col-span-2 row-span-1" : ""}
          >
            <div className="group relative h-full w-full overflow-hidden rounded-3xl">
              <img
                src={s.image}
                alt={s.name}
                loading="lazy"
                className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <h3 className="font-display text-lg font-bold">{s.name}</h3>
                <div className="mt-1 flex flex-wrap items-center gap-3 text-sm text-white/70">
                  <span className="flex items-center gap-1">
                    <MapPin size={13} /> {s.city}, {s.country}
                  </span>
                  <span className="flex items-center gap-1">
                    <Users size={13} /> {s.capacity}
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
