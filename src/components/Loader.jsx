import { motion } from "framer-motion"

export default function Loader() {
  return (
    <div className="fixed inset-0 bg-black flex flex-col items-center justify-center z-50">
      
      {/* glowing ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 6, ease: "linear" }}
        className="w-24 h-24 sm:w-32 sm:h-32 rounded-full border-4 border-blue-500/30 border-t-blue-500 mb-8"
      />

      {/* text */}
      <motion.h1
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="text-2xl sm:text-4xl font-bold text-blue-400 neon"
      >
        Atul.dev
      </motion.h1>

      <p className="text-gray-500 text-xs sm:text-sm mt-2">
        Loading portfolio...
      </p>

    </div>
  )
}
