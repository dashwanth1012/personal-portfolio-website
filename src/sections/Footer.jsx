import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="py-12 pb-28 px-6 text-center border-t border-white/5">
      <motion.p
        className="text-xs uppercase tracking-[0.3em] text-white/40"
        animate={{ opacity: [0.4, 0.8, 0.4] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      >
        Designed & Developed by{" "}
        <span className="text-[#ff4d00] font-bold">Gedela Dashwanth</span>
      </motion.p>
      <p className="text-[10px] text-white/20 mt-4 tracking-widest">© {new Date().getFullYear()}</p>
    </footer>
  );
}
