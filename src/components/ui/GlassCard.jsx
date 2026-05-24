import { motion } from "framer-motion";

/** Glassmorphism stat/data card with hover lift */
export default function GlassCard({ children, className = "", onClick }) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ duration: 0.2 }}
      onClick={onClick}
      className={`glass rounded-2xl p-6 transition-[border-color] duration-200 ${onClick ? "cursor-pointer" : ""} ${className}`}
    >
      {children}
    </motion.div>
  );
}
