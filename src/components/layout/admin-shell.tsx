"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { createClient } from "@/lib/supabase-browser";
import { cn } from "@/lib/utils";
import { useUiStore } from "@/store/ui-store";
import { Button } from "@/components/ui/button";

const nav = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/kegiatan", label: "Kegiatan" },
  { href: "/admin/materi", label: "Materi" },
  { href: "/admin/permintaan", label: "Permintaan" },
  { href: "/admin/feedback", label: "Feedback" },
  { href: "/admin/profile", label: "Profil" }
];

function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <aside className="flex h-full flex-col border-r border-white/10 bg-[linear-gradient(160deg,#071a37_0%,#0b1e3c_50%,#153f73_100%)] p-4 text-white shadow-2xl">
      <Link href="/admin" className="mb-8 rounded-3xl border border-white/10 bg-white/10 px-4 py-4 text-lg font-black shadow-lg backdrop-blur-xl transition hover:border-accent-orange/60 hover:bg-accent-orange/15 hover:text-accent-orange">
        Admin
      </Link>
      <nav className="grid gap-2">
        {nav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className={cn(
              "rounded-2xl border border-transparent px-4 py-3 text-sm font-bold text-white/72 transition hover:-translate-y-0.5 hover:border-accent-orange/50 hover:bg-accent-orange/15 hover:text-accent-orange",
              pathname === item.href && "border-white/25 bg-white/14 text-white shadow-lg shadow-black/10"
            )}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}

export function AdminShell({ children }: { children: React.ReactNode }) {
  const { sidebarOpen, setSidebarOpen } = useUiStore();
  const router = useRouter();

  async function logout() {
    await createClient().auth.signOut();
    router.push("/login");
    router.refresh();
  }

  return (
    <div className="min-h-screen bg-[linear-gradient(135deg,rgba(11,30,60,.10)_0%,rgba(238,245,255,.96)_42%,rgba(255,247,237,.88)_100%)]">
      <div className="fixed inset-y-0 left-0 hidden w-72 lg:block"><Sidebar /></div>
      <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-white/70 bg-white/62 px-4 shadow-sm shadow-slate-950/5 backdrop-blur-2xl lg:ml-72">
        <button className="rounded-2xl border p-2 lg:hidden" onClick={() => setSidebarOpen(true)} aria-label="Buka sidebar"><Menu /></button>
        <strong className="text-primary"></strong>
        <Button variant="outline" size="sm" onClick={logout}>Keluar</Button>
      </header>
      <main className="p-4 lg:ml-72 lg:p-8">{children}</main>
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div className="fixed inset-0 z-50 bg-primary/40 lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div className="h-full w-80 max-w-[86%]" initial={{ x: -340 }} animate={{ x: 0 }} exit={{ x: -340 }}>
              <div className="absolute right-4 top-4"><button className="rounded-2xl bg-white p-2" onClick={() => setSidebarOpen(false)}><X /></button></div>
              <Sidebar onNavigate={() => setSidebarOpen(false)} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
