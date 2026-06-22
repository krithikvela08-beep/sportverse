import { useRef, useState } from "react";
import { motion } from "framer-motion";

// A glassmorphism card that tilts in 3D toward the cursor with a glare highlight.
export default function TiltCard({ children, className = "", max = 12, glow = true }) {
  const ref = useRef(null);
  const [transform, setTransform] = useState("");
  const [glare, setGlare] = useState({ x: 50, y: 50, o: 0 });

  function handleMove(e) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - py) * max;
    const ry = (px - 0.5) * max;
    setTransform(`perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) scale(1.02)`);
    setGlare({ x: px * 100, y: py * 100, o: 0.18 });
  }

  function reset() {
    setTransform("perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)");
    setGlare((g) => ({ ...g, o: 0 }));
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={{ transform, transformStyle: "preserve-3d" }}
      className={`relative overflow-hidden rounded-3xl transition-[transform,box-shadow] duration-200 will-change-transform ${
        glow ? "hover:shadow-glow" : ""
      } ${className}`}
    >
      {children}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-200"
        style={{
          opacity: glare.o,
          background: `radial-gradient(220px circle at ${glare.x}% ${glare.y}%, rgba(255,255,255,0.6), transparent 45%)`,
        }}
      />
    </motion.div>
  );
}
