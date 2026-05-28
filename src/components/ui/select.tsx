import * as React from "react";
import { cn } from "@/lib/utils";

export const Select = React.forwardRef<HTMLSelectElement, React.SelectHTMLAttributes<HTMLSelectElement>>(
  ({ className, children, ...props }, ref) => (
    <select
      ref={ref}
      className={cn("h-11 w-full rounded-2xl border border-white/70 bg-white/72 px-4 text-sm shadow-sm shadow-slate-950/5 outline-none backdrop-blur-xl transition hover:border-accent-orange/45 focus:border-accent-orange focus:ring-4 focus:ring-orange-100", className)}
      {...props}
    >
      {children}
    </select>
  )
);
Select.displayName = "Select";
