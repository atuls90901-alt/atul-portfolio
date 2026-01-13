import { Link } from "react-scroll"
import { useState } from "react"
import { FaBars, FaTimes } from "react-icons/fa"

export default function Navbar() {
  const [open, setOpen] = useState(false)

  const links = ["hero", "about", "projects", "skills", "contact"]

  return (
    <nav className="fixed top-0 w-full z-50 bg-black/40 backdrop-blur-xl border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <h1 className="text-xl font-bold text-blue-400 neon">
          Atul.dev
        </h1>

        {/* Desktop Links */}
        <div className="space-x-8 text-sm hidden md:flex">
          {links.map(item => (
            <Link
              key={item}
              to={item}
              smooth
              duration={500}
              spy
              activeClass="text-blue-400"
              className="cursor-pointer hover:text-blue-400 transition"
            >
              {item.toUpperCase()}
            </Link>
          ))}
        </div>

        {/* Mobile Button */}
        <button
          className="md:hidden text-blue-400 text-xl"
          onClick={() => setOpen(true)}
        >
          <FaBars />
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-xl flex flex-col items-center justify-center space-y-8 text-xl z-50">
          <button
            className="absolute top-6 right-6 text-blue-400 text-2xl"
            onClick={() => setOpen(false)}
          >
            <FaTimes />
          </button>

          {links.map(item => (
            <Link
              key={item}
              to={item}
              smooth
              duration={500}
              onClick={() => setOpen(false)}
              className="cursor-pointer hover:text-blue-400 transition"
            >
              {item.toUpperCase()}
            </Link>
          ))}
        </div>
      )}
    </nav>
  )
}
