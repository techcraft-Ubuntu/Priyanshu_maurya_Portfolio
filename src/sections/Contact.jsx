export function Contact() {
  return (
    <section
   id="contact"
   className="bg-black text-white py-24 border-t border-gray-800 min-h-screen"
   >
      <div className="max-w-7xl mx-auto px-8">
        
        {/* Section Header */}
        <div className="mb-14 max-w-2xl">
          <h2 className="text-3xl sm:text-4xl font-bold">
            Contact
          </h2>
          <p className="mt-4 text-gray-400">
            Feel free to reach out for internship opportunities, collaborations,
            or any interesting discussions around web development.
          </p>
        </div>

        {/* Contact Card */}
        <div className="rounded-xl border border-gray-800 bg-gray-900/40 p-8 max-w-3xl">
          
          {/* Name & Role */}
          <div className="mb-6">
            <h3 className="text-xl font-semibold">
              Priyanshu Maurya
            </h3>
            <p className="mt-1 text-sm text-gray-400">
              Full-Stack Developer (React | Node.js | Express | JavaScript)
            </p>
          </div>

          {/* Contact Details */}
          <div className="space-y-3 text-sm text-gray-300">
            <p>
              <span className="text-gray-400">Email:</span>{" "}
              <a
                href="mailto:priyanshumaurya1690@gmail.com"
                className="text-emerald-400 hover:underline"
              >
                priyanshumaurya1690@gmail.com
              </a>
            </p>

            <p>
              <span className="text-gray-400">Phone:</span>{" "}
              <span>+91 6386233014</span>
            </p>

            <p>
              <span className="text-gray-400">Location:</span>{" "}
              <span>Greater Noida, India</span>
            </p>
          </div>

          {/* Social Links */}
          <div className="mt-8 flex flex-wrap gap-6 text-sm font-medium">
            <a
              href="https://github.com/deb-priyanshu-1617"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-300 hover:text-emerald-400 transition-colors"
            >
              GitHub →
            </a>

            <a
              href="https://linkedin.com/in/priyanshu-maurya-dev"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-300 hover:text-emerald-400 transition-colors"
            >
              LinkedIn →
            </a>

            {/* LeetCode placeholder (no link for now) */}
            <span className="text-gray-500 cursor-not-allowed">
              LeetCode (coming soon)
            </span>
          </div>

        </div>
      </div>
    </section>
  );
}
