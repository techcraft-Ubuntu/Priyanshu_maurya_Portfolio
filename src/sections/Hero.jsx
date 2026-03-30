import profileImg from "../assets/profile.jpg"; // 👈 image path check kar lena

export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-[90vh] flex items-center overflow-hidden bg-black text-white"
    >
      {/* Subtle animated background glow */}
      <div className="absolute inset-0">
        <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-emerald-500/20 blur-3xl animate-pulse" />
        <div className="absolute top-1/3 right-0 h-96 w-96 rounded-full bg-cyan-500/20 blur-3xl animate-pulse delay-700" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-8 w-full grid lg:grid-cols-2 gap-12 items-center">
        
        {/* LEFT CONTENT */}
        <div>
          <span className="inline-block mb-6 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1 text-xs font-medium text-emerald-400">
            Full-Stack Developer | Intern Experience
          </span>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight">
            Building Scalable Web Applications
            <span className="block text-emerald-400">
              with Modern Full-Stack Technologies
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-gray-300 leading-relaxed">
            I’m Priyanshu Maurya, a Full-Stack Developer with hands-on internship
            experience, focused on creating modern, performance-driven web
            applications using React and backend technologies.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="rounded-md bg-emerald-500 px-6 py-3 text-sm font-semibold text-black transition hover:bg-emerald-400"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="rounded-md border border-gray-700 px-6 py-3 text-sm text-white transition hover:border-gray-500"
            >
              Contact Me
            </a>
          </div>
        </div>

        {/* RIGHT PROFILE IMAGE */}
        <div className="hidden lg:flex justify-center">
          <div className="h-72 w-72 rounded-full bg-gradient-to-br from-emerald-500/30 to-cyan-500/30 p-1 ring-1 ring-emerald-500/30">
            <img
              src={profileImg}
              alt="Priyanshu Maurya"
              className="h-full w-full rounded-full object-cover bg-black"
            />
          </div>
        </div>

      </div>
    </section>
  );
}
