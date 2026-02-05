import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const location = useLocation();

  const linkClass = (path) =>
    [
      "relative rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm font-semibold transition backdrop-blur",
      "after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-0",
      "after:bg-fuchsia-400 after:transition-all after:content-['']",
      location.pathname === path
        ? "text-white after:w-full shadow-[0_0_18px_rgba(34,211,238,0.55)]"
        : "text-white/70 hover:text-white hover:border-white/20 hover:bg-white/10 hover:after:w-full hover:shadow-[0_0_18px_rgba(34,211,238,0.55)]",
    ].join(" ");

  return (
    <nav className="fixed top-4 left-0 right-0 z-50 px-4">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 rounded-full border border-white/10 bg-[#0a0612]/80 px-6 py-3 backdrop-blur">
        <Link to="/" className="flex items-center gap-3">
          <span
            className="h-9 w-9 rounded-xl bg-gradient-to-br from-fuchsia-500 via-cyan-300 to-lime-400 shadow-[0_10px_20px_rgba(255,59,212,0.35)]"
            aria-hidden="true"
          />
          <span className="leading-tight">
            <span className="block text-sm font-semibold">Jonathan Palomar</span>
            <span className="block text-xs text-white/60">
              Frontend Developer
            </span>
          </span>
        </Link>

        <div className="flex flex-wrap items-center gap-6">
          <Link to="/about" className={linkClass("/about")}>
            About
          </Link>
          <Link to="/projects" className={linkClass("/projects")}>
            Projects
          </Link>
          <Link to="/contact" className={linkClass("/contact")}>
            Contact
          </Link>
          <a
            className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur transition hover:border-white/25 hover:bg-white/15 hover:shadow-[0_0_22px_rgba(34,211,238,0.7)]"
            href="#"
          >
            Resume
          </a>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
