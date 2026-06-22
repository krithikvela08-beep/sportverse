import { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, LogOut, LayoutDashboard, UserRound } from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";

const publicLinks = [
  { to: "/#features", label: "Sports" },
  { to: "/#live", label: "Live" },
  { to: "/#athletes", label: "Athletes" },
  { to: "/#news", label: "News" },
];

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function handleLogout() {
    logout();
    setOpen(false);
    navigate("/");
  }

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "py-2" : "py-4"
      }`}
    >
      <nav
        className={`mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-2xl px-4 py-3 transition-all duration-300 sm:px-6 ${
          scrolled ? "glass-strong shadow-card" : "bg-transparent"
        }`}
        style={{ width: "min(95%, 80rem)" }}
      >
        <Link to="/" className="flex items-center gap-2">
          <span className="text-2xl">🌎</span>
          <span className="font-display text-xl font-bold tracking-tight">
            Sport<span className="gradient-text">Verse</span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {publicLinks.map((l) => (
            <a
              key={l.label}
              href={l.to}
              className="rounded-xl px-4 py-2 text-sm font-medium text-white/70 transition-colors hover:bg-white/5 hover:text-white"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          {user ? (
            <>
              <NavLink to="/dashboard" className="btn-ghost px-4 py-2 text-sm">
                <LayoutDashboard size={16} /> Dashboard
              </NavLink>
              <Link to="/profile" className="flex items-center gap-2 rounded-2xl glass px-2 py-1.5 pr-3 transition hover:bg-white/10">
                <Avatar user={user} />
                <span className="text-sm font-medium">{user.name.split(" ")[0]}</span>
              </Link>
              <button onClick={handleLogout} className="btn-ghost px-3 py-2 text-sm" title="Log out">
                <LogOut size={16} />
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn-ghost px-5 py-2 text-sm">
                Log in
              </Link>
              <Link to="/signup" className="btn-primary px-5 py-2 text-sm">
                Get Started
              </Link>
            </>
          )}
        </div>

        <button
          onClick={() => setOpen((o) => !o)}
          className="btn-ghost p-2 lg:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mx-auto mt-2 max-w-7xl px-4 lg:hidden"
            style={{ width: "min(95%, 80rem)" }}
          >
            <div className="glass-strong flex flex-col gap-1 rounded-2xl p-3 shadow-card">
              {publicLinks.map((l) => (
                <a
                  key={l.label}
                  href={l.to}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-4 py-3 text-sm font-medium text-white/80 hover:bg-white/5"
                >
                  {l.label}
                </a>
              ))}
              <div className="my-1 h-px bg-white/10" />
              {user ? (
                <>
                  <Link to="/dashboard" onClick={() => setOpen(false)} className="flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium hover:bg-white/5">
                    <LayoutDashboard size={16} /> Dashboard
                  </Link>
                  <Link to="/profile" onClick={() => setOpen(false)} className="flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium hover:bg-white/5">
                    <UserRound size={16} /> Profile
                  </Link>
                  <button onClick={handleLogout} className="flex items-center gap-2 rounded-xl px-4 py-3 text-left text-sm font-medium text-hotpink hover:bg-white/5">
                    <LogOut size={16} /> Log out
                  </button>
                </>
              ) : (
                <div className="flex gap-2">
                  <Link to="/login" onClick={() => setOpen(false)} className="btn-ghost flex-1 py-2.5 text-sm">
                    Log in
                  </Link>
                  <Link to="/signup" onClick={() => setOpen(false)} className="btn-primary flex-1 py-2.5 text-sm">
                    Get Started
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

export function Avatar({ user, size = 32 }) {
  return (
    <span
      className="flex items-center justify-center rounded-full font-display text-xs font-bold text-white"
      style={{
        width: size,
        height: size,
        background: `linear-gradient(135deg, #${user.avatarColor}, #9b5cff)`,
        boxShadow: `0 0 18px -4px #${user.avatarColor}`,
      }}
    >
      {user.initials}
    </span>
  );
}
