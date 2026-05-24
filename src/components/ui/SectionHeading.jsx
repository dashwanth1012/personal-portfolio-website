import { motion } from "framer-motion";
import { fadeUp } from "../../animations/variants";

export default function SectionHeading({ tag, title, subtitle }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      className="mb-12 md:mb-16"
    >
      {tag && (
        <motion.p variants={fadeUp} custom={0} className="text-[#ff4d00] text-xs font-bold uppercase tracking-[0.4em] mb-4">
          {tag}
        </motion.p>
      )}
      <motion.h2
        variants={fadeUp}
        custom={1}
        className="font-heading text-4xl md:text-5xl lg:text-6xl font-black text-white leading-none"
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p variants={fadeUp} custom={2} className="mt-4 text-gray-400 font-light leading-relaxed max-w-2xl">
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  );
}
