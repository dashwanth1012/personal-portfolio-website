import { motion, AnimatePresence } from "framer-motion";
import { scrollToSection } from "../../utils/scrollTo";

export default function MobileMenu({ open, onClose, sections }) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-sm lg:hidden"
            onClick={onClose}
          />
          <motion.nav
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 300 }}
            className="fixed right-0 top-0 bottom-0 z-[70] w-72 bg-[#0a0a0a] border-l border-white/10 p-8 lg:hidden"
          >
            <p className="text-[#ff4d00] text-xs font-bold uppercase tracking-[0.4em] mb-8">Navigate</p>
            <ul className="space-y-6">
              {sections.map((s) => (
                <li key={s.id}>
                  <button
                    type="button"
                    onClick={() => {
                      scrollToSection(s.id);
                      onClose();
                    }}
                    className="font-heading text-2xl font-bold text-white hover:text-[#ff4d00] transition-colors"
                  >
                    <span className="text-[#ff4d00] text-sm mr-3">{s.label}</span>
                    {s.id.charAt(0).toUpperCase() + s.id.slice(1)}
                  </button>
                </li>
              ))}
            </ul>
          </motion.nav>
        </>
      )}
    </AnimatePresence>
  );
}
