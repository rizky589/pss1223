"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { AuthForm } from "@/components/forms/auth-form";

export default function LoginPage() {
  const [lampOn, setLampOn] = useState(false);

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#121921] px-6 py-10">
      <Link
        href="/"
        className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-bold text-white/75 backdrop-blur-sm transition hover:-translate-y-0.5 hover:border-fuchsia-300/60 hover:bg-white/15 hover:text-white"
      >
        <ArrowLeft size={16} />
        Beranda
      </Link>
      <div className="flex w-full max-w-5xl flex-col items-center justify-center gap-14 lg:flex-row">
        <Lamp on={lampOn} onPull={() => setLampOn((value) => !value)} />

        <section
          className={[
            "group w-full min-w-[320px] max-w-sm rounded-[20px] bg-[#121921]/90 px-10 py-12 transition-all duration-500 hover:-translate-y-1 hover:border-fuchsia-300 hover:shadow-[0_0_20px_rgba(255,255,255,.14),0_0_46px_rgba(217,70,239,.72),inset_0_0_18px_rgba(255,255,255,.06)]",
            lampOn
              ? "pointer-events-auto translate-y-0 scale-100 border-2 border-[#a64286] opacity-100 shadow-[0_0_15px_rgba(255,255,255,.10),0_0_30px_#a64286,inset_0_0_15px_rgba(255,255,255,.05)]"
              : "pointer-events-none translate-y-5 scale-[.8] border-2 border-transparent opacity-0 shadow-none"
          ].join(" ")}
        >
          <h1 className="mb-8 text-center text-3xl font-black text-white [text-shadow:0_0_8px_#a64286]">
            Welcome Back
          </h1>
          <AuthForm mode="login" tone="dark" />
          <p className="mt-7 text-center text-sm text-white/55 transition hover:text-[#a64286] hover:[text-shadow:0_0_10px_#a64286]">
            Forgot Password?
          </p>
        </section>
      </div>
    </main>
  );
}

