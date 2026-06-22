import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
      >
        <p className="font-display text-8xl font-bold gradient-text sm:text-9xl">404</p>
        <p className="mt-4 text-2xl font-bold">This page is offside ⚽</p>
        <p className="mt-2 max-w-md text-white/55">
          The page you're looking for has left the pitch. Let's get you back in the game.
        </p>
        <Link to="/" className="btn-primary mt-8 inline-flex">
          <Home size={18} /> Back to home
        </Link>
      </motion.div>
    </div>
  );
}
