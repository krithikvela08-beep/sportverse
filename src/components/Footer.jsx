import { Link } from "react-router-dom";
import { Github, Twitter, Instagram, Youtube } from "lucide-react";
import { SPORT_CATEGORIES } from "../data/sportsData.js";

export default function Footer() {
  return (
    <footer className="relative mt-24 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-2">
              <span className="text-2xl">🌎</span>
              <span className="font-display text-xl font-bold">
                Sport<span className="gradient-text">Verse</span>
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm text-white/55">
              The global sports hub. Explore matches, athletes, teams and events
              from around the world — all in one stunning place.
            </p>
            <div className="mt-5 flex gap-2">
              {[Twitter, Instagram, Youtube, Github].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="glass flex h-10 w-10 items-center justify-center rounded-xl text-white/70 transition hover:-translate-y-0.5 hover:text-white"
                  aria-label="social link"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white/80">
              Sports
            </h4>
            <ul className="mt-4 space-y-2 text-sm text-white/55">
              {SPORT_CATEGORIES.map((s) => (
                <li key={s.id}>
                  <a href="/#features" className="transition hover:text-white">
                    {s.emoji} {s.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white/80">
              Explore
            </h4>
            <ul className="mt-4 space-y-2 text-sm text-white/55">
              {["Live Scores", "World Rankings", "Stadiums", "Upcoming Events", "Fun Facts"].map(
                (l) => (
                  <li key={l}>
                    <a href="/#live" className="transition hover:text-white">
                      {l}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white/80">
              Company
            </h4>
            <ul className="mt-4 space-y-2 text-sm text-white/55">
              {["About", "Careers", "Press", "Privacy", "Terms"].map((l) => (
                <li key={l}>
                  <a href="#" className="transition hover:text-white">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-sm text-white/45 sm:flex-row">
          <p>© {new Date().getFullYear()} SportVerse. Crafted for the love of sport.</p>
          <p>Made with ⚡ — live scores via ESPN, updated in real time.</p>
        </div>
      </div>
    </footer>
  );
}
