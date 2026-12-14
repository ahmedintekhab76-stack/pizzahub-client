import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

// Spinning pizza-slice loader
export function Loader({ label = "Loading..." }) {
  return (
    <div role="status" className="flex flex-col items-center gap-3 py-16 text-muted">
      <span className="size-10 animate-spin rounded-full border-4 border-border border-t-primary" />
      <span className="text-sm">{label}</span>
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
