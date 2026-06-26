"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface FloatingHeartProps {
  delay?: number;
  duration?: number;
}

export function FloatingHeart({ delay = 0, duration = 4 }: FloatingHeartProps) {
  const [left, setLeft] = useState("50%");
  const startY = 120;
  const endY = -20;

  useEffect(() => {
    setLeft(`${10 + Math.random() * 80}%`);
  }, []);

  return (
    <motion.div
      className="pointer-events-none fixed text-2xl"
      style={{ left }}
      initial={{ y: startY, opacity: 1 }}
      animate={{ y: endY, opacity: 0 }}
      transition={{ duration, delay, ease: "easeOut" }}
    >
      💖
    </motion.div>
  );
}
