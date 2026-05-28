import * as React from "react";
import { cn } from "@/lib/utils";

export const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, ...props }, ref) => (
    <textarea
      ref={ref}
      className={cn("min-h-28 w-full rounded-2xl border border-white/70 bg-white/72 px-4 py-3 text-sm shadow-sm shadow-slate-950/5 outline-none backdrop-blur-xl transition placeholder:text-slate-400 hover:border-accent-orange/45 focus:border-accent-orange focus:ring-4 focus:ring-orange-100", className)}
      {...props}
    />
  )
);
Textarea.displayName = "Textarea";
