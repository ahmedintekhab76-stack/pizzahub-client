import Link from "next/link";
import { BadgeCheck, Clock, Search, ShieldCheck, Store, Truck, UtensilsCrossed, CalendarCheck } from "lucide-react";
import { Card } from "@/components/ui/card";
import { CATEGORIES } from "@/lib/utils";
import { Reveal, SectionHeading } from "./reveal";

const categoryImages = ["margherita.jpg", "veggie.jpg", "meat.jpg", "truffle.jpg", "bread.jpg", "cake.jpg"];

export function Categories() {
  return (
    <Reveal className="mx-auto max-w-7xl px-4 py-12">
      <SectionHeading title="Pizza Categories" text="What are you hungry for?" />
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
        {CATEGORIES.map((name, i) => (
          <Link key={name} href={`/menu?category=${encodeURIComponent(name)}`}>
            <Card className="h-full overflow-hidden text-center transition-transform hover:-translate-y-1">
              <img src={`/images/${categoryImages[i]}`} alt="" className="aspect-square w-full object-cover" />
              <p className="p-3 text-sm font-bold">{name}</p>
            </Card>
          </Link>
        ))}
      </div>
    </Reveal>
  );
}

function IconGrid({ items }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {items.map(({ icon: Icon, title, text }) => (
        <Card key={title} className="p-6">
          <Icon className="size-8 text-primary" />
          <h3 className="mt-4 text-lg font-bold">{title}</h3>
          <p className="mt-2 text-sm text-muted">{text}</p>
        </Card>
      ))}
    </div>
  );
}

export function WhyChoose() {
  return (
    <Reveal className="mx-auto max-w-7xl px-4 py-12">
      <SectionHeading title="Why Choose PizzaHub?" text="Simple ordering you can trust" />
      <IconGrid
        items={[
          { icon: Store, title: "Local restaurants", text: "Support pizza shops from your own area." },
          { icon: BadgeCheck, title: "Reviewed menus", text: "Every item is checked by an admin before you see it." },
          { icon: Clock, title: "Order ahead", text: "Pick the delivery date that suits you." },
          { icon: ShieldCheck, title: "Secure accounts", text: "Your orders are visible only to you and the restaurant." },
        ]}
      />
    </Reveal>
  );
}

export function HowItWorks() {
  return (
    <Reveal className="mx-auto max-w-7xl px-4 py-12">
      <SectionHeading title="How PizzaHub Works" text="Four steps to your next meal" />
      <IconGrid
        items={[
          { icon: Search, title: "1. Browse", text: "Search and filter the menu." },
          { icon: UtensilsCrossed, title: "2. Choose", text: "Open an item to see its details." },
          { icon: CalendarCheck, title: "3. Order", text: "Give a date and delivery address." },
          { icon: Truck, title: "4. Enjoy", text: "Track the status until the restaurant accepts." },
        ]}
      />
    </Reveal>
  );
}
