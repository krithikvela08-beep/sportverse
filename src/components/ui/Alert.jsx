import { AlertCircle, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

export default function Alert({ type = "error", children }) {
  if (!children) return null;
  const ok = type === "success";
  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex items-center gap-2 rounded-2xl border px-4 py-3 text-sm ${
        ok
          ? "border-emerald2/30 bg-emerald2/10 text-emerald2"
          : "border-hotpink/30 bg-hotpink/10 text-hotpink"
      }`}
    >
      {ok ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
      <span>{children}</span>
    </motion.div>
  );
}
