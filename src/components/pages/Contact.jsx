function Contact() {
  return (
    <section className="bg-white/5 px-6 py-20">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-2">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-[0_30px_60px_rgba(0,0,0,0.4)]">
          <p className="text-xs uppercase tracking-[0.3em] text-white/60">
            Contact
          </p>
          <h2 className="mt-4 font-['Fraunces'] text-3xl leading-tight text-white sm:text-4xl">
            Let's build something bold together.
          </h2>
          <p className="mt-4 text-lg text-white/70">
            Share a quick summary of your project. I respond within 48 hours
            with next steps and a proposed timeline.
          </p>

          <div className="mt-6 space-y-4">
            <div>
              <div className="text-xs uppercase tracking-[0.3em] text-white/60">
                Email
              </div>
              <a
                className="text-sm font-semibold text-white"
                href="mailto:jonathanpalomar85@gmail.com"
              >
                jonathanpalomar85@gmail.com
              </a>
            </div>
            <div>
              <div className="text-xs uppercase tracking-[0.3em] text-white/60">
                Phone
              </div>
              <a className="text-sm font-semibold text-white" href="tel:+639152486509">
                0915 248 6509
              </a>
            </div>
            <div>
              <div className="text-xs uppercase tracking-[0.3em] text-white/60">
                Location
              </div>
              <span className="text-sm font-semibold text-white">
                Cabanatuan City, Nueva Ecija, Philippines
              </span>
            </div>
            <div>
              <div className="text-xs uppercase tracking-[0.3em] text-white/60">
                Availability
              </div>
              <span className="text-sm font-semibold text-white">
                Open for freelance
              </span>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            {[
              { label: "GitHub", href: "https://github.com/Tantan45" },
              {
                label: "LinkedIn",
                href: "https://www.linkedin.com/in/jonathan-palomar-073229397/",
              },
              { label: "Twitter", href: "https://x.com/Jonatha79545950" },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10"
                target="_blank"
                rel="noopener noreferrer"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>

        <form className="rounded-3xl border border-white/10 bg-[#0b0712]/80 p-8 shadow-[0_30px_60px_rgba(0,0,0,0.4)]">
          <div className="mb-5">
            <label
              htmlFor="name"
              className="text-xs uppercase tracking-[0.3em] text-white/60"
            >
              Name
            </label>
            <input
              type="text"
              id="name"
              placeholder="Your name"
              className="mt-2 w-full rounded-xl border border-white/10 bg-[#0b0712]/80 px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-cyan-400/50"
            />
          </div>

          <div className="mb-5">
            <label
              htmlFor="email"
              className="text-xs uppercase tracking-[0.3em] text-white/60"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              placeholder="you@example.com"
              className="mt-2 w-full rounded-xl border border-white/10 bg-[#0b0712]/80 px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-cyan-400/50"
            />
          </div>

          <div className="mb-6">
            <label
              htmlFor="message"
              className="text-xs uppercase tracking-[0.3em] text-white/60"
            >
              Message
            </label>
            <textarea
              id="message"
              rows="5"
              placeholder="Tell me about your project..."
              className="mt-2 w-full rounded-xl border border-white/10 bg-[#0b0712]/80 px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-cyan-400/50"
            ></textarea>
          </div>

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-fuchsia-500 to-lime-400 px-6 py-3 text-sm font-semibold text-black shadow-[0_0_30px_rgba(255,59,212,0.35)] transition hover:-translate-y-0.5"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contact;
