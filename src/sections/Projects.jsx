import { motion } from "framer-motion";
import { PROJECTS } from "../constants/data";
import SectionHeading from "../components/ui/SectionHeading";
import ProjectCard from "../components/ui/ProjectCard";
import { staggerContainer } from "../animations/variants";

export default function Projects() {
  return (
    <section id="projects" className="py-24 md:py-32 px-6 md:px-12 lg:px-16">
      <SectionHeading
        tag="Projects"
        title="Featured Work"
        subtitle="AI-powered applications spanning NLP, ML, and full-stack engineering."
      />

      <motion.div
        className="grid md:grid-cols-2 gap-6 lg:gap-8"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-40px" }}
        variants={staggerContainer}
      >
        {PROJECTS.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}
      </motion.div>
    </section>
  );
}
