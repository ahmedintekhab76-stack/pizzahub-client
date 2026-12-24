import Link from "next/link";
import { ArrowRight, MapPin, Star, Store } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Photo } from "@/components/photo";
import { SpotCard } from "@/components/spot-card";
import { money } from "@/lib/utils";

// Every card has the same height and image size
export function ItemCard({ item }) {
  return (
    <SpotCard className="group flex h-full flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-primary/60">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Photo
          src={item.images?.[0]}
          alt={item.itemName}
          className="photo-warm size-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-black/60 to-transparent" />
        <span className="absolute left-3 top-3 rounded-full bg-black/60 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur">
          {item.category}
        </span>
        {item.premium && (
          <span className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-ember px-2.5 py-1 text-xs font-bold text-white">
            <Star className="size-3 fill-current" /> Premium
          </span>
        )}
        <span className="absolute bottom-3 right-3 rounded-full bg-ember px-3 py-1 text-sm font-bold text-white">
          {money(item.price)}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="line-clamp-1 text-lg font-bold">{item.itemName}</h3>
        <p className="flex items-center gap-1.5 text-sm text-muted">
          <Store className="size-4 shrink-0" /> <span className="line-clamp-1">{item.vendor?.businessName || item.vendor?.name}</span>
        </p>
        <p className="flex items-center gap-1.5 text-sm text-muted">
          <MapPin className="size-4 shrink-0" /> <span className="line-clamp-1">{item.location}</span>
        </p>
        {/* A logged-out visitor is redirected to Sign In by the details page */}
        <Button asChild size="sm" fx="arrow" className="mt-auto">
          <Link href={`/menu/${item._id}`}>View Details <ArrowRight className="size-4" /></Link>
        </Button>
      </div>
    </SpotCard>
  );
}

export const gridClass = "grid gap-6 sm:grid-cols-2 lg:grid-cols-3";
