import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Play, Sparkles, ArrowRight } from "lucide-react";
import { STATS_BAR, LIVE_MATCHES } from "../../data/sportsData.js";

export default function Hero() {
  const featured = LIVE_MATCHES[0];
  return (
    <section className="relative mx-auto flex min-h-[92vh] max-w-7xl flex-col items-center justify-center px-4 pt-32 pb-16 text-center sm:px-6">
      <motion.span
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="chip glass-strong mb-6 text-sm text-white/80"
      >
        <Sparkles size={14} className="text-sunset" />
        The world's most beautiful sports hub
      </motion.span>

      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="max-w-4xl font-display text-5xl font-bold leading-[1.05] tracking-tight text-balance sm:text-7xl"
      >
        Every sport. Every legend.
        <br />
        <span className="gradient-text">One universe.</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="mt-6 max-w-2xl text-lg text-white/65 text-balance"
      >
        Explore live-style scores, world rankings, iconic athletes, legendary teams and
        epic stadiums — football to esports — in one breathtaking, premium experience.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.3 }}
        className="mt-9 flex flex-col items-center gap-3 sm:flex-row"
      >
        <Link to="/signup" className="btn-primary text-base">
          Enter SportVerse <ArrowRight size={18} />
        </Link>
        <a href="#live" className="btn-ghost text-base">
          <Play size={16} /> See it live
        </a>
      </motion.div>

      {/* Floating featured match card */}
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.45 }}
        className="mt-16 w-full max-w-md"
      >
        <div className="glass-strong animate-float rounded-3xl p-5 shadow-card">
          <div className="flex items-center justify-between text-sm">
            <span className="chip bg-white/5 text-white/70">{featured.emoji} {featured.league}</span>
            <span className="chip bg-hotpink/20 text-hotpink">
              <span className="h-1.5 w-1.5 rounded-full bg-hotpink animate-pulseglow" /> LIVE {featured.minute}
            </span>
          </div>
          <div className="mt-4 flex items-center justify-between">
            <div className="text-center">
              <p className="text-3xl">{featured.home.flag}</p>
              <p className="mt-1 text-sm font-semibold">{featured.home.short}</p>
            </div>
            <p className="font-display text-4xl font-bold tabular-nums">
              {featured.home.score}<span className="mx-2 text-white/30">:</span>{featured.away.score}
            </p>
            <div className="text-center">
              <p className="text-3xl">{featured.away.flag}</p>
              <p className="mt-1 text-sm font-semibold">{featured.away.short}</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Stats bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="mt-14 grid w-full max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4"
      >
        {STATS_BAR.map((s) => (
          <div key={s.label} className="glass rounded-2xl px-4 py-5">
            <p className="font-display text-3xl font-bold gradient-text">{s.value}</p>
            <p className="mt-1 text-xs text-white/55">{s.label}</p>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
