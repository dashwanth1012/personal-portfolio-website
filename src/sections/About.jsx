import { motion } from "framer-motion";
import { ABOUT } from "../constants/data";
import SectionHeading from "../components/ui/SectionHeading";
import GlassCard from "../components/ui/GlassCard";
import AnimatedCounter from "../components/ui/AnimatedCounter";
import { fadeUp, staggerContainer } from "../animations/variants";

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 px-6 md:px-12 lg:px-16">
      <SectionHeading
        tag="About"
        title="Engineering Mindset"
        subtitle="Bridging academic excellence with production-ready AI and full-stack solutions."
      />

      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          {ABOUT.paragraphs.map((p, i) => (
            <motion.p key={i} variants={fadeUp} custom={i} className="text-gray-400 font-light leading-relaxed mb-6">
              {p}
            </motion.p>
          ))}
          <motion.ul variants={fadeUp} custom={2} className="flex flex-wrap gap-2 mt-4">
            {ABOUT.highlights.map((h) => (
              <li
                key={h}
                className="text-xs uppercase tracking-wider px-3 py-1.5 rounded-full border border-white/10 text-white/60"
              >
                {h}
              </li>
            ))}
          </motion.ul>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          <GlassCard className="mb-8">
            <p className="text-[10px] uppercase tracking-widest text-[#ff4d00] mb-2">Education</p>
            <h3 className="font-heading text-xl font-bold text-white mb-2">{ABOUT.education.degree}</h3>
            <p className="text-gray-400 text-sm mb-4">{ABOUT.education.college}</p>
            <div className="flex justify-between items-end">
              <span className="text-gray-500 text-sm">{ABOUT.education.period}</span>
              <span className="font-heading text-3xl font-black text-white">
                CGPA <AnimatedCounter value={ABOUT.education.cgpa} />
              </span>
            </div>
          </GlassCard>

          <div className="relative pl-6 border-l border-white/10 space-y-8">
            {ABOUT.timeline.map((item, i) => (
              <motion.div
                key={item.year}
                variants={fadeUp}
                custom={i}
                className="relative"
              >
                <span className="absolute -left-[25px] top-1 w-3 h-3 rounded-full bg-[#ff4d00] ring-4 ring-[#ff4d00]/20" />
                <p className="text-[#ff4d00] text-xs font-bold tracking-widest mb-1">{item.year}</p>
                <h4 className="font-heading font-bold text-white">{item.title}</h4>
                <p className="text-sm text-gray-500 mt-1">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
