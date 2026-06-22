import { Clock, ArrowRight } from "lucide-react";
import TiltCard from "../ui/TiltCard.jsx";
import Reveal from "../ui/Reveal.jsx";
import SectionHeading from "../ui/SectionHeading.jsx";
import { NEWS } from "../../data/sportsData.js";

export default function NewsSection({ limit }) {
  const list = limit ? NEWS.slice(0, limit) : NEWS;
  return (
    <section id="news" className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <SectionHeading
        eyebrow="Trending worldwide"
        title="Global Sports News"
        subtitle="The biggest stories shaking the sporting world — fixed headlines, curated for you."
      />

      <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {list.map((n, i) => (
          <Reveal key={n.id} delay={i * 0.05}>
            <TiltCard className="group glass flex h-full flex-col overflow-hidden">
              <div className="relative h-44 overflow-hidden">
                <img
                  src={n.image}
                  alt={n.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/90 to-transparent" />
                <span className="absolute left-3 top-3 chip glass-strong text-white/90">
                  {n.emoji} {n.category}
                </span>
                <span className="absolute right-3 top-3 chip bg-neon/30 text-white">
                  {n.tag}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-lg font-bold leading-snug text-balance">
                  {n.title}
                </h3>
                <p className="mt-2 flex-1 text-sm text-white/55">{n.excerpt}</p>
                <div className="mt-4 flex items-center justify-between text-xs text-white/45">
                  <span>By {n.author}</span>
                  <span className="flex items-center gap-1">
                    <Clock size={12} /> {n.readTime}
                  </span>
                </div>
                <button className="mt-4 flex items-center gap-1 text-sm font-semibold text-electric transition group-hover:gap-2">
                  Read story <ArrowRight size={15} />
                </button>
              </div>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
