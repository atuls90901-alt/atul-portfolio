import { motion } from "framer-motion"
import { FaCode, FaRocket, FaLayerGroup, FaUserTie } from "react-icons/fa"

export default function About() {
  return (
    <section id="about" className="max-w-7xl mx-auto py-24 md:py-32 px-6 relative">

      {/* Glow */}
      <div className="absolute -top-40 -left-40 w-[300px] h-[300px] md:w-[400px] md:h-[400px] bg-blue-500/20 blur-[140px] rounded-full"></div>
      <div className="absolute bottom-0 right-0 w-[240px] h-[240px] md:w-[300px] md:h-[300px] bg-purple-500/20 blur-[120px] rounded-full"></div>

      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-3xl md:text-4xl font-bold text-center mb-16 md:mb-24"
      >
        About Me
      </motion.h2>

      <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">

        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="glass p-6 md:p-10 rounded-3xl relative text-center md:text-left"
        >
          <h3 className="text-xl md:text-2xl font-semibold mb-4 md:mb-6">
            I build <span className="text-blue-400">high-impact digital products</span>
          </h3>

          <p className="text-gray-300 leading-relaxed text-sm md:text-base">
            I’m <span className="text-blue-400 font-semibold">Atul Chaudhary</span>, a Full Stack Developer who
            helps startups and businesses turn ideas into fast, scalable and user-friendly web applications.
          </p>

          <p className="text-gray-400 mt-3 md:mt-4 text-sm md:text-base">
            I specialize in the MERN stack (React, Node.js, Express, MongoDB) and focus on building clean UI,
            secure backends, and real-world features that solve actual business problems.
          </p>

          <p className="text-gray-400 mt-3 md:mt-4 text-sm md:text-base">
            Whether you need a SaaS product, a startup MVP, or a full-stack web app, I build solutions that
            are production-ready, scalable, and easy to maintain.
          </p>
        </motion.div>

        {/* Right Cards */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-5"
        >
          {[
            {
              icon: <FaCode />,
              title: "Clean & Scalable Code",
              desc: "Maintainable architecture that grows with your product."
            },
            {
              icon: <FaLayerGroup />,
              title: "Full-Stack Solutions",
              desc: "Complete frontend, backend, database and authentication."
            },
            {
              icon: <FaRocket />,
              title: "Performance Focused",
              desc: "Fast loading, optimized and smooth user experience."
            },
            {
              icon: <FaUserTie />,
              title: "Business Ready",
              desc: "Built for real users, real traffic and real revenue."
            },
          ].map((item) => (
            <div
              key={item.title}
              className="glass p-5 rounded-xl flex items-start gap-4 hover:scale-105 transition"
            >
              <div className="text-blue-400 text-xl mt-1">
                {item.icon}
              </div>
              <div>
                <h4 className="font-semibold text-sm md:text-base">{item.title}</h4>
                <p className="text-gray-400 text-xs md:text-sm mt-1">{item.desc}</p>
              </div>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  )
}
