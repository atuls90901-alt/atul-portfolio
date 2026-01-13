import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa"
import { Link } from "react-scroll"

export default function Footer() {
  return (
    <footer className="mt-32 border-t border-white/10 bg-black/40 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12 text-center md:text-left">

        {/* Branding */}
        <div>
          <h2 className="text-2xl font-bold text-blue-400">Atul Chaudhary</h2>
          <p className="text-gray-400 mt-4 text-sm md:text-base">
            Full Stack Developer crafting futuristic web experiences with MERN stack and modern UI.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Quick Links</h3>

          <div className="grid grid-cols-2 gap-x-6 text-sm">
            <ul className="space-y-2 text-gray-400">
              <li><Link to="hero" smooth duration={500} className="cursor-pointer hover:text-blue-400 transition">Home</Link></li>
              <li><Link to="about" smooth duration={500} className="cursor-pointer hover:text-blue-400 transition">About</Link></li>
              <li><Link to="projects" smooth duration={500} className="cursor-pointer hover:text-blue-400 transition">Projects</Link></li>
            </ul>

            <ul className="space-y-2 text-gray-400">
              <li><Link to="skills" smooth duration={500} className="cursor-pointer hover:text-blue-400 transition">Skills</Link></li>
              <li><Link to="contact" smooth duration={500} className="cursor-pointer hover:text-blue-400 transition">Contact</Link></li>
            </ul>
          </div>
        </div>

        {/* Social */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Connect</h3>
          <div className="flex justify-center md:justify-start gap-6 text-2xl">

            <a
              href="https://github.com/atuls90901-alt"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-400 transition"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/atul-c-275510108"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-400 transition"
            >
              <FaLinkedin />
            </a>

            <a
              href="mailto:atuls9091@gmail.com"
              className="hover:text-blue-400 transition"
            >
              <FaEnvelope />
            </a>

          </div>
        </div>

      </div>

      <div className="text-center text-gray-500 border-t border-white/10 py-6 text-sm">
        © {new Date().getFullYear()} Atul Chaudhary. All rights reserved.
      </div>
    </footer>
  )
}
