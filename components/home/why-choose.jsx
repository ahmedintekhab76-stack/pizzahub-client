"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, BadgeCheck, Check, Clock, Crown, MapPin, ShieldCheck, Store, Truck, X } from "lucide-react";
import { api } from "@/lib/api";
import { money } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Photo } from "@/components/photo";
import { Reveal, SectionHeading, Stagger, StaggerItem } from "./reveal";

/* ---------- The small "live" content shown inside each opened card ---------- */

// Local restaurants: real areas from the menu
function LocalPanel() {
  const [areas, setAreas] = useState(null);
  useEffect(() => {
    api("/api/menu/locations", { auth: false }).then(setAreas).catch(() => setAreas([]));
  }, []);
  return (
    <div>
      <p className="mb-3 text-sm text-muted">Pick an area and see what the shops there are cooking:</p>
      <div className="flex flex-wrap gap-2">
        {areas === null && [1, 2, 3, 4].map((n) => <span key={n} className="skeleton h-9 w-28 rounded-full" />)}
        {areas?.map((area, i) => (
          <motion.div key={area} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.05 }}>
            <Link href={`/menu?location=${encodeURIComponent(area)}`} className="flex items-center gap-1.5 rounded-full border border-border px-3.5 py-2 text-sm font-semibold transition-colors hover:border-primary hover:text-primary">
              <MapPin className="size-4 text-primary" /> {area}
            </Link>
          </motion.div>
        ))}
        {areas?.length === 0 && <p className="text-sm text-muted">Shops will appear here soon.</p>}
      </div>
    </div>
  );
}

// Reviewed menus: the three steps every item goes through
function ReviewedPanel() {
  const steps = [
    ["Vendor adds an item", "The restaurant uploads a photo, price and description."],
    ["Admin reviews it", "An admin checks it. Items that do not fit are rejected."],
    ["It appears on the menu", "Only approved items are visible to customers."],
  ];
  return (
    <ol className="space-y-4">
      {steps.map(([title, text], i) => (
        <motion.li key={title} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + i * 0.2 }} className="flex gap-4">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-ember font-bold text-white">{i + 1}</span>
          <div>
            <p className="font-bold">{title}</p>
            <p className="text-sm text-muted">{text}</p>
          </div>
        </motion.li>
      ))}
    </ol>
  );
}

// Order ahead: choose a day (just a preview, the real date is chosen on the item page)
function OrderAheadPanel() {
  const [pick, setPick] = useState(1);
  const days = [0, 1, 2, 3, 4].map((n) => {
    const d = new Date(Date.now() + n * 86400000);
    return { n, day: d.toLocaleDateString("en-US", { weekday: "short" }), date: d.getDate(), month: d.toLocaleDateString("en-US", { month: "short" }) };
  });
  return (
    <div>
      <p className="mb-3 text-sm text-muted">Try it: tap the day you want your pizza.</p>
      <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
        {days.map((d) => (
          <motion.button
            key={d.n}
            whileTap={{ scale: 0.92 }}
            onClick={() => setPick(d.n)}
            className={`min-w-16 rounded-2xl border px-3 py-3 text-center transition-colors ${pick === d.n ? "border-transparent bg-ember text-white" : "border-border hover:border-primary"}`}
          >
            <span className="block text-xs font-semibold opacity-80">{d.n === 0 ? "Today" : d.day}</span>
            <span className="block font-display text-2xl font-extrabold">{d.date}</span>
            <span className="block text-xs opacity-80">{d.month}</span>
          </motion.button>
        ))}
      </div>
      <p className="mt-3 text-sm font-semibold text-primary">Your order will be planned for {days[pick].day} {days[pick].date} {days[pick].month}.</p>
    </div>
  );
}

// Secure accounts: what protects you
function SecurePanel() {
  const points = [
    "Sign in with email or Google",
    "Three separate roles: customer, vendor and admin",
    "Only you and the restaurant can open your order",
    "Blocked accounts are stopped immediately",
  ];
  return (
    <ul className="space-y-3">
      {points.map((point, i) => (
        <motion.li key={point} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.15 }} className="flex items-center gap-3">
          <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2 + i * 0.15, type: "spring", stiffness: 300 }} className="flex size-7 items-center justify-center rounded-full bg-primary/15 text-primary">
            <Check className="size-4" />
          </motion.span>
          <span className="font-medium">{point}</span>
        </motion.li>
      ))}
    </ul>
  );
}

