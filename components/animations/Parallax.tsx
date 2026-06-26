"use client";

import { useMotionValue, useTransform, useViewportScroll, motion } from "framer-motion";
import { useEffect } from "react";

export function Parallax({ children, offset = 50 }: { children: React.ReactNode; offset?: number }) {
  const { scrollY } = useViewportScroll();
  const y = useTransform(scrollY, [0, 1000], [0, offset]);

  return (
    <motion.div style={{ y }}>
      {children}
    </motion.div>
  );
}
