"use client";
import { motion } from "motion/react";

// Fades a section in the first time it is scrolled into view
export function Reveal({ children, className }) {
  return (
    <motion.section
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5 }}
    >
      {children}
    </motion.section>
  );
}

export function SectionHeading({ title, text }) {
  return (
    <div className="mb-8 text-center">
      <h2 className="text-3xl font-extrabold sm:text-4xl">{title}</h2>
      <p className="mt-2 text-muted">{text}</p>
    </div>
  );
}
