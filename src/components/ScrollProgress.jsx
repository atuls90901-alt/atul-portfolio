import { useEffect, useState } from "react"

export default function ScrollProgress() {
  const [scroll, setScroll] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight =
        document.documentElement.scrollHeight - window.innerHeight
      const current = window.scrollY
      const percent = (current / totalHeight) * 100
      setScroll(percent)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div className="fixed top-0 left-0 w-full h-[3px] sm:h-[4px] bg-white/10 z-50">
      <div
        className="h-full bg-blue-500 transition-all duration-100"
        style={{ width: `${scroll}%` }}
      />
    </div>
  )
}
