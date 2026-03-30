import { useEffect, useState } from "react";
import { Github, Linkedin, Code } from "lucide-react";

const SECTION_IDS = ["hero", "skills", "projects", "experience", "contact"];

export function Navbar() {
  const [activeSection, setActiveSection] = useState("hero");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      let current = "hero";
      SECTION_IDS.forEach((id) => {
        const section = document.getElementById(id);
        if (section) {
          const top = section.getBoundingClientRect().top;
          if (top <= 120) current = id;
        }
      });

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 5
      ) {
        current = "contact";
      }

      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const linkClass = (id) =>
    activeSection === id
      ? "text-emerald-400 font-semibold"
      : "hover:text-emerald-400 transition";

  return (
    <nav
      className={`fixed top-0 z-50 w-full transition-all duration-300
      ${scrolled ? "bg-gray-900/95 backdrop-blur border-b border-gray-800" : "bg-transparent"}
      text-white`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex h-16 items-center justify-between">

          {/* Identity */}
          <div className="flex flex-col leading-tight">
            <span className="text-lg font-semibold">Priyanshu Maurya</span>
            <span className="text-xs text-gray-300">
              Full-Stack Developer 
            </span>
          </div>

          {/* Desktop */}
          <div className="hidden md:flex items-center gap-6 text-sm font-medium">
            <a href="#hero" onClick={() => setOpen(false)} className={linkClass("hero")}>Home</a>
            <a href="#skills" onClick={() => setOpen(false)} className={linkClass("skills")}>Skills</a>
            <a href="#projects" onClick={() => setOpen(false)} className={linkClass("projects")}>Projects</a>
            <a href="#experience" onClick={() => setOpen(false)} className={linkClass("experience")}>Experience</a>
            <a href="#contact" onClick={() => setOpen(false)} className={linkClass("contact")}>Contact</a>

            {/* Icons with tooltip */}
            <div className="flex items-center gap-4">

              <a
                href="https://github.com/deb-priyanshu-1617"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative hover:text-emerald-400"
              >
                <Github size={18} />
                <span className="absolute -bottom-7 left-1/2 -translate-x-1/2 scale-0 group-hover:scale-100 rounded bg-gray-800 px-2 py-1 text-xs">
                  GitHub
                </span>
              </a>

              <a
                href="https://linkedin.com/in/priyanshu-maurya-dev"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative hover:text-emerald-400"
              >
                <Linkedin size={18} />
                <span className="absolute -bottom-7 left-1/2 -translate-x-1/2 scale-0 group-hover:scale-100 rounded bg-gray-800 px-2 py-1 text-xs">
                  LinkedIn
                </span>
              </a>

              <div className="group relative cursor-not-allowed text-gray-500">
                <Code size={18} />
                <span className="absolute -bottom-7 left-1/2 -translate-x-1/2 scale-0 group-hover:scale-100 rounded bg-gray-800 px-2 py-1 text-xs">
                  LeetCode (coming soon)
                </span>
              </div>
            </div>

            {/* Resume */}
            <a
              href="/resume/Priyanshu_Maurya_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md border border-emerald-500 px-4 py-2 text-emerald-400 hover:bg-emerald-500 hover:text-black transition"
            >
              Resume
            </a>
          </div>

          {/* Mobile */}
          <button
            className="md:hidden text-2xl"
            onClick={() => setOpen(!open)}
          >
            {open ? "✕" : "☰"}
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="md:hidden mt-2 rounded-xl border border-gray-800 bg-gray-900/95 backdrop-blur p-4">
            <div className="flex flex-col gap-4 text-sm">
              <a href="#hero" onClick={() => setOpen(false)} className={linkClass("hero")}>Home</a>
              <a href="#skills" onClick={() => setOpen(false)} className={linkClass("skills")}>Skills</a>
              <a href="#projects" onClick={() => setOpen(false)} className={linkClass("projects")}>Projects</a>
              <a href="#experience" onClick={() => setOpen(false)} className={linkClass("experience")}>Experience</a>
              <a href="#contact" onClick={() => setOpen(false)} className={linkClass("contact")}>Contact</a>

              <div className="flex gap-4 pt-2">
                <Github size={18} />
                <Linkedin size={18} />
                <Code size={18} className="text-gray-500" />
              </div>

              <a
                href="/resume/Priyanshu_Maurya_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 rounded-md border border-emerald-500 px-4 py-2 text-center text-emerald-400 hover:bg-emerald-500 hover:text-black"
                onClick={() => setOpen(false)}
              >
                Resume
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
