import { motion } from "framer-motion"
import {
  FaReact, FaNodeJs, FaGitAlt, FaHtml5, FaCss3Alt,
  FaDatabase, FaNpm
} from "react-icons/fa"
import {
  SiJavascript, SiMongodb, SiTailwindcss, SiExpress,
  SiNextdotjs, SiRedux, SiTypescript, SiPostman
} from "react-icons/si"

const skills = [
  { name: "React", level: 92, icon: <FaReact className="text-blue-400" /> },
  { name: "Next.js", level: 80, icon: <SiNextdotjs className="text-white" /> },
  { name: "JavaScript", level: 90, icon: <SiJavascript className="text-yellow-400" /> },
  { name: "TypeScript", level: 75, icon: <SiTypescript className="text-blue-500" /> },
  { name: "Redux", level: 70, icon: <SiRedux className="text-purple-500" /> },

  { name: "Node.js", level: 88, icon: <FaNodeJs className="text-green-400" /> },
  { name: "Express", level: 85, icon: <SiExpress className="text-gray-300" /> },
  { name: "MongoDB", level: 85, icon: <SiMongodb className="text-green-500" /> },
  { name: "SQL", level: 70, icon: <FaDatabase className="text-blue-300" /> },

  { name: "HTML5", level: 95, icon: <FaHtml5 className="text-orange-500" /> },
  { name: "CSS3", level: 90, icon: <FaCss3Alt className="text-blue-500" /> },
  { name: "Tailwind CSS", level: 95, icon: <SiTailwindcss className="text-cyan-400" /> },

  { name: "Git", level: 90, icon: <FaGitAlt className="text-orange-500" /> },
  { name: "NPM", level: 85, icon: <FaNpm className="text-red-500" /> },
  { name: "Postman", level: 80, icon: <SiPostman className="text-orange-400" /> },
]

export default function Skills() {
  return (
    <section id="skills" className="max-w-7xl mx-auto py-24 md:py-28 px-6">
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-3xl md:text-4xl font-bold text-center mb-12 md:mb-16"
      >
        Tech Stack & Skills
      </motion.h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 md:gap-6">
        {skills.map(skill => (
          <motion.div
            key={skill.name}
            whileHover={{ scale: 1.04 }}
            className="glass p-4 md:p-5 rounded-xl border border-white/10 hover:border-blue-500/40 transition"
          >
            <div className="flex items-center gap-3 mb-3 text-xs md:text-sm">
              {skill.icon}
              <span className="font-semibold">{skill.name}</span>
            </div>

            <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.level}%` }}
                transition={{ duration: 1.4 }}
                className="h-full bg-blue-500/80 rounded-full"
              />
            </div>

            <p className="text-right mt-1 text-[10px] md:text-xs text-gray-400">
              {skill.level}%
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
