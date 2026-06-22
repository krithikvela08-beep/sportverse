import { useMemo } from "react";

// Fixed, deterministic particles so the background looks identical on every load.
function seededParticles(count) {
  const arr = [];
  let seed = 1337;
  const rand = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
  const palette = ["#2b6bff", "#9b5cff", "#ff3d77", "#ff7a18", "#16e0a3"];
  for (let i = 0; i < count; i += 1) {
    arr.push({
      id: i,
      left: rand() * 100,
      top: rand() * 100,
      size: 2 + rand() * 6,
      color: palette[Math.floor(rand() * palette.length)],
      delay: rand() * 8,
      duration: 8 + rand() * 12,
      opacity: 0.25 + rand() * 0.5,
    });
  }
  return arr;
}

export default function AnimatedBackground({ particleCount = 36 }) {
  const particles = useMemo(() => seededParticles(particleCount), [particleCount]);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Aurora gradient wash */}
      <div className="absolute inset-0 bg-ink" />
      <div className="absolute inset-0 bg-aurora opacity-90" />

      {/* Faint grid */}
      <div
        className="absolute inset-0 opacity-[0.15] bg-grid-faint"
        style={{ backgroundSize: "56px 56px" }}
      />

      {/* Big floating glow blobs */}
      <div className="absolute -top-32 -left-24 h-96 w-96 rounded-full bg-electric/30 blur-3xl animate-float" />
      <div
        className="absolute top-1/3 -right-24 h-[28rem] w-[28rem] rounded-full bg-neon/25 blur-3xl animate-float"
        style={{ animationDelay: "2s" }}
      />
      <div
        className="absolute -bottom-40 left-1/3 h-[26rem] w-[26rem] rounded-full bg-hotpink/20 blur-3xl animate-float"
        style={{ animationDelay: "4s" }}
      />

      {/* Floating particles */}
      {particles.map((p) => (
        <span
          key={p.id}
          className="absolute rounded-full animate-float"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: p.size,
            height: p.size,
            background: p.color,
            opacity: p.opacity,
            boxShadow: `0 0 ${p.size * 3}px ${p.color}`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
          }}
        />
      ))}
    </div>
  );
}
