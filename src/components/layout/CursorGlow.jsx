import { useEffect, useState } from "react";

/** Follows cursor with soft orange glow */
export default function CursorGlow() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const move = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      setVisible(true);
    };
    const leave = () => setVisible(false);
    window.addEventListener("mousemove", move);
    document.body.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("mousemove", move);
      document.body.removeEventListener("mouseleave", leave);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className="pointer-events-none fixed z-[9998] mix-blend-screen transition-opacity duration-300 hidden md:block"
      style={{
        left: pos.x,
        top: pos.y,
        transform: "translate(-50%, -50%)",
        width: 400,
        height: 400,
        background:
          "radial-gradient(circle, rgba(255,77,0,0.12) 0%, transparent 70%)",
        filter: "blur(40px)",
      }}
      aria-hidden
    />
  );
}
