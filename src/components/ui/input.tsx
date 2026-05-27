import * as React from "react";
import { cn } from "@/lib/utils";

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => (
    <input
      ref={ref}
      className={cn("h-11 w-full rounded-2xl border border-slate-200 bg-white/80 px-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-accent-blue focus:ring-4 focus:ring-blue-100", className)}
      {...props}
    />
  )
);
Input.displayName = "Input";
