import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { NAV_SECTIONS } from "./constants/data";
import { useLenisScroll } from "./hooks/useLenisScroll";
import { useActiveSection } from "./hooks/useActiveSection";
import Starfield from "./components/layout/Starfield";
import CursorGlow from "./components/layout/CursorGlow";
import MouseGradient from "./components/layout/MouseGradient";
import ScrollProgress from "./components/layout/ScrollProgress";
import Sidebar from "./components/layout/Sidebar";
import StatusBar from "./components/layout/StatusBar";
import MobileMenu from "./components/layout/MobileMenu";
import LoadingScreen from "./components/layout/LoadingScreen";
import Home from "./pages/Home";
import { pageTransition } from "./animations/variants";

export default function App() {
  const [loading, setLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const activeSection = useActiveSection(NAV_SECTIONS.map((s) => s.id));

  useLenisScroll();

  return (
    <>
      <AnimatePresence mode="wait">
        {loading && <LoadingScreen key="loader" onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && (
        <motion.div {...pageTransition} className="relative min-h-screen text-white">
          <Starfield />
          <MouseGradient />
          <CursorGlow />
          <ScrollProgress />

          <Sidebar
            sections={NAV_SECTIONS}
            activeSection={activeSection}
            onMenuOpen={() => setMenuOpen(true)}
          />
          <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} sections={NAV_SECTIONS} />
          <StatusBar />

          <main className="relative z-10 lg:ml-24 pb-14">
            <Home />
          </main>
        </motion.div>
      )}
    </>
  );
}
