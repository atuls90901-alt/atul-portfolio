import { Canvas } from "@react-three/fiber"
import { OrbitControls, Sphere, MeshDistortMaterial } from "@react-three/drei"
import { useEffect, useState } from "react"

export default function ThreeScene() {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768)
    check()
    window.addEventListener("resize", check)
    return () => window.removeEventListener("resize", check)
  }, [])

  return (
    <Canvas
      camera={{ position: [0, 0, 3] }}
      dpr={isMobile ? 1 : 2}
    >
      <ambientLight intensity={0.8} />
      <directionalLight position={[2, 2, 2]} />

      <Sphere args={[1, 64, 64]} scale={isMobile ? 1.1 : 1.5}>
        <MeshDistortMaterial
          color="#3b82f6"
          attach="material"
          distort={0.35}
          speed={2}
          roughness={0}
        />
      </Sphere>

      <OrbitControls
        enableZoom={false}
        autoRotate
        autoRotateSpeed={isMobile ? 1 : 2}
      />
    </Canvas>
  )
}
