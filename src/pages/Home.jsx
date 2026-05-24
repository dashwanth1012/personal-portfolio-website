import { lazy, Suspense } from "react";
import Hero from "../sections/Hero";
import About from "../sections/About";

const Skills = lazy(() => import("../sections/Skills"));
const Experience = lazy(() => import("../sections/Experience"));
const Projects = lazy(() => import("../sections/Projects"));
const Certifications = lazy(() => import("../sections/Certifications"));
const GitHubActivity = lazy(() => import("../sections/GitHubActivity"));
const SocialLinks = lazy(() => import("../sections/SocialLinks"));
const Contact = lazy(() => import("../sections/Contact"));
const Footer = lazy(() => import("../sections/Footer"));

function SectionLoader() {
  return <div className="h-32" aria-hidden />;
}

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Suspense fallback={<SectionLoader />}>
        <Skills />
        <Experience />
        <Projects />
        <Certifications />
        <GitHubActivity />
        <SocialLinks />
        <Contact />
        <Footer />
      </Suspense>
    </>
  );
}
