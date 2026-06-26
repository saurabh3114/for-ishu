"use client";

import { motion } from "framer-motion";

interface ShimmerTextProps {
  children: string;
  delay?: number;
}

export function ShimmerText({ children, delay = 0 }: ShimmerTextProps) {
  return (
    <motion.span
      initial={{ backgroundPosition: "200% 0" }}
      animate={{ backgroundPosition: "-200% 0" }}
      transition={{ duration: 3, delay, repeat: Infinity }}
      className="bg-gradient-to-r from-white via-rose/60 to-white bg-[length:200%_auto] bg-clip-text text-transparent"
    >
      {children}
    </motion.span>
  );
}
