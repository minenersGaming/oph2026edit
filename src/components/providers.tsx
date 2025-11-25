"use client";

import { ThemeProvider } from "./theme-provider";
import { ToastContainer } from "react-toastify";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <ToastContainer position="top-right" autoClose={2500} />
      {children}
    </ThemeProvider>
  );
}
