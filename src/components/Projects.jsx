import { motion } from "framer-motion"
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa"

const projects = [
  {
    title: "BeforeYouPay",
    desc: "AI powered platform to detect scam messages, fake job offers and phishing links in real time.",
    features: [
      "Message & link analysis",
      "AI risk scoring",
      "User report system",
      "Admin dashboard",
      "Scam history tracking"
    ],
    tech: ["React", "Node", "MongoDB", "AI", "JWT"],
    img: "/scamlytics.png",
    live: "https://beforeyoupay.com",          
    github: "https://github.com/atuls90901-alt" 
  },
  {
    title: "Blog Platform",
    desc: "Full stack MERN blogging platform with user authentication and admin dashboard.",
    features: [
      "User login & signup",
      "Create, edit & delete blogs",
      "Categories & tags",
      "Admin panel",
      "Responsive UI"
    ],
    tech: ["React", "Node", "MongoDB", "JWT"],
    img: "/blog.png",
    live: "https://devblogger-frontend.vercel.app/",          
    github: "https://github.com/atuls90901-alt" 
  },
  {
    title: "Auth System",
    desc: "Secure authentication system with JWT, bcrypt and protected routes.",
    features: [
      "Login & register",
      "JWT authentication",
      "Password encryption",
      "Protected routes",
      "User role system"
    ],
    tech: ["React", "Express", "MongoDB"],
    img: "/auth.png",
    live: "https://authsystem.com",           
    github: "https://github.com/atuls90901-alt" 
  },
]

export default function Projects() {
  return (
    <section id="projects" className="max-w-7xl mx-auto py-24 md:py-32 px-6">
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="text-3xl md:text-4xl font-bold text-center mb-16 md:mb-24"
      >
        My Projects
      </motion.h2>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
        {projects.map((p) => (
          <motion.div
            key={p.title}
            whileHover={{ y: -8 }}
            className="glass rounded-2xl overflow-hidden"
          >
            <img
              src={p.img}
              alt={p.title}
              className="w-full h-44 sm:h-48 md:h-52 object-cover"
              loading="lazy"
            />

            <div className="p-5 md:p-6">
              <h3 className="text-lg md:text-xl font-semibold">{p.title}</h3>
              <p className="text-gray-400 text-xs md:text-sm mt-2">{p.desc}</p>

              <ul className="mt-4 space-y-2 text-xs md:text-sm text-gray-300">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <span className="text-blue-400 mt-1">▹</span> {f}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 mt-4">
                {p.tech.map((t) => (
                  <span
                    key={t}
                    className="text-xs px-3 py-1 rounded-lg bg-white/5 text-gray-300 border border-white/10"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex gap-3">
                <a
                  href={p.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-blue-500 rounded-lg text-xs md:text-sm hover:bg-blue-600 transition"
                >
                  <FaExternalLinkAlt /> Live
                </a>

                <a
                  href={p.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 px-3 py-2 glass rounded-lg text-xs md:text-sm hover:border-blue-500 transition"
                >
                  <FaGithub /> GitHub
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
