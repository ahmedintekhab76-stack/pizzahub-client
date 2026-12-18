"use client";
import { ThemeProvider, useTheme } from "next-themes";
import { MotionConfig } from "motion/react";
import { Toaster } from "sonner";

function ThemedToaster() {
  const { resolvedTheme } = useTheme();
  return <Toaster position="top-center" richColors theme={resolvedTheme === "light" ? "light" : "dark"} />;
}

export function Providers({ children }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
      {/* Turns movement off for people who prefer reduced motion */}
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
      <ThemedToaster />
    </ThemeProvider>
  );
}
