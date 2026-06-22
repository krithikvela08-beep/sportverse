import { motion } from "framer-motion";
import { Flame, Trophy, Newspaper, CalendarDays, Sparkles } from "lucide-react";
import Navbar, { Avatar } from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import LiveMatches from "../components/sections/LiveMatches.jsx";
import SportsCategories from "../components/sections/SportsCategories.jsx";
import SportOfTheDay from "../components/sections/SportOfTheDay.jsx";
import Athletes from "../components/sections/Athletes.jsx";
import NewsSection from "../components/sections/NewsSection.jsx";
import Rankings from "../components/sections/Rankings.jsx";
import Teams from "../components/sections/Teams.jsx";
import Stadiums from "../components/sections/Stadiums.jsx";
import Events from "../components/sections/Events.jsx";
import FunFacts from "../components/sections/FunFacts.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { LIVE_MATCHES, UPCOMING_EVENTS, NEWS, ATHLETES } from "../data/sportsData.js";

const quickStats = [
  { icon: Flame, label: "Live now", value: LIVE_MATCHES.length, color: "#ff3d77" },
  { icon: Trophy, label: "Athletes", value: `${ATHLETES.length}0+`, color: "#ff7a18" },
  { icon: Newspaper, label: "Top stories", value: NEWS.length, color: "#2b6bff" },
  { icon: CalendarDays, label: "Upcoming", value: UPCOMING_EVENTS.length, color: "#16e0a3" },
];

const greeting = () => {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 18) return "Good afternoon";
  return "Good evening";
};

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <div className="relative">
      <Navbar />
      <main className="pt-28">
        {/* Welcome banner */}
        <section className="mx-auto max-w-7xl px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-[2rem] glass-strong p-7 sm:p-10"
          >
            <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-neon/30 blur-3xl" />
            <div className="absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-electric/20 blur-3xl" />
            <div className="relative flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
              <div className="flex items-center gap-4">
                <Avatar user={user} size={56} />
                <div>
                  <span className="chip glass mb-2 text-white/70">
                    <Sparkles size={13} className="text-sunset" /> {greeting()}
                  </span>
                  <h1 className="font-display text-3xl font-bold sm:text-4xl">
                    Welcome, <span className="gradient-text">{user.name.split(" ")[0]}</span>
                  </h1>
                  <p className="mt-1 text-white/55">Here's what's happening across the SportVerse today.</p>
                </div>
              </div>
            </div>

            <div className="relative mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
              {quickStats.map((s) => (
                <div key={s.label} className="glass flex items-center gap-3 rounded-2xl p-4">
                  <span
                    className="flex h-11 w-11 items-center justify-center rounded-xl"
                    style={{ background: `${s.color}22`, color: s.color }}
                  >
                    <s.icon size={20} />
                  </span>
                  <div>
                    <p className="font-display text-2xl font-bold leading-none">{s.value}</p>
                    <p className="mt-1 text-xs text-white/50">{s.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        <LiveMatches />
        <SportOfTheDay />
        <SportsCategories />
        <Athletes />
        <Rankings />
        <NewsSection />
        <Teams />
        <Stadiums />
        <Events />
        <FunFacts />
      </main>
      <Footer />
    </div>
  );
}
