"use client";
import { ThemeProvider } from "next-themes";
import { MotionConfig } from "motion/react";
import { Toaster } from "sonner";

export function Providers({ children }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="light">
      {/* Turns movement off for people who prefer reduced motion */}
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
      <Toaster position="top-center" richColors />
    </ThemeProvider>
  );
}
