import { useRef } from "react";
import { motion } from "framer-motion";
import { useMousePosition } from "../../hooks/useMousePosition";

/** Interactive 3D-tilt planet with atmosphere glow */
export default function PlanetSphere({ className = "" }) {
  const containerRef = useRef(null);
  const mouse = useMousePosition();

  return (
    <div
      ref={containerRef}
      className={`relative flex items-center justify-center ${className}`}
      style={{ perspective: 1000 }}
    >
      {/* Concentric rings */}
      <div className="absolute w-[min(800px,90vw)] h-[min(800px,90vw)] rounded-full border border-white/5" />
      <div className="absolute w-[min(600px,75vw)] h-[min(600px,75vw)] rounded-full border border-white/5" />

      {/* Atmosphere glow */}
      <div
        className="absolute w-[min(690px,85vw)] h-[min(690px,85vw)] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(255,77,0,0.4) 0%, transparent 70%)",
          filter: "blur(80px)",
          opacity: 0.4,
        }}
      />

      <motion.div
        className="relative w-[min(400px,70vw)] h-[min(400px,70vw)] md:w-[min(550px,55vw)] md:h-[min(550px,55vw)] lg:w-[650px] lg:h-[650px] animate-orbit-float"
        style={{
          rotateX: mouse.y * -12,
          rotateY: mouse.x * 12,
          transformStyle: "preserve-3d",
        }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
      >
        <div
          className="w-full h-full rounded-full overflow-hidden relative"
          style={{
            boxShadow:
              "inset -50px -50px 100px rgba(0,0,0,0.9), inset 30px 30px 60px rgba(255,255,255,0.08)",
            background:
              "radial-gradient(circle at 30% 30%, #3d1a00 0%, #1a0a00 40%, #050505 100%)",
          }}
        >
          {/* Paper texture overlay */}
          <div
            className="absolute inset-0 opacity-40 mix-blend-multiply"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.5'/%3E%3C/svg%3E")`,
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 70% 80%, rgba(255,77,0,0.35) 0%, transparent 50%)",
            }}
          />
        </div>
      </motion.div>
    </div>
  );
}
