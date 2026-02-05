import { Routes, Route } from "react-router-dom";
import Navbar from "./pages/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";

function Routing() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />

        <Route
          path="*"
          element={
            <section className="px-6 py-24">
              <div className="mx-auto max-w-4xl">
                <p className="text-xs uppercase tracking-[0.3em] text-white/60">
                  404
                </p>
                <h1 className="mt-4 font-['Fraunces'] text-4xl text-white">
                  Page Not Found
                </h1>
                <p className="mt-4 text-lg text-white/70">
                  The page you are looking for does not exist. Try going back to
                  the home page.
                </p>
              </div>
            </section>
          }
        />
      </Routes>
    </>
  );
}

export default Routing;
