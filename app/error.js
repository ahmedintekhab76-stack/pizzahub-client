"use client";
import { ErrorState } from "@/components/states";

export default function Error({ reset }) {
  return (
    <div className="mx-auto max-w-xl px-4 py-16">
      <ErrorState message="This page could not be loaded." retry={reset} />
    </div>
  );
}
