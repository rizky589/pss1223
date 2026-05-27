"use client";

import { Toaster } from "sonner";
import { ProgressBar } from "./progress-bar";
import { GsapSoft } from "@/components/motion/gsap-soft";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ProgressBar />
      <GsapSoft />
      {children}
      <Toaster richColors position="top-center" closeButton />
    </>
  );
}
