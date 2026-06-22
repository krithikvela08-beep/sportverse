import { Calendar, Clock, MapPin, Bell } from "lucide-react";
import TiltCard from "../ui/TiltCard.jsx";
import Reveal from "../ui/Reveal.jsx";
import SectionHeading from "../ui/SectionHeading.jsx";
import { UPCOMING_EVENTS } from "../../data/sportsData.js";

export default function Events() {
  return (
    <section id="events" className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <SectionHeading
        eyebrow="Mark your calendar"
        title="Upcoming Events"
        subtitle="The marquee fixtures the world is waiting for — set your reminders."
      />

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {UPCOMING_EVENTS.map((e, i) => (
          <Reveal key={e.id} delay={i * 0.05}>
            <TiltCard className="group glass h-full p-6">
              <div className="flex items-start justify-between">
                <span className="text-4xl">{e.emoji}</span>
                <span className="chip bg-white/5 text-white/60">{e.sport}</span>
              </div>
              <h3 className="mt-4 font-display text-xl font-bold">{e.title}</h3>
              <div className="mt-4 space-y-2 text-sm text-white/55">
                <p className="flex items-center gap-2">
                  <Calendar size={14} className="text-electric" /> {e.date}
                </p>
                <p className="flex items-center gap-2">
                  <Clock size={14} className="text-neon" /> {e.time}
                </p>
                <p className="flex items-center gap-2">
                  <MapPin size={14} className="text-hotpink" /> {e.venue}, {e.city}
                </p>
              </div>
              <button className="btn-ghost mt-5 w-full py-2.5 text-sm group-hover:bg-white/10">
                <Bell size={15} /> Remind me
              </button>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
