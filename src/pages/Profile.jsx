import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Mail, CalendarDays, LogOut, Shield, Heart } from "lucide-react";
import Navbar, { Avatar } from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import TiltCard from "../components/ui/TiltCard.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { SPORT_CATEGORIES } from "../data/sportsData.js";

export default function Profile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const joined = new Date(user.joined).toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <div className="relative">
      <Navbar />
      <main className="mx-auto max-w-5xl px-4 pt-28 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-[2rem] glass-strong p-8 sm:p-10"
        >
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-neon/25 blur-3xl" />
          <div className="relative flex flex-col items-center gap-5 text-center sm:flex-row sm:text-left">
            <Avatar user={user} size={88} />
            <div>
              <h1 className="font-display text-3xl font-bold">{user.name}</h1>
              <p className="mt-1 flex items-center justify-center gap-2 text-white/60 sm:justify-start">
                <Mail size={15} /> {user.email}
              </p>
              <p className="mt-1 flex items-center justify-center gap-2 text-sm text-white/45 sm:justify-start">
                <CalendarDays size={14} /> Member since {joined}
              </p>
            </div>
          </div>
        </motion.div>

        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <TiltCard className="glass p-6 lg:col-span-2">
            <h2 className="font-display text-lg font-bold">
              <Heart size={18} className="mb-1 mr-2 inline text-hotpink" />
              Your favourite sports
            </h2>
            <p className="mt-1 text-sm text-white/55">
              A taste of everything SportVerse has to offer.
            </p>
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {SPORT_CATEGORIES.map((s) => (
                <div key={s.id} className="glass flex items-center gap-2 rounded-2xl p-3">
                  <span className="text-2xl">{s.emoji}</span>
                  <span className="text-sm font-medium">{s.name}</span>
                </div>
              ))}
            </div>
          </TiltCard>

          <div className="space-y-6">
            <TiltCard className="glass p-6">
              <h2 className="flex items-center gap-2 font-display text-lg font-bold">
                <Shield size={18} className="text-emerald2" /> Account
              </h2>
              <ul className="mt-4 space-y-3 text-sm">
                <li className="flex items-center justify-between">
                  <span className="text-white/55">Plan</span>
                  <span className="chip bg-emerald2/15 text-emerald2">Free</span>
                </li>
                <li className="flex items-center justify-between">
                  <span className="text-white/55">Status</span>
                  <span className="chip bg-electric/15 text-electric">Active</span>
                </li>
                <li className="flex items-center justify-between">
                  <span className="text-white/55">Region</span>
                  <span className="text-white/80">Global 🌎</span>
                </li>
              </ul>
            </TiltCard>

            <button
              onClick={handleLogout}
              className="btn-ghost w-full py-3 text-hotpink hover:bg-hotpink/10"
            >
              <LogOut size={18} /> Log out
            </button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
