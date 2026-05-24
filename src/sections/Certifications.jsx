import { motion } from "framer-motion";
import { FaExternalLinkAlt } from "react-icons/fa";
import { CERTIFICATIONS } from "../constants/data";
import SectionHeading from "../components/ui/SectionHeading";
import { fadeUp, staggerContainer } from "../animations/variants";

export default function Certifications() {
  const openCert = (url) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="certifications" className="py-24 md:py-32 px-6 md:px-12 lg:px-16">
      <SectionHeading
        tag="Certifications"
        title="Credentials"
        subtitle="Industry-recognized certifications in AI, cloud, and professional development."
      />

      <motion.div
        className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={staggerContainer}
      >
        {CERTIFICATIONS.map((cert, i) => (
          <motion.button
            key={cert.title}
            type="button"
            variants={fadeUp}
            custom={i}
            onClick={() => openCert(cert.url)}
            whileHover={{ y: -5 }}
            className="glass rounded-2xl p-6 text-left group transition-[border-color] duration-200 hover:border-[#ff4d00]/30"
          >
            <p className="text-[10px] uppercase tracking-widest text-[#ff4d00] mb-2">{cert.issuer}</p>
            <h3 className="font-heading text-sm font-bold text-white mb-4 group-hover:text-[#ff4d00] transition-colors leading-snug">
              {cert.title}
            </h3>
            <span className="inline-flex items-center gap-2 text-[10px] uppercase tracking-wider text-white/40 group-hover:text-white/70">
              View Certificate <FaExternalLinkAlt className="text-[#ff4d00]" />
            </span>
          </motion.button>
        ))}
      </motion.div>
    </section>
  );
}
