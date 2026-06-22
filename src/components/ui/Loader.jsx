import { motion } from "framer-motion";

export default function Loader({ label = "Loading SportVerse" }) {
  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink">
      <div className="bg-aurora absolute inset-0 opacity-60" />
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="relative flex flex-col items-center gap-6"
      >
        <div className="relative h-24 w-24">
          <span className="absolute inset-0 rounded-full border-4 border-white/10" />
          <span className="absolute inset-0 rounded-full border-4 border-transparent border-t-electric border-r-neon animate-spinslow" style={{ animationDuration: "1.1s" }} />
          <span className="absolute inset-2 rounded-full border-4 border-transparent border-b-hotpink border-l-emerald2 animate-spinslow" style={{ animationDuration: "1.6s", animationDirection: "reverse" }} />
          <span className="absolute inset-0 flex items-center justify-center text-3xl">🌎</span>
        </div>
        <div className="text-center">
          <p className="font-display text-2xl font-bold gradient-text">SportVerse</p>
          <p className="mt-1 flex items-center gap-1 text-sm text-white/60">
            {label}
            <span className="inline-flex">
              <Dot d={0} />
              <Dot d={0.2} />
              <Dot d={0.4} />
            </span>
          </p>
        </div>
      </motion.div>
    </div>
  );
}

function Dot({ d }) {
  return (
    <motion.span
      animate={{ opacity: [0.2, 1, 0.2] }}
      transition={{ duration: 1.2, repeat: Infinity, delay: d }}
    >
      .
    </motion.span>
  );
}
