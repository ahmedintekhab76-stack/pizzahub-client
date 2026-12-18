"use client";
import Link from "next/link";
import { ArrowUpRight, BadgeCheck, CalendarCheck, Clock, Crown, Search, ShieldCheck, Store, Truck, UtensilsCrossed } from "lucide-react";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/magnetic";
import { Photo } from "@/components/photo";
import { SpotCard } from "@/components/spot-card";
import { CATEGORIES } from "@/lib/utils";
import { Reveal, SectionHeading, Stagger, StaggerItem } from "./reveal";

const categoryImages = ["margherita.jpg", "veggie.jpg", "meat.jpg", "truffle.jpg", "bread.jpg", "cake.jpg"];

// Slow moving strip of the six categories
export function Marquee() {
  const row = (hidden) => (
    <div className="flex shrink-0 items-center" aria-hidden={hidden}>
      {CATEGORIES.map((name) => (
        <span key={name} className="flex items-center gap-8 pr-8 font-display text-xl font-bold">
          {name}
          <span className="size-2 rounded-full bg-ember" />
        </span>
      ))}
    </div>
  );
  return (
    <div className="marquee overflow-hidden border-y border-border bg-card/60 py-4">
      <div className="marquee-track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}

export function Categories() {
  return (
    <Reveal className="mx-auto max-w-7xl px-4 py-12">
      <SectionHeading eyebrow="Explore" title="Pizza Categories" text="What are you hungry for?" />
      <Stagger className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
        {CATEGORIES.map((name, i) => (
          <StaggerItem key={name} className="h-full">
            <Link href={`/menu?category=${encodeURIComponent(name)}`} className="group relative block aspect-[3/4] overflow-hidden rounded-2xl border border-border">
              <Photo src={`/images/${categoryImages[i]}`} className="photo-warm size-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/20 to-transparent" />
              <span className="absolute left-3 top-3 font-display text-sm font-bold text-white/80">0{i + 1}</span>
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3 text-white">
                <span className="font-display text-lg font-bold leading-tight">{name}</span>
                <ArrowUpRight className="size-5 shrink-0 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
              </div>
            </Link>
          </StaggerItem>
        ))}
      </Stagger>
    </Reveal>
  );
}

const reasons = [
  { icon: Store, title: "Local restaurants", text: "Support pizza shops from your own area. Every vendor is a real restaurant owner.", big: true },
  { icon: BadgeCheck, title: "Reviewed menus", text: "Every item is checked by an admin before you see it." },
  { icon: Clock, title: "Order ahead", text: "Pick the delivery date that suits you." },
  { icon: ShieldCheck, title: "Secure accounts", text: "Your orders are visible only to you and the restaurant." },
  { icon: Crown, title: "Premium shops first", text: "Restaurants with a Premium plan are featured on the home page." },
  { icon: Truck, title: "Clear order status", text: "Follow every order from pending to accepted on a simple timeline.", big: true },
];

export function WhyChoose() {
  return (
    <Reveal className="mx-auto max-w-7xl px-4 py-12">
      <SectionHeading eyebrow="Why us" title="Why Choose PizzaHub?" text="Simple ordering you can trust." />
      <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {reasons.map(({ icon: Icon, title, text, big }, i) => (
          <StaggerItem key={title} className={big ? "lg:col-span-2" : ""}>
            <SpotCard className={`h-full p-6 ${i === 0 ? "border-transparent bg-ember text-white" : ""}`}>
              <Icon className={`size-8 ${i === 0 ? "text-white" : "text-primary"}`} />
              <h3 className="mt-4 text-xl font-bold">{title}</h3>
              <p className={`mt-2 text-sm ${i === 0 ? "text-white/85" : "text-muted"}`}>{text}</p>
            </SpotCard>
          </StaggerItem>
        ))}
      </Stagger>
    </Reveal>
  );
}

const steps = [
  { icon: Search, title: "Browse", text: "Search and filter the menu." },
  { icon: UtensilsCrossed, title: "Choose", text: "Open an item to see its details." },
  { icon: CalendarCheck, title: "Order", text: "Give a date and delivery address." },
  { icon: Truck, title: "Enjoy", text: "Track the status until the restaurant accepts." },
];

export function HowItWorks() {
  return (
    <Reveal className="mx-auto max-w-7xl px-4 py-12">
      <SectionHeading eyebrow="Simple" title="How PizzaHub Works" text="Four steps to your next meal." />
      <div className="relative grid gap-8 md:grid-cols-4">
        {/* The line draws itself when you scroll here */}
        <motion.div
          className="absolute left-[12.5%] right-[12.5%] top-7 hidden h-0.5 origin-left bg-ember md:block"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1.1, ease: "easeOut" }}
        />
        {steps.map(({ icon: Icon, title, text }, i) => (
          <div key={title} className="relative text-center">
            <div className="relative z-10 mx-auto flex size-14 items-center justify-center rounded-full border-2 border-primary bg-bg text-primary">
              <Icon className="size-6" />
            </div>
            <h3 className="mt-4 text-xl font-bold">{i + 1}. {title}</h3>
            <p className="mx-auto mt-1 max-w-[16rem] text-sm text-muted">{text}</p>
          </div>
        ))}
      </div>
    </Reveal>
  );
}

export function FinalCta() {
  return (
    <Reveal className="mx-auto max-w-7xl px-4 py-12">
      <div className="relative overflow-hidden rounded-3xl bg-ember p-8 text-white sm:p-14">
        <div className="absolute -right-16 -top-16 size-64 rounded-full bg-white/15 blur-2xl" />
        <div className="absolute -bottom-20 left-1/3 size-60 rounded-full bg-black/20 blur-3xl" />
        <div className="relative max-w-xl">
          <h2 className="text-3xl font-extrabold sm:text-4xl">Hungry yet?</h2>
          <p className="mt-3 text-white/85">Pick a pizza, choose a date and let the restaurant do the rest.</p>
          <Magnetic className="mt-6">
            <Button asChild className="bg-white text-[#8f1f10] shadow-none hover:bg-white">
              <Link href="/menu">Explore Pizza Menu</Link>
            </Button>
          </Magnetic>
        </div>
      </div>
    </Reveal>
  );
}
