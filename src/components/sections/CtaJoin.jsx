import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Reveal from "../ui/Reveal.jsx";

export default function CtaJoin() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2rem] glass-strong p-10 text-center sm:p-16">
          <div className="absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-neon/30 blur-3xl" />
          <div className="relative">
            <h2 className="mx-auto max-w-2xl font-display text-4xl font-bold sm:text-5xl text-balance">
              Ready to join the <span className="gradient-text">SportVerse</span>?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-white/65">
              Create your free account and unlock the full dashboard — live boards,
              rankings, athletes, events and more. It only takes a few seconds.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link to="/signup" className="btn-primary text-base">
                Create free account <ArrowRight size={18} />
              </Link>
              <Link to="/login" className="btn-ghost text-base">
                I already have an account
              </Link>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
