import { Link } from "react-router-dom";
import profile from "../assets/profile.jpg";

function Hero() {
  return (
    <section className="relative overflow-hidden px-6 pb-20 pt-32">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-white/60">
            Portfolio 2026
          </p>
          <h1 className="mt-4 font-['Fraunces'] text-4xl leading-tight text-white sm:text-5xl lg:text-6xl">
            Designing crisp product interfaces with code and care.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-white/70">
            I build responsive, accessible, and performance focused web
            experiences that feel polished from the first click to the last.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/projects"
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-fuchsia-500 to-lime-400 px-6 py-3 text-sm font-semibold text-black shadow-[0_0_30px_rgba(255,59,212,0.35)] transition hover:-translate-y-0.5"
            >
              View Projects
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Start a Project
            </Link>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            {["Product UI", "Design Systems", "Accessibility"].map((item) => (
              <span
                key={item}
                className="rounded-full border border-cyan-300/40 bg-cyan-300/10 px-4 py-2 text-xs font-semibold text-cyan-100"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="relative flex justify-center">
          <div className="absolute h-72 w-72 rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(255,59,212,0.5),rgba(0,245,255,0.35),transparent_70%)] blur-2xl" />
          <img
            src={profile}
            alt="Profile portrait"
            className="relative z-10 h-72 w-72 rounded-full border-4 border-white/80 object-cover shadow-[0_25px_60px_rgba(0,0,0,0.45)]"
          />
          <div className="absolute -bottom-4 right-10 rounded-full border border-white/20 bg-[#0a0612]/80 px-4 py-2 text-xs font-semibold text-white shadow-[0_20px_40px_rgba(0,0,0,0.45)]">
            Available for freelance
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
