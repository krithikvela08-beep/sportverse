import Reveal from "./Reveal.jsx";

export default function SectionHeading({ eyebrow, title, subtitle, center = true }) {
  return (
    <Reveal>
      <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
        {eyebrow && (
          <span className="chip glass mb-4 text-white/70">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald2 animate-pulseglow" />
            {eyebrow}
          </span>
        )}
        <h2 className="section-title">
          <span className="gradient-text">{title}</span>
        </h2>
        {subtitle && (
          <p className="mt-3 text-base text-white/60 sm:text-lg">{subtitle}</p>
        )}
      </div>
    </Reveal>
  );
}
