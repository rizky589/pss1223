"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { z } from "zod";
import { Eye, EyeOff, Lock, Mail, User } from "lucide-react";
import { authSchema } from "@/lib/schemas";
import { createClient } from "@/lib/supabase-browser";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type Values = z.infer<typeof authSchema>;

export function AuthForm({ mode, tone = "light" }: { mode: "login" | "register"; tone?: "light" | "dark" }) {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<Values>({
    resolver: zodResolver(authSchema)
  });

  async function onSubmit(values: Values) {
    const supabase = createClient();
    const result = mode === "login"
      ? await supabase.auth.signInWithPassword({ email: values.email, password: values.password })
      : await supabase.auth.signUp({
          email: values.email,
          password: values.password,
          options: { data: { full_name: values.full_name ?? "" } }
        });

    if (result.error) {
      toast.error(result.error.message);
      return;
    }
    toast.success(mode === "login" ? "Berhasil masuk." : "Akun berhasil dibuat. Cek email bila konfirmasi aktif.");
    router.push(mode === "login" ? "/admin" : "/login");
    router.refresh();
  }

  const isDark = tone === "dark";
  const labelClass = cn("grid gap-2 text-sm font-bold", isDark ? "text-white/72" : "text-slate-700");
  const inputClass = cn(
    "h-12",
    isDark
      ? "border-2 border-white/14 bg-white/5 px-4 text-white placeholder:text-white/32 transition hover:border-fuchsia-300/60 hover:bg-white/8 hover:shadow-[0_0_18px_rgba(217,70,239,.18)] focus:border-fuchsia-400 focus:ring-fuchsia-400/25"
      : "pl-10"
  );
  const iconClass = cn("absolute left-3 top-3 h-5 w-5", isDark ? "hidden" : "text-slate-400");

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4">
      {mode === "register" && (
        <label className={labelClass}>
          Nama lengkap
          <div className="relative"><User className={iconClass} /><Input className={inputClass} {...register("full_name")} /></div>
          {errors.full_name && <span className="text-xs text-red-600">{errors.full_name.message}</span>}
        </label>
      )}
      <label className={labelClass}>
        {isDark ? "Username" : "Email"}
        <div className="relative"><Mail className={iconClass} /><Input className={inputClass} type="email" placeholder={isDark ? "Enter your username" : undefined} {...register("email")} /></div>
        {errors.email && <span className="text-xs text-red-600">{errors.email.message}</span>}
      </label>
      <label className={labelClass}>
        Password
        <div className="relative">
          <Lock className={iconClass} />
          <Input className={cn(inputClass, "pr-12")} type={showPassword ? "text" : "password"} placeholder={isDark ? "Enter your password" : undefined} {...register("password")} />
          <button
            type="button"
            onClick={() => setShowPassword((value) => !value)}
            className={cn(
              "absolute right-3 top-2.5 rounded-lg p-1 transition",
              isDark ? "text-white/45 hover:bg-white/10 hover:text-white" : "text-slate-400 hover:bg-slate-100 hover:text-primary"
            )}
            aria-label={showPassword ? "Sembunyikan password" : "Tampilkan password"}
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>
        {errors.password && <span className="text-xs text-red-600">{errors.password.message}</span>}
      </label>
      <Button
        disabled={isSubmitting}
        variant="accent"
        className={cn("mt-2", isDark && "bg-gradient-to-r from-fuchsia-500 to-purple-700 text-white shadow-[0_0_28px_rgba(217,70,239,.28)] hover:from-fuchsia-400 hover:to-purple-600")}
      >
        {isSubmitting ? "Memproses..." : mode === "login" ? "Masuk" : "Daftar"}
      </Button>
    </form>
  );
}
