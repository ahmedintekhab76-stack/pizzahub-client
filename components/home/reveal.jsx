"use client";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";

// Fades a section in the first time it is scrolled into view
export function Reveal({ children, className }) {
  return (
    <motion.section
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.5 }}
    >
      {children}
    </motion.section>
  );
}

// Children appear one after another
export function Stagger({ children, className }) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.1 }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className }) {
  return (
    <motion.div
      className={className}
      variants={{ hidden: { opacity: 0, y: 22 }, show: { opacity: 1, y: 0, transition: { duration: 0.45 } } }}
    >
      {children}
    </motion.div>
  );
}

// Words slide up one by one when the heading scrolls into view
export function SplitWords({ text, className }) {
  return (
    <span className={className} aria-label={text}>
      {text.split(" ").map((word, i) => (
        <span key={i} aria-hidden="true" className="inline-block overflow-hidden pb-[0.12em] align-bottom">
          <motion.span
            className="inline-block"
            initial={{ y: "110%" }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 0.8 }}
            transition={{ duration: 0.6, delay: i * 0.07, ease: [0.2, 0.7, 0.2, 1] }}
          >
            {word}
          </motion.span>
          {"\u00a0"}
        </span>
      ))}
    </span>
  );
}

// Same heading style for every section: small label, big title, text
export function SectionHeading({ eyebrow, title, text, href, linkLabel }) {
  return (
    <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
      <div>
        {eyebrow && <p className="mb-2 text-sm font-bold uppercase tracking-[0.18em] text-primary">{eyebrow}</p>}
        <h2 className="text-3xl font-extrabold sm:text-4xl"><SplitWords text={title} /></h2>
        {text && <p className="mt-2 max-w-xl text-muted">{text}</p>}
      </div>
      {href && (
        <Link href={href} className="group flex items-center gap-1 text-sm font-bold text-primary">
          {linkLabel}
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </Link>
      )}
    </div>
  );
}