function Lamp({ on, onPull }: { on: boolean; onPull: () => void }) {
  const style = {
    "--on": on ? 1 : 0,
    "--cord": `hsl(210, 0%, ${on ? 90 : 40}%)`,
    "--opening": on ? "hsl(50, 90%, 90%)" : "hsl(50, 10%, 20%)",
    "--feature": "#0a0a0a",
    "--tongue": "#e06952",
    "--base-top": on ? "hsl(210, 0%, 80%)" : "hsl(210, 0%, 40%)",
    "--base-side": on ? "hsl(210, 0%, 60%)" : "hsl(210, 0%, 20%)",
    "--post": on ? "hsl(210, 0%, 60%)" : "hsl(210, 0%, 20%)",
    "--t-1": on ? "hsl(320, 20%, 90%)" : "hsl(320, 0%, 30%)",
    "--t-2": on ? "hsl(320, 20%, 55%)" : "hsl(320, 0%, 20%)",
    "--t-3": on ? "hsl(320, 20%, 30%)" : "hsl(320, 0%, 10%)"
  } as React.CSSProperties;

  return (
    <div className="relative h-[42vmin] min-h-[310px] w-[333px]" style={style}>
      <style>{`
        .login-lamp .cord { stroke: var(--cord); transition: stroke .35s ease; }
        .login-lamp .shade-opening { fill: var(--opening); transition: fill .35s ease; }
        .login-lamp .shade-opening-shade { opacity: ${on ? 0 : 1}; transition: opacity .35s ease; }
        .login-lamp .lamp-mouth, .login-lamp .lamp-light { opacity: ${on ? 1 : 0}; transition: opacity .35s ease; }
        .login-lamp .lamp-eye { transform: rotate(${on ? 0 : 180}deg) translateY(${on ? 0 : 50}%); transform-origin: 50% 50%; transition: transform .35s ease; }
        .login-lamp .base-top { fill: var(--base-top); transition: fill .35s ease; }
        .login-lamp .base-side { fill: var(--base-side); transition: fill .35s ease; }
        .login-lamp .post-body { fill: var(--post); transition: fill .35s ease; }
        .login-lamp .top-body { fill: var(--t-3); transition: fill .35s ease; }
        .login-lamp .top-shading { opacity: ${on ? .95 : .55}; transition: opacity .35s ease; }
        .login-lamp .cord-pull { transition: transform .16s ease; }
        .login-lamp .cord-pull:active { transform: translateY(32px); }
      `}</style>
      <button
        type="button"
        onClick={onPull}
        className="absolute left-[102px] top-[343px] z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/45 bg-white/10 text-[10px] font-black uppercase tracking-wide text-white/80 shadow-[0_0_14px_rgba(255,255,255,.18)] outline-none backdrop-blur-sm transition hover:-translate-y-1 hover:border-fuchsia-300 hover:bg-white/20 hover:text-white hover:shadow-[0_0_22px_rgba(217,70,239,.65)] active:scale-95"
        aria-label={on ? "Matikan lampu dan sembunyikan form login" : "Nyalakan lampu dan tampilkan form login"}
      >
        {on ? "OFF" : "ON"}
      </button>

      <svg className="login-lamp h-full w-full overflow-visible" viewBox="0 0 333 484" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g>
          <ellipse className="shade-opening" cx="165" cy="220" rx="130" ry="20" />
          <ellipse className="shade-opening-shade" cx="165" cy="220" rx="130" ry="20" fill="url(#opening-shade-login)" />
        </g>

        <g>
          <path className="base-side" d="M165 464c44.183 0 80-8.954 80-20v-14h-22.869c-14.519-3.703-34.752-6-57.131-6-22.379 0-42.612 2.297-57.131 6H85v14c0 11.046 35.817 20 80 20z" />
          <path d="M165 464c44.183 0 80-8.954 80-20v-14h-22.869c-14.519-3.703-34.752-6-57.131-6-22.379 0-42.612 2.297-57.131 6H85v14c0 11.046 35.817 20 80 20z" fill="url(#side-shading-login)" />
          <ellipse className="base-top" cx="165" cy="430" rx="80" ry="20" />
          <ellipse cx="165" cy="430" rx="80" ry="20" fill="url(#base-shading-login)" />
        </g>

        <g>
          <path className="post-body" d="M180 142h-30v286c0 3.866 6.716 7 15 7 8.284 0 15-3.134 15-7V142z" />
          <path d="M180 142h-30v286c0 3.866 6.716 7 15 7 8.284 0 15-3.134 15-7V142z" fill="url(#post-shading-login)" />
        </g>

        <g className="cord-pull">
          <line className="cord" x1="124" y1="190" x2="124" y2="348" strokeWidth="6" strokeLinecap="round" />
        </g>

        <path className="lamp-light" d="M290.5 193H39L0 463.5c0 11.046 75.478 20 165.5 20s167-11.954 167-23l-42-267.5z" fill="url(#light-login)" />

        <g>
          <path className="top-body" fillRule="evenodd" clipRule="evenodd" d="M164.859 0c55.229 0 100 8.954 100 20l29.859 199.06C291.529 208.451 234.609 200 164.859 200S38.189 208.451 35 219.06L64.859 20c0-11.046 44.772-20 100-20z" />
          <path className="top-shading" fillRule="evenodd" clipRule="evenodd" d="M164.859 0c55.229 0 100 8.954 100 20l29.859 199.06C291.529 208.451 234.609 200 164.859 200S38.189 208.451 35 219.06L64.859 20c0-11.046 44.772-20 100-20z" fill="url(#top-shading-login)" />
        </g>

        <g>
          <g className="lamp-mouth">
            <path d="M165 178c19.882 0 36-16.118 36-36h-72c0 19.882 16.118 36 36 36z" fill="#141414" />
            <clipPath id="mouth-login" x="129" y="142" width="72" height="36">
              <path d="M165 178c19.882 0 36-16.118 36-36h-72c0 19.882 16.118 36 36 36z" fill="#141414" />
            </clipPath>
            <g clipPath="url(#mouth-login)">
              <circle cx="179.4" cy="172.6" r="18" fill="var(--tongue)" />
            </g>
          </g>
          <g>
            <path className="lamp-eye" d="M115 135c0-5.523-5.82-10-13-10s-13 4.477-13 10" stroke="var(--feature)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            <path className="lamp-eye" d="M241 135c0-5.523-5.82-10-13-10s-13 4.477-13 10" stroke="var(--feature)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </g>

        <defs>
          <linearGradient id="opening-shade-login" x1="35" y1="220" x2="295" y2="220" gradientUnits="userSpaceOnUse">
            <stop />
            <stop offset="1" stopColor="#000" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="base-shading-login" x1="85" y1="444" x2="245" y2="444" gradientUnits="userSpaceOnUse">
            <stop stopColor={on ? "rgba(255,255,255,.85)" : "rgba(128,128,128,.85)"} />
            <stop offset="0.8" stopColor="rgba(0,0,0,0)" />
          </linearGradient>
          <linearGradient id="side-shading-login" x1="119" y1="430" x2="245" y2="430" gradientUnits="userSpaceOnUse">
            <stop stopColor={on ? "rgba(255,255,255,.5)" : "rgba(80,80,80,.5)"} />
            <stop offset="1" stopColor="rgba(0,0,0,0)" />
          </linearGradient>
          <linearGradient id="post-shading-login" x1="150" y1="288" x2="180" y2="288" gradientUnits="userSpaceOnUse">
            <stop stopColor={on ? "rgba(255,255,255,.8)" : "rgba(80,80,80,.8)"} />
            <stop offset="1" stopColor="rgba(0,0,0,0)" />
          </linearGradient>
          <linearGradient id="light-login" x1="165.5" y1="218.5" x2="165.5" y2="483.5" gradientUnits="userSpaceOnUse">
            <stop stopColor="rgba(255,255,255,.2)" />
            <stop offset="1" stopColor="rgba(255,255,255,0)" />
          </linearGradient>
          <linearGradient id="top-shading-login" x1="56" y1="110" x2="295" y2="110" gradientUnits="userSpaceOnUse">
            <stop stopColor={on ? "rgba(255,255,255,.8)" : "rgba(70,70,70,.8)"} />
            <stop offset="1" stopColor="rgba(0,0,0,0)" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
