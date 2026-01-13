import { useEffect, useState } from "react"
import { FaArrowUp } from "react-icons/fa"

export default function BackToTop() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 300)
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    show && (
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="fixed bottom-4 right-4 sm:bottom-8 sm:right-8 z-50 p-3 sm:p-4 glass border border-white/10 rounded-full hover:scale-110 transition"
      >
        <FaArrowUp className="text-blue-400" />
      </button>
    )
  )
}
