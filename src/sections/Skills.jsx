export function Skills() {
  const skills = [
    {
      category: "Frontend",
      items: ["React", "JavaScript", "HTML5", "CSS3", "Tailwind CSS"],
    },
    {
      category: "Backend",
      items: ["Node.js", "Express.js"],
    },
    {
      category: "Databases",
      items: ["MongoDB"],
    },
    {
      category: "Languages",
      items: ["C++", "Python"],
    },
    {
      category: "Tools & DevOps",
      items: ["Git", "VS Code", "Linux"],
    },
  ];

  return (
    <section
      id="skills"
      className="bg-black text-white py-24 border-t border-gray-800"
    >
      <div className="max-w-7xl mx-auto px-8">
        
        {/* Section Header */}
        <div className="mb-14 max-w-2xl">
          <h2 className="text-3xl sm:text-4xl font-bold">
            My Tech Stack
          </h2>
          <p className="mt-4 text-gray-400">
            A snapshot of the tools and technologies I work with to build modern
            web applications.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((group, index) => (
            <div
              key={index}
              className="rounded-xl border border-gray-800 bg-gray-900/40 p-6"
            >
              <h3 className="text-lg font-semibold mb-4">
                {group.category}
              </h3>

              <div className="flex flex-wrap gap-2">
                {group.items.map((skill, i) => (
                  <span
                    key={i}
                    className="rounded-md bg-gray-800 px-3 py-1 text-sm text-gray-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
