"use client";
import { motion } from "motion/react";

// A short fade when you move between pages (opacity only, so nothing jumps)
export default function Template({ children }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3, ease: "easeOut" }}>
      {children}
    </motion.div>
  );
}
