import profile from "../../assets/profile.jpg";

function About() {
  return (
    <section className="bg-white/5 px-6 py-20">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-white/60">
            About
          </p>
          <h2 className="mt-4 font-['Fraunces'] text-3xl leading-tight text-white sm:text-4xl">
            Hi, I'm Jonathan, a frontend developer focused on modern web
            experiences.
          </h2>
          <p className="mt-6 text-lg text-white/70">
            I partner with teams to translate product goals into clean, scalable
            interfaces. My work blends thoughtful UX with crisp interaction
            design, so the product feels effortless to use.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {[
              "React",
              "Tailwind CSS",
              "JavaScript",
              "UI Systems",
              "Vite",
              "Git",
            ].map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-cyan-300/40 bg-cyan-300/10 px-4 py-2 text-xs font-semibold text-cyan-100 transition hover:-translate-y-0.5 hover:border-cyan-200/70 hover:bg-cyan-300/20 hover:text-white hover:shadow-[0_0_18px_rgba(34,211,238,0.6)]"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-[0_30px_60px_rgba(0,0,0,0.45)]">
          <div className="mb-6 flex items-center gap-4">
            <img
              src={profile}
              alt="Jonathan Palomar"
              className="h-20 w-20 rounded-2xl border-2 border-white/80 object-cover shadow-[0_18px_30px_rgba(0,0,0,0.4)]"
            />
            <div>
              <div className="text-lg font-semibold text-white">
                Jonathan Palomar
              </div>
              <div className="text-sm text-white/60">
                Frontend Developer - Cabanatuan City, Nueva Ecija, Philippines
              </div>
              <div className="mt-2 inline-flex items-center rounded-full border border-cyan-300/40 bg-cyan-300/15 px-3 py-1 text-xs font-semibold text-cyan-100">
                Available for freelance
              </div>
            </div>
          </div>

          <h3 className="text-lg font-semibold text-white">What I deliver</h3>
          <div className="mt-5 space-y-5">
            {[
              {
                title: "Product UI",
                body:
                  "Polished layouts, clear hierarchy, and consistent visual language.",
              },
              {
                title: "Design Systems",
                body:
                  "Scalable component libraries and documentation that teams can trust.",
              },
              {
                title: "Performance",
                body:
                  "Fast, accessible interfaces that feel great on every device.",
              },
            ].map((item) => (
              <div key={item.title} className="flex gap-3">
                <span className="mt-2 h-3 w-3 flex-none rounded-full bg-fuchsia-400" />
                <div>
                  <strong className="block text-white">{item.title}</strong>
                  <p className="text-white/70">{item.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
