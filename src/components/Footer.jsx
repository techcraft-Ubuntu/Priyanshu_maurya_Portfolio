import { Github, Linkedin, Code } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-gray-800 bg-black text-gray-400">
      <div className="max-w-7xl mx-auto px-8 py-10">

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">

          <div>
            <p className="text-white font-semibold">Priyanshu Maurya</p>
            <p className="text-sm">Full-Stack Developer</p>
          </div>

          <div className="flex items-center gap-5">
            <a href="https://github.com/deb-priyanshu-1617" target="_blank">
              <Github size={18} className="hover:text-emerald-400" />
            </a>
            <a href="https://linkedin.com/in/priyanshu-maurya-dev" target="_blank">
              <Linkedin size={18} className="hover:text-emerald-400" />
            </a>
            <Code size={18} className="text-gray-500" />
          </div>
        </div>

        <div className="mt-8 text-center text-xs text-gray-500">
          © {new Date().getFullYear()} Priyanshu Maurya. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
