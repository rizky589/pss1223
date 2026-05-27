"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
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
              className="rounded-2xl px-4 py-2 text-sm font-bold text-slate-600 transition hover:bg-white hover:text-primary"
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

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-50 bg-primary/40 backdrop-blur-sm lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="ml-auto h-full w-[86%] max-w-sm bg-white p-5 shadow-soft"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 260 }}
            >
              <div className="mb-6 flex items-center justify-between">
                <strong className="text-primary">Menu PSS</strong>
                <button className="rounded-2xl border p-2" onClick={() => setOpen(false)} aria-label="Tutup menu">
                  <X />
                </button>
              </div>

              <div className="grid gap-2">
                {links.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="rounded-2xl px-4 py-3 font-bold text-slate-700 hover:bg-slate-50"
                  >
                    {item.label}
                  </Link>
                ))}
                <Button asChild variant="outline">
                  <Link href="/login">Login Admin</Link>
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
