"use client";

import { motion } from "framer-motion";

interface SectionDividerProps {
  theme?: "light" | "dark";
  animated?: boolean;
}

export function SectionDivider({ theme = "light", animated = true }: SectionDividerProps) {
  const variants = {
    hidden: { opacity: 0, scaleX: 0 },
    visible: { opacity: 1, scaleX: 1, transition: { duration: 0.8 } }
  };

  return (
    <motion.div
      className={`my-16 h-px ${theme === "light" ? "bg-gradient-to-r from-transparent via-white/20 to-transparent" : "bg-gradient-to-r from-transparent via-white/10 to-transparent"}`}
      initial={animated ? "hidden" : "visible"}
      whileInView={animated ? "visible" : "visible"}
      viewport={{ once: true }}
      variants={animated ? variants : undefined}
    />
  );
}
