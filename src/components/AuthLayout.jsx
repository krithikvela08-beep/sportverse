import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { SPORT_CATEGORIES } from "../data/sportsData.js";

export default function AuthLayout({ title, subtitle, children, footer }) {
  return (
    <div className="relative grid min-h-screen lg:grid-cols-2">
      {/* Left showcase panel */}
      <div className="relative hidden overflow-hidden lg:block">
        <div className="bg-aurora absolute inset-0" />
        <div className="absolute inset-0 bg-gradient-to-br from-ink/40 to-ink/80" />
        <div className="relative flex h-full flex-col justify-between p-12">
          <Link to="/" className="flex items-center gap-2">
            <span className="text-3xl">🌎</span>
            <span className="font-display text-2xl font-bold">
              Sport<span className="gradient-text">Verse</span>
            </span>
          </Link>

          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-md font-display text-4xl font-bold leading-tight text-balance"
            >
              The whole world of sport, <span className="gradient-text">in one place.</span>
            </motion.h2>
            <p className="mt-4 max-w-sm text-white/60">
              Join millions exploring live-style scores, rankings, athletes and events
              from every corner of the planet.
            </p>

            <div className="mt-8 flex flex-wrap gap-2">
              {SPORT_CATEGORIES.map((s, i) => (
                <motion.span
                  key={s.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.1 * i }}
                  className="chip glass-strong text-sm text-white/80"
                >
                  {s.emoji} {s.name}
                </motion.span>
              ))}
            </div>
          </div>

          <p className="text-sm text-white/40">
            © {new Date().getFullYear()} SportVerse · Premium global sports hub
          </p>
        </div>
      </div>

      {/* Right form panel */}
      <div className="relative flex items-center justify-center px-5 py-12 sm:px-8">
        <div className="w-full max-w-md">
          <Link to="/" className="mb-8 flex items-center gap-2 lg:hidden">
            <span className="text-2xl">🌎</span>
            <span className="font-display text-xl font-bold">
              Sport<span className="gradient-text">Verse</span>
            </span>
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="font-display text-3xl font-bold">{title}</h1>
            {subtitle && <p className="mt-2 text-white/55">{subtitle}</p>}
            <div className="mt-8">{children}</div>
            {footer && <div className="mt-6 text-center text-sm text-white/55">{footer}</div>}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
