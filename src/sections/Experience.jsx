export function Experience() {
  const experiences = [
    {
      role: "Frontend Developer Intern",
      company: "Fuse-Market",
      duration: "Dec 22, 2025 – Jan 22, 2026",
      points: [
        "Worked on building and improving frontend components using React and JavaScript.",
        "Implemented responsive UI features and ensured cross-browser compatibility.",
        "Collaborated with the team to integrate frontend components with existing APIs.",
        "Followed real-world development practices including version control and code reviews.",
      ],
      tech: ["React", "JavaScript", "HTML", "CSS", "Git"],
    },
  ];

  return (
    <section
      id="experience"
      className="bg-black text-white py-24 border-t border-gray-800"
    >
      <div className="max-w-7xl mx-auto px-8">
        
        {/* Section Header */}
        <div className="mb-14 max-w-2xl">
          <h2 className="text-3xl sm:text-4xl font-bold">
            Experience
          </h2>
          <p className="mt-4 text-gray-400">
            Frontend internship experience working with modern JavaScript
            frameworks in a professional environment.
          </p>
        </div>

        {/* Experience Card */}
        <div className="rounded-xl border border-gray-800 bg-gray-900/40 p-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-xl font-semibold">
                Frontend Developer Intern
              </h3>
              <p className="mt-1 text-sm text-gray-400">
                Fuse-Market
              </p>
            </div>

            <span className="mt-3 sm:mt-0 text-sm text-gray-500">
              Dec 2025 – Jan 2026
            </span>
          </div>

          {/* Work Points */}
          <ul className="mt-5 list-disc list-inside space-y-2 text-sm text-gray-300">
            {experiences[0].points.map((point, i) => (
              <li key={i}>{point}</li>
            ))}
          </ul>

          {/* Tech Stack */}
          <div className="mt-5 flex flex-wrap gap-2">
            {experiences[0].tech.map((item, i) => (
              <span
                key={i}
                className="rounded-md bg-gray-800 px-2 py-1 text-xs text-gray-300"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
