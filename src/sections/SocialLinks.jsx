import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { SOCIAL } from "../constants/data";

const links = [
  { icon: FaGithub, label: "GitHub", href: SOCIAL.github },
  { icon: FaLinkedin, label: "LinkedIn", href: SOCIAL.linkedin },
  { icon: FaEnvelope, label: "Email", href: SOCIAL.gmail },
];

export default function SocialLinks() {
  return (
    <section className="py-16 px-6 md:px-12 lg:px-16">
      <motion.div
        className="flex flex-wrap justify-center gap-6"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        {links.map(({ icon: Icon, label, href }) => (
          <motion.a
            key={label}
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel="noopener noreferrer"
            whileHover={{ scale: 1.08, y: -4 }}
            whileTap={{ scale: 0.95 }}
            className="group flex items-center gap-3 glass rounded-full px-8 py-4 hover:border-[#ff4d00]/40 transition-colors duration-300"
          >
            <Icon className="text-xl text-[#ff4d00] group-hover:scale-110 transition-transform" />
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-white/80 group-hover:text-white">
              {label}
            </span>
          </motion.a>
        ))}
      </motion.div>
    </section>
  );
}
