import { useRef } from "react";
import { motion } from "framer-motion";

/** Button with subtle magnetic hover pull */
export default function MagneticButton({
  children,
  className = "",
  variant = "primary",
  onClick,
  href,
  type = "button",
}) {
  const ref = useRef(null);

  const handleMouseMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    el.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
  };

  const handleMouseLeave = () => {
    if (ref.current) ref.current.style.transform = "";
  };

  const base =
    "inline-flex items-center justify-center gap-2 px-6 py-3 text-xs font-bold uppercase tracking-[0.2em] transition-all duration-300 rounded-full";
  const variants = {
    primary:
      "bg-[#ff4d00] text-black hover:bg-[#ff6a2b] hover:shadow-[0_0_30px_rgba(255,77,0,0.4)]",
    outline:
      "border border-white/20 text-white hover:border-[#ff4d00]/50 hover:text-[#ff4d00]",
    ghost: "text-white/70 hover:text-[#ff4d00]",
  };

  const classes = `${base} ${variants[variant]} ${className}`;

  const inner = (
    <motion.span
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-flex items-center gap-2"
      whileTap={{ scale: 0.97 }}
    >
      {children}
    </motion.span>
  );

  if (href) {
    return (
      <a href={href} className={classes} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
        {inner}
      </a>
    );
  }

  return (
    <button type={type} className={classes} onClick={onClick}>
      {inner}
    </button>
  );
}
