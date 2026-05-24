import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

/** Animates numeric values when scrolled into view */
export default function AnimatedCounter({ value, suffix = "" }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  const numeric = parseFloat(String(value).replace(/[^0-9.]/g, ""));
  const hasDecimal = String(value).includes(".");
  const prefix = String(value).match(/^[^0-9]*/)?.[0] || "";
  const endSuffix = String(value).match(/[^0-9.]*$/)?.[0] || suffix;

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 1500;
    const startTime = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      start = numeric * eased;
      setCount(start);
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [isInView, numeric]);

  const display = hasDecimal ? count.toFixed(1) : Math.floor(count);

  return (
    <span ref={ref}>
      {prefix}
      {display}
      {endSuffix}
    </span>
  );
}
