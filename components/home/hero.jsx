"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { BadgeCheck, Dices, Store, Timer, Truck } from "lucide-react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/magnetic";
import { Photo } from "@/components/photo";

export function Hero() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  // The pizza tilts towards the mouse
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [9, -9]), { stiffness: 110, damping: 14 });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-11, 11]), { stiffness: 110, damping: 14 });

  function tilt(event) {
    if (event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    mx.set((event.clientX - box.left) / box.width - 0.5);
    my.set((event.clientY - box.top) / box.height - 0.5);
  }
  function untilt() {
    mx.set(0);
    my.set(0);
  }

  // "Surprise me" opens a random menu item
  async function surprise() {
    setBusy(true);
    try {
      const data = await api("/api/menu?limit=24", { auth: false });
      if (!data.items.length) return toast.info("No menu items yet");
      const pick = data.items[Math.floor(Math.random() * data.items.length)];
      router.push(`/menu/${pick._id}`);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 md:grid-cols-[1.05fr_0.95fr] md:py-24">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-sm font-semibold">
            <span className="size-2 rounded-full bg-primary" /> Wood-fired taste, delivered fresh
          </p>
          <h1 className="text-5xl font-extrabold leading-[1.02] sm:text-6xl lg:text-7xl" aria-label="Hot and Fresh Pizza Delivered to Your Door">
            {[["Hot"], ["&"], ["Fresh"], ["Pizza", "text-ember"], ["Delivered"], ["to"], ["Your"], ["Door"]].map(([word, style], i) => (
              <span key={i} aria-hidden="true" className="inline-block overflow-hidden pb-[0.12em] align-bottom">
                <motion.span
                  className={`inline-block ${style || ""}`}
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.7, delay: 0.2 + i * 0.07, ease: [0.2, 0.7, 0.2, 1] }}
                >
                  {word}
                </motion.span>
                {"\u00a0"}
              </span>
            ))}
          </h1>
          <p className="mt-6 max-w-lg text-lg text-muted">
            Find local pizza shops, compare their menus and order your favourite slice for the day you want.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Magnetic>
              <Button asChild fx="pulse">
                <Link href="/menu">Explore Pizza Menu</Link>
              </Button>
            </Magnetic>
            <Magnetic>
              <Button variant="outline" fx="wiggle" onClick={surprise} disabled={busy}>
                <Dices className="size-4" /> {busy ? "Picking..." : "Surprise me"}
              </Button>
            </Magnetic>
          </div>

          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-muted">
            <li className="flex items-center gap-2"><Store className="size-4 text-primary" /> Local shops</li>
            <li className="flex items-center gap-2"><BadgeCheck className="size-4 text-primary" /> Admin-approved menus</li>
            <li className="flex items-center gap-2"><Truck className="size-4 text-primary" /> Order for any date</li>
          </ul>
        </motion.div>

        <div className="relative mx-auto w-full max-w-md" onPointerMove={tilt} onPointerLeave={untilt}>
          <div className="ring-spin absolute -inset-3 rounded-full bg-[conic-gradient(from_0deg,var(--primary),var(--accent),transparent_55%,var(--primary))] opacity-80" />
          <motion.div
            style={{ rotateX, rotateY, transformPerspective: 900 }}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative aspect-square overflow-hidden rounded-full border-[8px] border-bg shadow-2xl"
          >
            <Photo src="/images/pepperoni.jpg" alt="Pepperoni pizza" className="photo-warm size-full object-cover" />
          </motion.div>

          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -left-2 top-8 flex items-center gap-2 rounded-2xl border border-border bg-card/90 px-3 py-2 text-sm font-bold shadow-xl backdrop-blur sm:-left-8"
          >
            <Timer className="size-4 text-primary" /> Order ahead
          </motion.div>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -right-2 bottom-10 flex items-center gap-2 rounded-2xl border border-border bg-card/90 px-3 py-2 text-sm font-bold shadow-xl backdrop-blur sm:-right-6"
          >
            <BadgeCheck className="size-4 text-primary" /> Chef approved
          </motion.div>
        </div>
      </div>
    </section>
  );
}
