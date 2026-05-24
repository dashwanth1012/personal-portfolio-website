import { motion } from "framer-motion";
import { FaGithub } from "react-icons/fa";
import { SOCIAL } from "../constants/data";
import GlassCard from "../components/ui/GlassCard";

/** GitHub contribution showcase — links to profile */
export default function GitHubActivity() {
  return (
    <section className="py-16 px-6 md:px-12 lg:px-16">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <GlassCard
          className="max-w-4xl mx-auto cursor-pointer"
          onClick={() => window.open(SOCIAL.github, "_blank", "noopener,noreferrer")}
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <p className="text-[10px] uppercase tracking-[0.4em] text-[#ff4d00] mb-2">Open Source</p>
              <h3 className="font-heading text-2xl font-bold text-white mb-2">GitHub Contributions</h3>
              <p className="text-gray-500 text-sm max-w-md">
                Explore my repositories, ML projects, and full-stack applications on GitHub.
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="grid grid-cols-7 gap-1">
                {Array.from({ length: 49 }).map((_, i) => (
                  <div
                    key={i}
                    className="w-3 h-3 rounded-sm"
                    style={{
                      backgroundColor: `rgba(255, 77, 0, ${0.1 + (i % 5) * 0.15})`,
                    }}
                  />
                ))}
              </div>
              <FaGithub className="text-4xl text-[#ff4d00]" />
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </section>
  );
}
