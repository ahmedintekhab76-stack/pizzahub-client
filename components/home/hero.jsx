"use client";
import Link from "next/link";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="overflow-hidden bg-[#8f1f10] text-[#fff7ec]">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:py-24">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <h1 className="text-4xl font-extrabold leading-[1.05] sm:text-6xl">
            Hot &amp; Fresh Pizza Delivered to Your Door
          </h1>
          <p className="mt-5 max-w-md text-lg text-[#ffe3c7]">
            Find local pizza shops, compare their menus and order your favourite slice for the day you want.
          </p>
          <Button asChild className="mt-8 bg-[#f28c22] text-[#2a1a14] hover:bg-[#ffa23f]">
            <Link href="/menu">Explore Pizza Menu</Link>
          </Button>
        </motion.div>
        <motion.div
          className="mx-auto w-full max-w-md overflow-hidden rounded-full border-[10px] border-[#f28c22]"
          initial={{ opacity: 0, rotate: -25 }}
          animate={{ opacity: 1, rotate: 0 }}
          transition={{ duration: 0.9 }}
        >
          <img src="/images/pepperoni.jpg" alt="Pepperoni pizza" className="aspect-square w-full object-cover" />
        </motion.div>
      </div>
    </section>
  );
}