// Premium shops first: the top three featured items right now
function PremiumPanel() {
  const [items, setItems] = useState(null);
  useEffect(() => {
    api("/api/menu?sort=featured&limit=3", { auth: false }).then((d) => setItems(d.items)).catch(() => setItems([]));
  }, []);
  return (
    <div>
      <p className="mb-3 text-sm text-muted">Featured right now from Premium restaurants:</p>
      <div className="grid gap-3 sm:grid-cols-3">
        {items === null && [1, 2, 3].map((n) => <span key={n} className="skeleton h-40 rounded-2xl" />)}
        {items?.map((item, i) => (
          <motion.div key={item._id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
            <Link href={`/menu/${item._id}`} className="group block overflow-hidden rounded-2xl border border-border transition-colors hover:border-primary">
              <div className="aspect-[4/3] overflow-hidden">
                <Photo src={item.images?.[0]} alt={item.itemName} className="photo-warm size-full object-cover transition-transform duration-500 group-hover:scale-110" />
              </div>
              <div className="p-3">
                <p className="line-clamp-1 font-bold">{item.itemName}</p>
                <p className="line-clamp-1 text-xs text-muted">{item.vendor?.businessName || item.vendor?.name}</p>
                <p className="mt-1 font-bold text-primary">{money(item.price)}</p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// Clear order status: a looping demo of the timeline
function StatusPanel() {
  const labels = ["Order placed", "Pending", "Accepted"];
  const [step, setStep] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => setStep((s) => (s + 1) % 4), 1300);
    return () => clearInterval(timer);
  }, []);
  const done = Math.min(step, 2);
  return (
    <div>
      <p className="mb-5 text-sm text-muted">This is what you will see for every order (live demo):</p>
      <div className="relative flex justify-between">
        <div className="absolute left-5 right-5 top-5 h-1 rounded bg-border" />
        <motion.div className="absolute left-5 top-5 h-1 rounded bg-ember" animate={{ width: `calc(${(done / 2) * 100}% - ${done === 2 ? 40 : 0}px)` }} transition={{ duration: 0.6 }} />
        {labels.map((label, i) => (
          <div key={label} className="relative z-10 flex flex-col items-center gap-2 text-center">
            <motion.span animate={{ scale: i === done ? 1.2 : 1 }} className={`flex size-10 items-center justify-center rounded-full border-2 font-bold transition-colors ${i <= done ? "border-transparent bg-ember text-white" : "border-border bg-card text-muted"}`}>
              {i <= done ? <Check className="size-5" /> : i + 1}
            </motion.span>
            <span className={`text-sm font-semibold ${i <= done ? "" : "text-muted"}`}>{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const reasons = [
  { id: "local", icon: Store, title: "Local restaurants", text: "Support pizza shops from your own area. Every vendor is a real restaurant owner.", big: true, Panel: LocalPanel, cta: { href: "/menu", label: "Browse all shops' food" } },
  { id: "reviewed", icon: BadgeCheck, title: "Reviewed menus", text: "Every item is checked by an admin before you see it.", Panel: ReviewedPanel, cta: { href: "/menu", label: "See the approved menu" } },
  { id: "ahead", icon: Clock, title: "Order ahead", text: "Pick the delivery date that suits you.", Panel: OrderAheadPanel, cta: { href: "/menu", label: "Choose a pizza" } },
  { id: "secure", icon: ShieldCheck, title: "Secure accounts", text: "Your orders are visible only to you and the restaurant.", Panel: SecurePanel, cta: { href: "/sign-up", label: "Create my account" } },
  { id: "premium", icon: Crown, title: "Premium shops first", text: "Restaurants with a Premium plan are featured on the home page.", Panel: PremiumPanel, cta: { href: "/menu?sort=featured", label: "See featured food" } },
  { id: "status", icon: Truck, title: "Clear order status", text: "Follow every order from pending to accepted on a simple timeline.", big: true, Panel: StatusPanel, cta: { href: "/dashboard/customer/orders", label: "Go to my orders" } },
];

function spotlight(event) {
  const box = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--mx", `${event.clientX - box.left}px`);
  event.currentTarget.style.setProperty("--my", `${event.clientY - box.top}px`);
}

export function WhyChoose() {
  const [openId, setOpenId] = useState(null);
  const [mounted, setMounted] = useState(false);
  const current = reasons.find((r) => r.id === openId);
  useEffect(() => setMounted(true), []);

  // Escape closes the card and the page behind does not scroll
  useEffect(() => {
    if (!openId) return;
    const key = (e) => e.key === "Escape" && setOpenId(null);
    window.addEventListener("keydown", key);
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", key);
      document.body.style.overflow = old;
    };
  }, [openId]);

  return (
    <Reveal className="mx-auto max-w-7xl px-4 py-12">
      <SectionHeading eyebrow="Why us" title="Why Choose PizzaHub?" text="Tap any card to see how it works." />
      <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {reasons.map(({ id, icon: Icon, title, text, big }, i) => {
          const hot = i === 0;
          return (
            <StaggerItem key={id} className={big ? "lg:col-span-2" : ""}>
              <motion.div
                layoutId={`why-${id}`}
                role="button"
                tabIndex={0}
                aria-haspopup="dialog"
                onClick={() => setOpenId(id)}
                onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), setOpenId(id))}
                onPointerMove={spotlight}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.98 }}
                style={{ borderRadius: 20 }}
                className={`spot group h-full cursor-pointer border p-6 ${hot ? "border-transparent bg-ember text-white" : "border-border bg-card"}`}
              >
                <motion.div layoutId={`why-icon-${id}`} className="w-fit">
                  <Icon className={`size-8 ${hot ? "text-white" : "text-primary"}`} />
                </motion.div>
                <motion.h3 layoutId={`why-title-${id}`} className="mt-4 text-xl font-bold">{title}</motion.h3>
                <p className={`mt-2 text-sm ${hot ? "text-white/85" : "text-muted"}`}>{text}</p>
                <p className={`mt-4 flex items-center gap-1 text-sm font-bold ${hot ? "text-white" : "text-primary"}`}>
                  Explore <ArrowRight className="size-4 transition-transform group-hover:translate-x-1.5" />
                </p>
              </motion.div>
            </StaggerItem>
          );
        })}
      </Stagger>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {current && (
              <div className="fixed inset-0 z-[65] grid place-items-center p-4" key="why-modal">
                <motion.div
                  className="absolute inset-0 bg-black/70 backdrop-blur-sm"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setOpenId(null)}
                />
                <motion.div
                  layoutId={`why-${current.id}`}
                  role="dialog"
                  aria-modal="true"
                  aria-label={current.title}
                  style={{ borderRadius: 24 }}
                  className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto border border-border bg-card p-6 shadow-2xl sm:p-8"
                >
                  <button
                    onClick={() => setOpenId(null)}
                    aria-label="Close"
                    className="absolute right-4 top-4 flex size-9 items-center justify-center rounded-full border border-border transition-all hover:rotate-90 hover:border-primary hover:text-primary"
                  >
                    <X className="size-4" />
                  </button>
                  <div className="flex items-center gap-3">
                    <motion.div layoutId={`why-icon-${current.id}`} className="flex size-12 items-center justify-center rounded-2xl bg-ember text-white">
                      <current.icon className="size-6" />
                    </motion.div>
                    <motion.h3 layoutId={`why-title-${current.id}`} className="text-2xl font-extrabold">{current.title}</motion.h3>
                  </div>
                  <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.2 } }} exit={{ opacity: 0, transition: { duration: 0.1 } }}>
                    <p className="mb-6 mt-3 text-muted">{current.text}</p>
                    <current.Panel />
                    <div className="mt-7">
                      <Button asChild fx="arrow" onClick={() => setOpenId(null)}>
                        <Link href={current.cta.href}>
                          {current.cta.label} <ArrowRight className="size-4" />
                        </Link>
                      </Button>
                    </div>
                  </motion.div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </Reveal>
  );
}
