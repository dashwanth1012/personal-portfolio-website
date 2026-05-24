import { useEffect, useState } from "react";

export default function StatusBar() {
  const [coords, setCoords] = useState({ lat: "17.3850° N", lng: "78.4867° E" });
  const [time, setTime] = useState("");

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-US", {
          hour12: false,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <footer className="fixed bottom-0 left-0 lg:left-24 right-0 z-50 h-14 flex items-center justify-between px-4 md:px-8 border-t border-white/5 bg-black/20 backdrop-blur-sm">
      <div className="flex items-center gap-3">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500 animate-pulse-glow" />
        </span>
        <span className="text-[10px] uppercase tracking-[0.3em] text-white/50 font-medium">
          Systems Online
        </span>
      </div>
      <div className="flex items-center gap-4 md:gap-8 text-[10px] tracking-[0.2em] text-white/40 font-mono">
        <span className="hidden sm:inline">
          {coords.lat} / {coords.lng}
        </span>
        <span>UTC {time}</span>
        <span className="text-[#ff4d00]/70 hidden md:inline">ETA: Portfolio v1.0</span>
      </div>
    </footer>
  );
}
