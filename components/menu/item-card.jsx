import Link from "next/link";
import { MapPin, Store } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { money } from "@/lib/utils";

// Every card has the same height and image size
export function ItemCard({ item }) {
  return (
    <Card className="flex h-full flex-col overflow-hidden">
      <img src={item.images?.[0]} alt={item.itemName} className="aspect-[4/3] w-full object-cover" />
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex flex-wrap gap-2">
          <Badge>{item.category}</Badge>
          {item.premium && <Badge variant="premium">Premium</Badge>}
        </div>
        <div className="flex items-start justify-between gap-3">
          <h3 className="line-clamp-1 text-lg font-bold">{item.itemName}</h3>
          <span className="font-bold text-primary">{money(item.price)}</span>
        </div>
        <p className="flex items-center gap-1.5 text-sm text-muted">
          <Store className="size-4" /> {item.vendor?.businessName || item.vendor?.name}
        </p>
        <p className="flex items-center gap-1.5 text-sm text-muted">
          <MapPin className="size-4" /> {item.location}
        </p>
        {/* A logged-out visitor is redirected to Sign In by the details page */}
        <Button asChild size="sm" className="mt-auto">
          <Link href={`/menu/${item._id}`}>View Details</Link>
        </Button>
      </div>
    </Card>
  );
}

export const gridClass = "grid gap-6 sm:grid-cols-2 lg:grid-cols-3";
