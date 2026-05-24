import { motion } from "framer-motion";
import { HiOutlineSearch, HiOutlineMenuAlt4 } from "react-icons/hi";
import { FaRocket } from "react-icons/fa";
import { scrollToSection } from "../../utils/scrollTo";

export default function Sidebar({ sections, activeSection, onMenuOpen }) {
  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex fixed left-0 top-0 bottom-14 z-50 w-24 flex-col items-center border-r border-white/5 bg-black/40 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-8 text-[#ff4d00]"
        >
          <FaRocket className="text-3xl" />
        </motion.div>

        <nav className="flex-1 flex flex-col items-center justify-center gap-8">
          {sections.map((section) => {
            const isActive = activeSection === section.id;
            return (
              <button
                key={section.id}
                type="button"
                onClick={() => scrollToSection(section.id)}
                className="group flex flex-col items-center gap-2"
                aria-label={`Go to section ${section.label}`}
              >
                <span
                  className={`text-[10px] font-bold transition-colors duration-300 ${
                    isActive ? "text-[#ff4d00]" : "text-white/40 group-hover:text-white/70"
                  }`}
                >
                  {section.label}
                </span>
                <span
                  className={`h-0.5 transition-all duration-300 ease-in-out ${
                    isActive
                      ? "w-[60px] bg-[#ff4d00]"
                      : "w-2 bg-white/20 group-hover:w-8 group-hover:bg-white/40"
                  }`}
                />
              </button>
            );
          })}
        </nav>

        <div className="mb-8 flex flex-col gap-4 opacity-40">
          <button type="button" className="text-white hover:text-[#ff4d00] transition-colors" aria-label="Search">
            <HiOutlineSearch className="text-xl" />
          </button>
          <button
            type="button"
            className="text-white hover:text-[#ff4d00] transition-colors lg:hidden"
            onClick={onMenuOpen}
            aria-label="Menu"
          >
            <HiOutlineMenuAlt4 className="text-xl" />
          </button>
        </div>
      </aside>

      {/* Mobile top bar */}
      <header className="lg:hidden fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 h-14 border-b border-white/5 bg-black/40 backdrop-blur-md">
        <FaRocket className="text-xl text-[#ff4d00]" />
        <button
          type="button"
          onClick={onMenuOpen}
          className="p-2 text-white"
          aria-label="Open menu"
        >
          <HiOutlineMenuAlt4 className="text-2xl" />
        </button>
      </header>
    </>
  );
}
