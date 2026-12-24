"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { Pizza } from "lucide-react";

// 1) Ripple: a circle spreads from the click point of any ".fx-ripple" button
function useRipple() {
  useEffect(() => {
    function press(event) {
      const target = event.target.closest?.(".fx-ripple");
      if (!target || target.disabled) return;
      const box = target.getBoundingClientRect();
      const size = Math.max(box.width, box.height) * 2;
      const dot = document.createElement("span");
      dot.className = "ripple";
      dot.style.width = dot.style.height = `${size}px`;
      dot.style.left = `${event.clientX - box.left - size / 2}px`;
      dot.style.top = `${event.clientY - box.top - size / 2}px`;
      target.appendChild(dot);
      dot.addEventListener("animationend", () => dot.remove());
    }
    document.addEventListener("pointerdown", press);
    return () => document.removeEventListener("pointerdown", press);
  }, []);
}

// 2) A warm light that follows the mouse (desktop only)
function CursorGlow() {
  const x = useMotionValue(-500);
  const y = useMotionValue(-500);
  const sx = useSpring(x, { stiffness: 90, damping: 20 });
  const sy = useSpring(y, { stiffness: 90, damping: 20 });
  const [on, setOn] = useState(false);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setOn(true);
    const move = (e) => {
      x.set(e.clientX - 220);
      y.set(e.clientY - 220);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [x, y]);

  if (!on) return null;
  return (
    <motion.div
      aria-hidden="true"
      style={{ x: sx, y: sy }}
      className="pointer-events-none fixed left-0 top-0 z-[60] size-[440px] rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--accent)_14%,transparent),transparent_65%)]"
    />
  );
}

// 3) Opening screen: shown once per visit, then the circle shrinks away
function Intro() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("ph-intro") === "1";
      sessionStorage.setItem("ph-intro", "1");
    } catch {}
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen || reduce) return setShow(false);
    const timer = setTimeout(() => setShow(false), 1700);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="intro"
          className="intro-failsafe fixed inset-0 z-[80] grid place-items-center bg-bg"
          initial={{ clipPath: "circle(150% at 50% 50%)" }}
          exit={{ clipPath: "circle(0% at 50% 50%)", transition: { duration: 0.75, ease: [0.76, 0, 0.24, 1] } }}
        >
          <div className="flex flex-col items-center gap-4">
            <motion.div
              initial={{ rotate: -200, scale: 0 }}
              animate={{ rotate: 0, scale: 1 }}
              transition={{ type: "spring", stiffness: 120, damping: 12 }}
              className="flex size-20 items-center justify-center rounded-full bg-ember text-white"
            >
              <Pizza className="size-10" />
            </motion.div>
            <div className="flex overflow-hidden font-display text-5xl font-extrabold">
              {"PizzaHub".split("").map((letter, i) => (
                <motion.span
                  key={i}
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ delay: 0.25 + i * 0.05, duration: 0.5, ease: [0.2, 0.7, 0.2, 1] }}
                  className={i >= 5 ? "text-primary" : ""}
                >
                  {letter}
                </motion.span>
              ))}
            </div>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }} className="text-sm font-semibold tracking-[0.3em] text-muted">
              HOT &amp; FRESH
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function MotionFx() {
  useRipple();
  return (
    <>
      <CursorGlow />
      <Intro />
    </>
  );
}
