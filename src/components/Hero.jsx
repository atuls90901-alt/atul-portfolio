import { motion } from "framer-motion"
import { Link } from "react-scroll"

export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col-reverse md:grid md:grid-cols-2 gap-10 items-center px-6 md:px-10 relative overflow-hidden text-center md:text-left"
    >
      {/* subtle animated gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-transparent to-purple-500/10 animate-pulse" />

      {/* LEFT CONTENT */}
      <motion.div
        initial={{ opacity: 0, x: -80 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.1, ease: "easeOut" }}
        viewport={{ once: true }}
        className="z-10"
      >
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold neon leading-tight">
          Atul <span className="text-blue-400">Chaudhary</span>
        </h1>

        <p className="text-gray-400 mt-4 max-w-xl mx-auto md:mx-0 text-base sm:text-lg">
          Full Stack Developer building futuristic web experiences with React,
          Node & AI-powered UI.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
          <Link to="projects" smooth duration={600}>
            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.96 }}
              className="px-8 py-4 bg-blue-500 rounded-xl glow shadow-xl hover:shadow-blue-500/40 transition w-full sm:w-auto"
            >
              View Work
            </motion.button>
          </Link>

          <Link to="contact" smooth duration={600}>
            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.96 }}
              className="px-8 py-4 glass rounded-xl border border-white/10 hover:border-blue-500 transition w-full sm:w-auto"
            >
              Contact
            </motion.button>
          </Link>
        </div>
      </motion.div>

      {/* RIGHT AVATAR */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        viewport={{ once: true }}
        className="relative flex justify-center items-center"
      >
        {/* soft floating glow */}
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
          className="absolute w-[280px] h-[280px] md:w-[360px] md:h-[360px] rounded-full bg-blue-500/30 blur-[120px]"
        />

        {/* rotating neon ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
          className="absolute w-[220px] h-[220px] md:w-[300px] md:h-[300px] rounded-full border-4 border-blue-500/40 glow"
        />

        {/* floating avatar */}
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
          className="w-[200px] h-[200px] sm:w-[240px] sm:h-[240px] md:w-[300px] md:h-[300px] rounded-full overflow-hidden relative z-10 border-4 border-blue-500"
        >
          <img
            src="/avatar.png"
            alt="Atul AI Avatar"
            loading="lazy"
            className="w-full h-full object-cover"
          />
        </motion.div>
      </motion.div>
    </section>
  )
}
