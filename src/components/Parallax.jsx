import { useEffect, useState } from "react"

export default function Parallax() {
  const [pos, setPos] = useState({ x: 0, y: 0 })

  useEffect(() => {
    // Disable parallax on mobile
    if (window.innerWidth < 768) return

    const move = (e) => {
      setPos({
        x: (e.clientX / window.innerWidth - 0.5) * 30,
        y: (e.clientY / window.innerHeight - 0.5) * 30,
      })
    }

    window.addEventListener("mousemove", move)
    return () => window.removeEventListener("mousemove", move)
  }, [])

  return (
    <div
      className="fixed inset-0 -z-10 transition-transform duration-200 ease-out pointer-events-none"
      style={{ transform: `translate(${pos.x}px, ${pos.y}px)` }}
    >
      <div className="absolute w-[280px] h-[280px] sm:w-[450px] sm:h-[450px] md:w-[600px] md:h-[600px] bg-blue-500/20 blur-[180px] rounded-full top-0 left-0"></div>
      <div className="absolute w-[280px] h-[280px] sm:w-[450px] sm:h-[450px] md:w-[600px] md:h-[600px] bg-purple-500/20 blur-[180px] rounded-full bottom-0 right-0"></div>
    </div>
  )
}
