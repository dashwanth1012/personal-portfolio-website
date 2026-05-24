import { useScrollProgress } from "../../hooks/useScrollProgress";

export default function ScrollProgress() {
  const progress = useScrollProgress();

  return (
    <div className="fixed top-0 left-0 right-0 z-[9999] h-[2px] bg-white/5">
      <div
        className="h-full bg-[#ff4d00] transition-[width] duration-150 ease-out shadow-[0_0_10px_#ff4d00]"
        style={{ width: `${progress * 100}%` }}
      />
    </div>
  );
}
