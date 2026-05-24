import { useMousePosition } from "../../hooks/useMousePosition";

/** Ambient gradient that follows cursor */
export default function MouseGradient() {
  const { x, y } = useMousePosition();
  const px = ((x + 1) / 2) * 100;
  const py = ((y + 1) / 2) * 100;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[1] opacity-30"
      style={{
        background: `radial-gradient(600px circle at ${px}% ${py}%, rgba(255,77,0,0.08), transparent 60%)`,
      }}
      aria-hidden
    />
  );
}
