import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import { fadeUp } from "../../animations/variants";

/** Reusable premium project card — opens GitHub on card click */
export default function ProjectCard({ project, index = 0 }) {
  const openGithub = (e) => {
    e?.stopPropagation?.();
    window.open(project.github, "_blank", "noopener,noreferrer");
  };

  return (
    <motion.article
      variants={fadeUp}
      custom={index}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      onClick={() => window.open(project.github, "_blank", "noopener,noreferrer")}
      className="group glass rounded-2xl overflow-hidden cursor-pointer transition-[border-color] duration-300 hover:border-[#ff4d00]/30"
    >
      <div
        className={`h-48 bg-gradient-to-br ${project.gradient} relative overflow-hidden`}
      >
        <div
          className="absolute inset-0 opacity-30 mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.08'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/40">
          <span className="text-xs font-bold uppercase tracking-widest text-[#ff4d00]">
            View on GitHub →
          </span>
        </div>
      </div>

      <div className="p-6">
        <h3 className="font-heading text-lg font-bold text-white mb-2 group-hover:text-[#ff4d00] transition-colors">
          {project.title}
        </h3>
        <p className="text-sm text-gray-400 leading-relaxed mb-4">{project.description}</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tech.map((t) => (
            <span
              key={t}
              className="text-[10px] uppercase tracking-wider px-2 py-1 rounded-full border border-white/10 text-white/60"
            >
              {t}
            </span>
          ))}
        </div>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={openGithub}
            className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white/70 hover:text-[#ff4d00] transition-colors"
          >
            <FaGithub /> GitHub
          </button>
          <button
            type="button"
            onClick={openGithub}
            className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white/70 hover:text-[#ff4d00] transition-colors"
          >
            <FaExternalLinkAlt /> Live Preview
          </button>
        </div>
      </div>
    </motion.article>
  );
}
