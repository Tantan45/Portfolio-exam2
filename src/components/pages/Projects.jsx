const accentClasses = {
  one: "bg-gradient-to-br from-fuchsia-500 to-pink-400",
  two: "bg-gradient-to-br from-cyan-400 to-sky-300",
  three: "bg-gradient-to-br from-lime-400 to-green-300",
};

function Projects() {
  const projects = [
    {
      title: "Portfolio Website",
      description:
        "A bold personal site with storytelling sections and clear project paths.",
      tags: ["React", "Vite", "Responsive"],
      accent: "one",
      link: "https://yourportfolio.com",
    },
    {
      title: "Fintech Dashboard",
      description:
        "Data dense dashboard that balances clarity, motion, and hierarchy.",
      tags: ["UI Systems", "Charts", "Accessibility"],
      accent: "two",
      link: "https://yourdashboard.com",
    },
    {
      title: "Visual Gallery",
      description:
        "Curated gallery layout with premium spacing, grids, and hover states.",
      tags: ["UX", "Grid", "Performance"],
      accent: "three",
      link: "https://yourgallery.com",
    },
  ];

  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs uppercase tracking-[0.3em] text-white/60">
          Projects
        </p>
        <h2 className="mt-4 font-['Fraunces'] text-3xl leading-tight text-white sm:text-4xl">
          Selected work built with modern frontend tools.
        </h2>
        <p className="mt-4 text-lg text-white/70">
          A mix of product interfaces, marketing sites, and system driven UI
          builds designed to ship fast and feel refined.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.title}
              className="flex h-full flex-col gap-4 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_30px_60px_rgba(0,0,0,0.4)]"
            >
              <div
                className={`flex h-36 items-end rounded-2xl p-4 text-xs font-semibold uppercase tracking-[0.2em] text-white ${accentClasses[project.accent]}`}
              >
                {project.title}
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white">
                  {project.title}
                </h3>
                <p className="mt-2 text-white/70">{project.description}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold text-white/80"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <a
                className="mt-auto text-sm font-semibold text-cyan-300 transition hover:text-cyan-200"
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
              >
                View Project
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
