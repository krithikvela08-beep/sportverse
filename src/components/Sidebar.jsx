import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { LayoutGrid, LogOut, X } from "lucide-react";
import { Avatar } from "./Navbar.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { SPORT_CATEGORIES } from "../data/sportsData.js";

function SidebarContent({ activeSport, onSelect, onClose }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/");
  }

  const items = [{ id: "all", name: "All Sports", emoji: "✨" }, ...SPORT_CATEGORIES];

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between px-2 pb-6">
        <Link to="/" className="flex items-center gap-2">
          <span className="text-2xl">🌎</span>
          <span className="font-display text-xl font-bold tracking-tight">
            Sport<span className="gradient-text">Verse</span>
          </span>
        </Link>
        {onClose && (
          <button onClick={onClose} className="btn-ghost p-2 lg:hidden" aria-label="Close menu">
            <X size={18} />
          </button>
        )}
      </div>

      <p className="px-3 pb-2 text-xs font-semibold uppercase tracking-widest text-white/40">
        Sports
      </p>

      <nav className="flex-1 space-y-1 overflow-y-auto pr-1">
        {items.map((s) => {
          const active = activeSport === s.id;
          return (
            <button
              key={s.id}
              onClick={() => {
                onSelect(s.id);
                onClose?.();
              }}
              className={`flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left text-sm font-medium transition-all ${
                active
                  ? "glass-strong text-white shadow-card"
                  : "text-white/60 hover:bg-white/5 hover:text-white"
              }`}
            >
              <span className="text-lg">{s.emoji}</span>
              {s.name}
              {active && (
                <motion.span
                  layoutId="sidebar-active-dot"
                  className="ml-auto h-1.5 w-1.5 rounded-full bg-emerald2"
                />
              )}
            </button>
          );
        })}
      </nav>

      <div className="mt-4 space-y-2 border-t border-white/10 pt-4">
        <Link
          to="/profile"
          onClick={onClose}
          className="flex items-center gap-3 rounded-2xl glass px-3 py-2.5 transition hover:bg-white/10"
        >
          <Avatar user={user} size={36} />
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">{user.name}</p>
            <p className="truncate text-xs text-white/45">View profile</p>
          </div>
        </Link>
        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left text-sm font-medium text-hotpink transition hover:bg-hotpink/10"
        >
          <LogOut size={18} /> Log out
        </button>
      </div>
    </div>
  );
}

function Sidebar({ activeSport, onSelect, mobileOpen, setMobileOpen }) {
  return (
    <>
      <aside className="fixed left-0 top-0 z-30 hidden h-screen w-72 flex-col p-4 lg:flex">
        <div className="glass-strong h-full rounded-[2rem] p-4 shadow-card">
          <SidebarContent activeSport={activeSport} onSelect={onSelect} />
        </div>
      </aside>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ x: -320 }}
              animate={{ x: 0 }}
              exit={{ x: -320 }}
              transition={{ type: "spring", damping: 26, stiffness: 240 }}
              className="fixed left-0 top-0 z-50 h-screen w-72 p-4 lg:hidden"
            >
              <div className="glass-strong h-full rounded-[2rem] p-4 shadow-card">
                <SidebarContent
                  activeSport={activeSport}
                  onSelect={onSelect}
                  onClose={() => setMobileOpen(false)}
                />
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

Sidebar.MobileButton = function MobileButton({ onOpen }) {
  return (
    <button
      onClick={onOpen}
      className="btn-ghost p-2 lg:hidden"
      aria-label="Open sports menu"
    >
      <LayoutGrid size={18} />
    </button>
  );
};

export default Sidebar;
