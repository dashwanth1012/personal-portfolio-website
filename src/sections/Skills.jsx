import { motion } from "framer-motion";
import { SKILLS } from "../constants/data";
import SectionHeading from "../components/ui/SectionHeading";
import { fadeUp, staggerContainer } from "../animations/variants";

function SkillBar({ name, level, delay }) {
  return (
    <motion.div variants={fadeUp} custom={delay} className="mb-4">
      <div className="flex justify-between mb-2">
        <span className="text-sm text-white/80">{name}</span>
        <span className="text-xs text-[#ff4d00] font-bold">{level}%</span>
      </div>
      <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-[#ff4d00] to-[#ff6a2b]"
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: delay * 0.05, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </motion.div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="py-24 md:py-32 px-6 md:px-12 lg:px-16">
      <SectionHeading
        tag="Skills"
        title="Technical Arsenal"
        subtitle="Languages, frameworks, and concepts powering intelligent applications."
      />

      <motion.div
        className="grid md:grid-cols-2 xl:grid-cols-3 gap-6"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        variants={staggerContainer}
      >
        {Object.entries(SKILLS).map(([category, items], catIndex) => (
          <motion.div
            key={category}
            variants={fadeUp}
            custom={catIndex}
            className="glass rounded-2xl p-6 hover:-translate-y-1 transition-transform duration-200"
          >
            <h3 className="font-heading text-sm font-bold text-[#ff4d00] mb-6 tracking-widest">
              {category}
            </h3>
            {items.map((skill, i) => (
              <SkillBar key={skill.name} {...skill} delay={catIndex * 4 + i} />
            ))}
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
