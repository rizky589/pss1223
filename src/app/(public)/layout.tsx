import { PublicNav } from "@/components/layout/public-nav";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <PublicNav />
      <div className="flex-1">{children}</div>
      <footer className="border-t border-white/60 bg-primary py-8 text-white">
        <div className="mx-auto max-w-7xl px-4 text-center text-sm text-white/72">
          <p>Copyright &copy; TIM IPDS 2026. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
