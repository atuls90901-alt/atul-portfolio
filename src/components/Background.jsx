export default function Background() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      
      {/* Blue Glow */}
      <div className="absolute top-[-15%] left-[-15%] w-[260px] h-[260px] sm:w-[400px] sm:h-[400px] md:w-[500px] md:h-[500px] bg-blue-500/25 blur-[120px] rounded-full animate-pulse"></div>

      {/* Purple Glow */}
      <div className="absolute bottom-[-15%] right-[-15%] w-[260px] h-[260px] sm:w-[400px] sm:h-[400px] md:w-[500px] md:h-[500px] bg-purple-500/25 blur-[120px] rounded-full animate-pulse"></div>

      {/* Cyan Glow */}
      <div className="absolute top-[50%] left-[60%] w-[200px] h-[200px] sm:w-[300px] sm:h-[300px] md:w-[400px] md:h-[400px] bg-cyan-500/20 blur-[100px] rounded-full animate-pulse"></div>

    </div>
  )
}
