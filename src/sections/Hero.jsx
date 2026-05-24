import { motion } from "framer-motion";
import { SITE, TYPING_ROLES, HERO_STATS } from "../constants/data";
import { useTypingEffect } from "../hooks/useTypingEffect";
import MagneticButton from "../components/ui/MagneticButton";
import GlassCard from "../components/ui/GlassCard";
import SocialProof from "../components/ui/SocialProof";
import PlanetSphere from "../components/visuals/PlanetSphere";
import { scrollToSection } from "../utils/scrollTo";
import { fadeUp, staggerContainer } from "../animations/variants";

export default function Hero() {
  const typed = useTypingEffect(TYPING_ROLES);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col lg:flex-row pt-20 lg:pt-0 pb-24"
    >
      {/* Info panel — 5 cols feel */}
      <motion.div
        className="w-full lg:w-5/12 px-6 md:px-12 lg:px-16 py-12 lg:py-24 flex flex-col justify-center z-10"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        <motion.p variants={fadeUp} custom={0} className="text-[#ff4d00] text-xs font-bold uppercase tracking-[0.4em] mb-4">
          Portfolio / 2026
        </motion.p>

        <motion.h1
          variants={fadeUp}
          custom={1}
          className="font-heading text-5xl sm:text-6xl md:text-7xl xl:text-8xl font-black text-white leading-none mb-6"
        >
          Gedela
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/60">
            Dashwanth
          </span>
        </motion.h1>

        <motion.p variants={fadeUp} custom={2} className="text-sm md:text-base text-gray-400 font-medium mb-2">
          {SITE.title}
        </motion.p>

        <motion.p variants={fadeUp} custom={3} className="text-gray-500 font-light leading-relaxed max-w-lg mb-6">
          {SITE.tagline}
        </motion.p>

        <motion.div variants={fadeUp} custom={4} className="h-8 mb-8">
          <span className="text-[#ff4d00] font-medium">{typed}</span>
          <span className="animate-pulse text-[#ff4d00]">|</span>
        </motion.div>

        <motion.div variants={fadeUp} custom={5} className="flex flex-wrap gap-3 mb-10">
          <MagneticButton variant="primary" onClick={() => scrollToSection("projects")}>
            View Projects
          </MagneticButton>
          <MagneticButton variant="outline" href={SITE.resumeUrl}>
            Download Resume
          </MagneticButton>
          <MagneticButton variant="ghost" onClick={() => scrollToSection("contact")}>
            Contact Me
          </MagneticButton>
        </motion.div>

        <motion.div variants={fadeUp} custom={6} className="mb-10">
          <SocialProof />
        </motion.div>

        <motion.div
          variants={fadeUp}
          custom={7}
          className="grid grid-cols-2 gap-4"
        >
          {HERO_STATS.map((stat) => (
            <GlassCard key={stat.label}>
              <p className="text-[10px] uppercase tracking-widest text-white/40 mb-2">{stat.label}</p>
              <p className="text-2xl font-bold text-white font-heading">{stat.value}</p>
            </GlassCard>
          ))}
        </motion.div>
      </motion.div>

      {/* Planet visualizer — 7 cols */}
      <div className="w-full lg:w-7/12 relative flex items-center justify-center min-h-[50vh] lg:min-h-screen overflow-hidden">
        <PlanetSphere />
        {/* Floating glass cards */}
        <motion.div
          className="absolute top-1/4 right-8 glass rounded-xl px-4 py-3 hidden md:block"
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        >
          <p className="text-[10px] text-white/40 uppercase tracking-widest">AI Systems</p>
          <p className="text-sm font-bold text-[#ff4d00]">Active</p>
        </motion.div>
        <motion.div
          className="absolute bottom-1/3 left-8 glass rounded-xl px-4 py-3 hidden md:block"
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        >
          <p className="text-[10px] text-white/40 uppercase tracking-widest">ML Pipeline</p>
          <p className="text-sm font-bold text-white">Running</p>
        </motion.div>
      </div>
    </section>
  );
}
