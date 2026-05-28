"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const links = [
  { href: "/", label: "Beranda" },
  { href: "/kegiatan", label: "Kegiatan" },
  { href: "/materi-epss", label: "Materi EPSS" },
  { href: "/feedback", label: "Feedback" }
];

export function PublicNav() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-white/25 bg-white/72 pt-[env(safe-area-inset-top)] shadow-sm shadow-slate-950/10 backdrop-blur-2xl">
      <div className="mx-auto flex min-h-16 w-full max-w-7xl items-center justify-between gap-0 px-3 sm:px-4 lg:px-8">
        <Link href="/" className="flex items-center gap-0 font-black text-primary">
          <span className="flex h-16 w-16 shrink-0 items-center justify-center">
            <Image
              src="/bps.png"
              alt="Logo BPS"
              width={85}
              height={85}
              className="h-full w-full object-contain"
              priority
            />
          </span>
          <span className="-ml-2 leading-tight">
            <span className="block text-xs font-black italic text-[#0b2a5b]">Badan Pusat Statistik</span>
            <span className="block text-xs font-black italic text-[#0b2a5b]">Kabupaten Labuhanbatu Utara</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-2xl px-4 py-2 text-sm font-bold text-slate-600 transition hover:bg-white hover:text-accent-orange"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <Button asChild variant="outline">
            <Link href="/login">Login</Link>
          </Button>
        </div>

        <button
          className="rounded-2xl border border-slate-200 bg-white p-2 lg:hidden"
          onClick={() => setOpen(true)}
          aria-label="Buka menu"
        >
          <Menu />
        </button>
      </div>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {open && (
              <motion.div
                className="fixed inset-0 z-[100] min-h-dvh bg-primary/45 pt-[env(safe-area-inset-top)] backdrop-blur-sm lg:hidden"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setOpen(false)}
              >
                <motion.div
                  className="ml-auto flex h-dvh w-full max-w-sm flex-col overflow-y-auto bg-white shadow-soft sm:w-[25rem]"
                  initial={{ x: "100%" }}
                  animate={{ x: 0 }}
                  exit={{ x: "100%" }}
                  transition={{ type: "spring", damping: 28, stiffness: 260 }}
                  onClick={(event) => event.stopPropagation()}
                >
                  <div className="flex min-h-20 items-center justify-between gap-4 border-b border-slate-200 px-5">
                    <div className="flex items-center gap-2">
                      <Image src="/bps.png" alt="Logo BPS" width={48} height={48} className="h-12 w-12 object-contain" />
                      <strong className="text-base text-primary">Menu PSS</strong>
                    </div>
                    <button
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-primary"
                      onClick={() => setOpen(false)}
                      aria-label="Tutup menu"
                    >
                      <X />
                    </button>
                  </div>

                  <nav className="grid gap-2 px-5 py-5">
                    {links.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className="rounded-xl px-4 py-3 text-base font-bold text-slate-700 transition hover:bg-orange-50 hover:text-accent-orange sm:text-lg"
                      >
                        {item.label}
                      </Link>
                    ))}
                    <Button asChild variant="outline" className="mt-2 w-full rounded-full">
                      <Link href="/login" onClick={() => setOpen(false)}>
                        Login Admin
                      </Link>
                    </Button>
                  </nav>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </header>
  );
}
