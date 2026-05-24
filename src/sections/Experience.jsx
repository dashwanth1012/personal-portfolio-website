import { motion } from "framer-motion";
import { EXPERIENCE } from "../constants/data";
import SectionHeading from "../components/ui/SectionHeading";
import { fadeUp, staggerContainer } from "../animations/variants";

export default function Experience() {
  return (
    <section id="experience" className="py-24 md:py-32 px-6 md:px-12 lg:px-16">
      <SectionHeading
        tag="Experience"
        title="Mission Log"
        subtitle="Industry internships building real-world full-stack and secure systems."
      />

      <motion.div
        className="space-y-8 max-w-4xl"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={staggerContainer}
      >
        {EXPERIENCE.map((exp, i) => (
          <motion.article
            key={exp.company}
            variants={fadeUp}
            custom={i}
            className="glass rounded-2xl p-8 relative overflow-hidden group hover:border-[#ff4d00]/30 transition-colors duration-300"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#ff4d00]/5 rounded-full blur-3xl group-hover:bg-[#ff4d00]/10 transition-colors" />
            <div className="flex flex-wrap justify-between gap-4 mb-4">
              <div>
                <p className="text-[10px] uppercase tracking-[0.3em] text-[#ff4d00] mb-1">{exp.period}</p>
                <h3 className="font-heading text-2xl font-bold text-white">{exp.company}</h3>
                <p className="text-gray-500 text-sm mt-1">{exp.role}</p>
              </div>
            </div>
            <ul className="space-y-2">
              {exp.points.map((point) => (
                <li key={point} className="flex items-start gap-3 text-gray-400 text-sm">
                  <span className="text-[#ff4d00] mt-1">▸</span>
                  {point}
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
}
