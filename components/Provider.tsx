"use client";

import type { ReactNode } from "react";
import { ThemeProvider } from "next-themes";

// light and dark mode for the whole site
export default function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      {children}
    </ThemeProvider>
  );
}