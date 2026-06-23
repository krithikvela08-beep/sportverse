import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Home, Radio, Sparkles, ArrowRight } from "lucide-react";
import Sidebar from "../components/Sidebar.jsx";
import { Avatar } from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import LiveMatches from "../components/sections/LiveMatches.jsx";
import SportOfTheDay from "../components/sections/SportOfTheDay.jsx";
import SportsCategories from "../components/sections/SportsCategories.jsx";
import Athletes from "../components/sections/Athletes.jsx";
import NewsSection from "../components/sections/NewsSection.jsx";
import Rankings from "../components/sections/Rankings.jsx";
import Teams from "../components/sections/Teams.jsx";
import Stadiums from "../components/sections/Stadiums.jsx";
import Events from "../components/sections/Events.jsx";
import FunFacts from "../components/sections/FunFacts.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { LIVE_MATCHES } from "../data/sportsData.js";

const greeting = () => {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 18) return "Good afternoon";
  return "Good evening";
};

export default function Dashboard() {
  const { user } = useAuth();
  const [activeSport, setActiveSport] = useState("all");
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="relative min-h-screen">
      <Sidebar
        activeSport={activeSport}
        onSelect={setActiveSport}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      <div className="lg:pl-72">
        {/* Top bar */}
        <header className="sticky top-0 z-20 px-4 pt-4 sm:px-6">
          <div className="glass-strong flex items-center justify-between gap-3 rounded-2xl px-4 py-3 shadow-card">
            <div className="flex items-center gap-3">
              <Sidebar.MobileButton onOpen={() => setMobileOpen(true)} />
              <Link to="/" className="btn-primary px-4 py-2 text-sm">
                <Home size={16} /> Home
              </Link>
            </div>
            <div className="flex items-center gap-3">
              <span className="chip glass hidden text-emerald2 sm:inline-flex">
                <Radio size={12} className="animate-pulseglow" /> {LIVE_MATCHES.length} featured
              </span>
              <Link to="/profile" className="flex items-center gap-2 rounded-2xl glass px-2 py-1.5 pr-3 transition hover:bg-white/10">
                <Avatar user={user} />
                <span className="hidden text-sm font-medium sm:inline">{user.name.split(" ")[0]}</span>
              </Link>
            </div>
          </div>
        </header>

        <main className="px-4 pb-10 sm:px-6">
          {/* Hero banner */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="relative mt-5 overflow-hidden rounded-[2rem] p-8 sm:p-12"
            style={{
              backgroundImage:
                "linear-gradient(120deg, #2b6bff 0%, #6a3cff 45%, #9b5cff 70%, #ff3d77 110%)",
            }}
          >
            <div className="absolute -right-10 -top-10 h-56 w-56 rounded-full bg-white/20 blur-3xl" />
            <div className="absolute -bottom-16 left-1/3 h-56 w-56 rounded-full bg-black/20 blur-3xl" />
            <div className="relative max-w-2xl">
              <span className="chip bg-white/20 text-white">
                <Sparkles size={13} /> {greeting()}, {user.name.split(" ")[0]}
              </span>
              <h1 className="mt-4 font-display text-4xl font-bold leading-tight sm:text-5xl">
                Your front-row seat to every sport on Earth.
              </h1>
              <p className="mt-3 max-w-xl text-white/85">
                Pick a sport on the left to explore live-style scores, legends, rankings and more —
                all in one breathtaking hub.
              </p>
              <a href="#live" className="btn-ghost mt-6 bg-white/15 text-white hover:bg-white/25">
                Explore matches <ArrowRight size={16} />
              </a>
            </div>
          </motion.section>

          <LiveMatches activeSport={activeSport} onSelect={setActiveSport} />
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
    </div>
  );
}
