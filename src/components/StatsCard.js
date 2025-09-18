import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function StatsCard({
  title,
  value = 0,
  prefix = "",
  suffix = "",
  icon: Icon,
  isLoading,
}) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    let raf;
    const start = performance.now();
    const duration = 1500; // smoother animation (1.5s)
    const from = 0; // <-- always start from 0
    const to = value;

    const loop = (now) => {
      const t = Math.min(1, (now - start) / duration);
      setDisplay(Math.round(from + (to - from) * t));
      if (t < 1) raf = requestAnimationFrame(loop);
    };

    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [value]);

  if (isLoading) {
    return <div className="p-4 rounded-lg bg-slate-700 h-24 skeleton" />;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.4 }}
      className="p-5 rounded-2xl bg-gradient-to-br from-slate-800 to-slate-700 shadow-md flex flex-col gap-2"
    >
      {/* Title + Icon */}
      <div className="flex items-center gap-2 text-slate-300 text-sm">
        {Icon && <Icon className="text-indigo-400 text-lg" />}
        <span>{title}</span>
      </div>

      {/* Animated number */}
      <div className="text-2xl font-semibold text-white mt-1">
        {prefix}
        {display.toLocaleString()}
        {suffix}
      </div>
    </motion.div>
  );
}
