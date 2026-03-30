export function Projects() {
const projects = [
  {
    title: "NeuroPrep – Frontend",
    description:
      "Frontend application for an AI-based preparation platform, focused on clean UI, responsive design, and smooth user experience.",
    tech: ["React", "JavaScript", "Tailwind"],
    github: "https://github.com/deb-priyanshu-1617/NeuroPrep-frontend",
    live: "https://neuro-prep-frontend.vercel.app",
  },
  {
    title: "NeuroPrep – Backend",
    description:
      "Backend services for NeuroPrep, handling APIs, authentication logic, and core business functionality.",
    tech: ["Node.js", "JavaScript", "Express"],
    github: "https://github.com/deb-priyanshu-1617/NeuroPrep-backend",
    live: "https://neuraprep.onrender.com",
  },
  {
    title: "Typing Tester",
    description:
      "A typing speed tester that measures typing accuracy, speed (WPM), and performance in real time.",
    tech: ["JavaScript", "HTML", "CSS"],
    github: "https://github.com/deb-priyanshu-1617/Typing-Tester",
    live: "https://typing-tester-gules.vercel.app",
  },
  {
    title: "ProEditor",
    description:
      "A lightweight text editor built to improve writing productivity with a clean and distraction-free interface.",
    tech: ["JavaScript", "HTML", "CSS"],
    github: "https://github.com/deb-priyanshu-1617/ProEditor",
    live: null,
  },
];


  return (
    <section
      id="projects"
      className="bg-black text-white py-24 border-t border-gray-800"
    >
      <div className="max-w-7xl mx-auto px-8">
        
        {/* Section Header */}
        <div className="mb-14 max-w-2xl">
          <h2 className="text-3xl sm:text-4xl font-bold">
            Projects
          </h2>
          <p className="mt-4 text-gray-400">
            A selection of projects showcasing my experience in frontend,
            backend, and full-stack development.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid gap-8 sm:grid-cols-2">
          {projects.map((project, index) => (
            <div
              key={index}
              className="rounded-xl border border-gray-800 bg-gray-900/40 p-6 transition hover:border-emerald-500/40"
            >
              <h3 className="text-xl font-semibold">
                {project.title}
              </h3>

              <p className="mt-3 text-sm text-gray-400 leading-relaxed">
                {project.description}
              </p>

              {/* Tech Stack */}
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tech.map((item, i) => (
                  <span
                    key={i}
                    className="rounded-md bg-gray-800 px-2 py-1 text-xs text-gray-300"
                  >
                    {item}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div className="mt-6 flex gap-4">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-emerald-400 hover:underline"
                >
                  GitHub →
                </a>

                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-gray-300 hover:underline"
                  >
                    Live →
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
