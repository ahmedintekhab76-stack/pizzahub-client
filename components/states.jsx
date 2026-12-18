import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// Round loader in the pizza colours
export function Loader({ label = "Loading..." }) {
  return (
    <div role="status" className="flex flex-col items-center gap-4 py-16 text-muted">
      <span className="relative size-12">
        <span className="absolute inset-0 rounded-full border-4 border-border" />
        <span className="absolute inset-0 animate-spin rounded-full border-4 border-transparent border-r-accent border-t-primary" />
      </span>
      <span className="text-sm">{label}</span>
    </div>
  );
}

export function Skeleton({ className }) {
  return <div className={cn("skeleton rounded-xl", className)} />;
}

// Grey placeholder cards shown while menu items load
export function ItemGridSkeleton({ count = 6 }) {
  return (
    <div role="status" aria-label="Loading menu items" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, i) => (
        <Card key={i} className="overflow-hidden">
          <Skeleton className="aspect-[4/3] rounded-none" />
          <div className="space-y-3 p-4">
            <Skeleton className="h-5 w-2/3" />
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-9 w-full rounded-full" />
          </div>
        </Card>
      ))}
    </div>
  );
}

export function EmptyState({ title, children }) {
  return (
    <Card className="px-6 py-14 text-center">
      <h3 className="text-xl font-bold">{title}</h3>
      {children && <div className="mt-2 text-muted">{children}</div>}
    </Card>
  );
}

export function ErrorState({ message, retry }) {
  return (
    <EmptyState title="Something went wrong">
      <p>{message}</p>
      {retry && (
        <Button className="mt-4" onClick={retry}>
          Try again
        </Button>
      )}
    </EmptyState>
  );
}

// Shows loader or error first, then the real content
export function DataView({ state, label, children }) {
  if (state.error) return <ErrorState message={state.error} retry={state.reload} />;
  if (!state.data) return <Loader label={label} />;
  return children(state.data);
}

export function PageTitle({ title, children }) {
  return (
    <div className="mb-8">
      <h1 className="text-3xl font-extrabold sm:text-4xl">{title}</h1>
      {children && <p className="mt-2 max-w-2xl text-muted">{children}</p>}
    </div>
  );
}
