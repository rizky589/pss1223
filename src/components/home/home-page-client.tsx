"use client";

import Image from "next/image";
import Link from "next/link";
import Lottie from "lottie-react";
import type { CSSProperties } from "react";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Cloud,
  Download,
  FileText,
  ImageOff,
  Search
} from "lucide-react";
import { formatDate, getPublicUrl } from "@/lib/utils";
import { opdList } from "@/lib/constants";
import type { Kegiatan } from "@/types/database";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";

type HomePageClientProps = {
  kegiatan: Kegiatan[];
};

const slides = [
  {
    title: "Pembinaan Statistik Sektoral Terintegrasi",
    description: "Portal pembinaan OPD untuk penguatan metadata, kualitas data, materi EPSS, dan dokumentasi kegiatan statistik sektoral.",
    
  },
  {
    title: "Konsultasi Data",
    description: "Instansi dapat mengajukan permintaan pembinaan seperti FGD, sharing knowledge, permintaan pendampingan survei, dll kepada Badan Pusat Statistik sesuai wilayah masing-masing.",
    
  },
  {
    title: "Materi EPSS",
    description: "Akses panduan, bahan presentasi, dan dokumen pendukung evaluasi penyelenggaraan statistik sektoral.",
    
  },
  {
    title: "Dokumentasi Kegiatan",
    description: "Publikasikan aktivitas pembinaan terbaru agar OPD dan masyarakat dapat mengikuti progres statistik sektoral.",
    
  },
  {
    title: "Monitoring",
    description: "Kelola permintaan, feedback, dan arsip pembinaan dengan akses admin yang tertata.",
    
  }
];

export function HomePageClient({ kegiatan }: HomePageClientProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [draftOpd, setDraftOpd] = useState("");
  const [selectedOpd, setSelectedOpd] = useState("");
  const [typedTitle, setTypedTitle] = useState("");
  const slide = slides[activeSlide];

  useEffect(() => {
    setTypedTitle("");
    let index = 0;
    const timer = window.setInterval(() => {
      index += 1;
      setTypedTitle(slide.title.slice(0, index));
      if (index >= slide.title.length) {
        window.clearInterval(timer);
      }
    }, 48);

    return () => window.clearInterval(timer);
  }, [slide.title]);

  const visibleKegiatan = useMemo(() => {
    if (!selectedOpd) {
      return kegiatan.slice(0, 3);
    }

    const keyword = selectedOpd.toLowerCase();
    const filtered = kegiatan.filter((item) => item.kabupaten.toLowerCase() === keyword);

    return filtered.slice(0, 3);
  }, [kegiatan, selectedOpd]);

  const goToSlide = (direction: "next" | "prev") => {
    setActiveSlide((current) =>
      direction === "next"
        ? (current + 1) % slides.length
        : (current - 1 + slides.length) % slides.length
    );
  };

  return (
    <main className="bg-[linear-gradient(135deg,#f8fbff_0%,#eef5ff_46%,#fff7ed_100%)]">
      <section className="relative overflow-hidden bg-transparent px-4 pb-10 pt-5 sm:pt-8 md:pt-12 lg:min-h-[calc(100vh-4rem)] lg:pt-14 xl:pt-16">
        <CloudLayer />
        <button
          type="button"
          onClick={() => goToSlide("prev")}
          className="absolute left-3 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#1bb16a] shadow-lg transition hover:-translate-x-1 md:flex"
          aria-label="Slide sebelumnya"
        >
          <ChevronLeft size={26} />
        </button>
        <button
          type="button"
          onClick={() => goToSlide("next")}
          className="absolute right-3 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#1bb16a] shadow-lg transition hover:translate-x-1 md:flex"
          aria-label="Slide berikutnya"
        >
          <ChevronRight size={26} />
        </button>

        <div className="relative z-10 mx-auto grid max-w-7xl gap-4 sm:gap-6 md:gap-8 lg:grid-cols-[1fr_1.05fr] lg:items-center xl:gap-10 2xl:gap-12">
          <Reveal>
            <h1 className="typewriter-title mt-0 max-w-4xl text-[2rem] font-black leading-[1.12] text-primary sm:text-4xl md:text-[2.75rem] lg:text-5xl xl:text-6xl 2xl:max-w-5xl 2xl:text-7xl">
              {typedTitle}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:leading-8 md:text-lg lg:max-w-xl xl:max-w-2xl">
              {slide.description}
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button asChild className="w-full rounded-full bg-[#ffbd20] text-primary hover:bg-[#f4ad00] sm:w-auto" size="lg">
                <Link href="/permintaan-pembinaan">Ajukan Pembinaan <ArrowRight size={18} /></Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="w-full rounded-full sm:w-auto">
                <Link href="/kegiatan">Lihat Kegiatan</Link>
              </Button>
            </div>
            <div className="mt-10 flex items-center gap-3 text-sm font-black text-primary sm:mt-12 lg:mt-16">
              <span>{String(activeSlide + 1).padStart(2, "0")}</span>
              <span className="h-1 w-20 rounded-full bg-primary" />
              <span className="text-slate-400">{String(slides.length).padStart(2, "0")}</span>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <HeroIllustration
              variant={activeSlide}
            />
          </Reveal>
        </div>
      </section>

      <section className="border-t border-white/60 bg-white/35 px-4 py-12 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl">
          <div className="mb-7 flex items-start justify-between gap-4">
            <h2 className="text-3xl font-semibold leading-tight text-slate-950 md:text-4xl">Kegiatan Terbaru</h2>
            <Link href="/kegiatan" className="mt-2 text-sm font-bold text-slate-950 underline">
              Lihat Semua
            </Link>
          </div>

          <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-center">
            <select
              value={draftOpd}
              onChange={(event) => setDraftOpd(event.target.value)}
              className="h-12 w-full rounded-lg border border-slate-300 bg-white px-4 text-base text-slate-900 outline-none transition focus:border-accent-blue focus:ring-2 focus:ring-accent-blue/20 md:max-w-3xl"
              aria-label="Pilih OPD"
            >
              <option value="">Pilih OPD</option>
              {opdList.map((opd) => (
                <option key={opd} value={opd}>
                  {opd}
                </option>
              ))}
            </select>
            <Button
              type="button"
              onClick={() => setSelectedOpd(draftOpd)}
              className="h-12 min-w-28 rounded-full bg-[#ffbd20] text-primary hover:bg-[#f4ad00]"
            >
              <Search size={17} /> CARI
            </Button>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleKegiatan.map((item, index) => (
              <KegiatanCard key={item.id} item={item} delay={index * 0.05} />
            ))}
            {visibleKegiatan.length === 0 && <EmptyActivities />}
          </div>
        </div>
      </section>

    </main>
  );
}

function CloudLayer() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <span className="cloud cloud-a" />
      <span className="cloud cloud-b" />
      <span className="cloud cloud-c" />
      <span className="cloud cloud-d" />
      <span className="absolute bottom-0 left-0 h-36 w-full bg-[linear-gradient(to_top,#e8f2f4_0,#e8f2f4_48%,transparent_49%)] opacity-80 [clip-path:polygon(0_82%,6%_80%,6%_66%,9%_66%,9%_82%,13%_82%,13%_58%,16%_58%,16%_82%,21%_82%,21%_70%,24%_70%,24%_82%,29%_82%,29%_45%,33%_45%,33%_82%,37%_82%,37%_68%,40%_68%,40%_82%,44%_82%,44%_60%,47%_60%,47%_82%,52%_82%,52%_52%,55%_52%,55%_82%,59%_82%,59%_35%,64%_35%,64%_82%,69%_82%,69%_62%,72%_62%,72%_82%,77%_82%,77%_48%,81%_48%,81%_82%,86%_82%,86%_72%,89%_72%,89%_82%,94%_82%,94%_57%,97%_57%,97%_82%,100%_82%,100%_100%,0_100%)]" />
    </div>
  );
}

function HeroIllustration({ variant }: { variant: number }) {
  if (variant === 0) {
    return <LottieHero src="/lottie/publiclottieslide-1.json.json" fallback={<PlanningAnimation />} />;
  }

  if (variant === 1) {
    return <LottieHero src="/lottie/publiclottieslide-2.json.json" fallback={<RocketLaunchIllustration />} />;
  }

  if (variant === 2) {
    return <LottieHero src="/lottie/publiclottieslide-3.json.json" fallback={<MaterialAnimation />} />;
  }

   if (variant === 3) {
    return <LottieHero src="/lottie/publiclottieslide-4.json.json" fallback={<MaterialAnimation />} />;
  }
   if (variant === 4) {
    return <LottieHero src="/lottie/publiclottieslide-5.json.json" fallback={<MaterialAnimation />} />;
  }

  return (
    <div className="hero-parallax relative mx-auto min-h-[430px] w-full max-w-[620px]">
      <div className="parallax-item absolute right-2 top-10 h-16 w-36 rounded-[2rem] bg-[#258fe5] shadow-lg" style={{ "--move": "18px" } as CSSProperties}>
        <Cloud className="absolute left-10 top-4 text-white" size={58} />
        <div className="absolute bottom-[-72px] left-1/2 h-20 w-4 -translate-x-1/2 rounded-b-full bg-[#34444a]" />
      </div>

      <div className="parallax-item absolute bottom-10 right-8 h-64 w-40 rounded-[18px] bg-[#32444b] p-3 shadow-2xl" style={{ "--move": "10px" } as CSSProperties}>
        <div className="h-full rounded-xl bg-white p-3">
          {Array.from({ length: 8 }).map((_, index) => (
            <div key={index} className="mb-3 flex items-center gap-2 rounded-full bg-[#cbe9ff] px-2 py-1.5">
              <span className="h-1.5 flex-1 rounded-full bg-white" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#258fe5]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#258fe5]" />
            </div>
          ))}
        </div>
      </div>

      <div className="parallax-item absolute bottom-12 left-12 h-24 w-24 rounded-full bg-[#19b568]" style={{ "--move": "12px" } as CSSProperties} />
      <div className="parallax-item absolute bottom-0 left-28 h-56 w-20 rounded-t-[3rem] bg-[#b8bec2]" style={{ "--move": "7px" } as CSSProperties} />

      <svg className="parallax-item absolute bottom-14 left-10 h-[310px] w-[280px]" style={{ "--move": "15px" } as CSSProperties} viewBox="0 0 280 310" role="img" aria-label="Ilustrasi petugas statistik menggunakan laptop">
        <path d="M109 73c-19 6-33 24-38 48l-10 50c-3 15 9 29 24 28l78-5c16-1 27-18 21-33l-22-58c-8-22-30-37-53-30Z" fill="#18ad5f" />
        <path d="M116 45c-16 0-30 13-30 30v28c0 17 13 30 30 30s30-13 30-30V75c0-17-13-30-30-30Z" fill="#ffb38a" />
        <path d="M83 73c8-32 40-33 55-18 14 0 22 12 15 27-15-6-25-4-38-16-9 11-20 12-32 7Z" fill="#1f343b" />
        <path d="M99 106c9 11 25 13 37 4v24c-10 8-27 7-37-2v-26Z" fill="#fff3e6" />
        <path d="M80 172c18 20 42 30 72 30h48c12 0 22 10 22 22s-10 22-22 22h-72c-38 0-68-16-88-44l40-30Z" fill="#24343b" />
        <path d="M143 202h60c11 0 19 9 19 19v3H126c-14 0-26-11-26-25v-2c13 3 27 5 43 5Z" fill="#182a31" />
        <path d="M169 241l42 19-10 22-47-22 15-19Z" fill="#24343b" />
        <path d="M196 277l18 9c8 4 11 13 7 21l-1 3-54-25 9-19 21 11Z" fill="#18ad5f" />
        <path d="M64 179c-8 25 3 51 27 62l82 40 12-28-76-37c-8-4-12-13-9-22l7-20-43 5Z" fill="#24343b" />
        <path d="M104 255l44 21-10 22-49-23 15-20Z" fill="#24343b" />
        <path d="M134 293l16 8c8 4 11 13 7 21l-1 3-52-25 9-19 21 12Z" fill="#18ad5f" />
        <path d="M146 140l70 20-27 52-72-19 29-53Z" fill="#dfe6ea" />
        <path d="M175 164l15 4-5 10-15-4 5-10Z" fill="#9aa9b2" />
        <path d="M75 128l-11 52c-2 9 4 18 13 20l46 9 7-28-35-8 7-35-27-10Z" fill="#18ad5f" />
        <circle cx="136" cy="85" r="4" fill="#1f343b" />
        <circle cx="112" cy="85" r="4" fill="#1f343b" />
        <path d="M121 92l-3 16 12 1" stroke="#dd7f61" strokeWidth="3" fill="none" strokeLinecap="round" />
      </svg>

      <div className="parallax-item absolute bottom-20 right-48 flex h-11 w-11 items-center justify-center rounded-full bg-[#258fe5] text-white shadow-lg" style={{ "--move": "20px" } as CSSProperties}>
        <FileText size={22} />
      </div>
      <div className="absolute bottom-24 right-16 h-px w-56 border-t-2 border-dashed border-[#4f9bed]" />
      <div className="absolute bottom-8 right-0 rotate-2 rounded-md bg-[#ffbd20] px-6 py-5 text-center text-sm font-black italic text-[#d88700]">
        Raw<br />Data
      </div>
      {variant === 2 && <MaterialAnimation />}
    </div>
  );
}

function LottieHero({ src, fallback }: { src: string; fallback: React.ReactNode }) {
  return (
    <div className="relative -mt-3 mx-auto min-h-[240px] w-full max-w-[620px] overflow-hidden sm:-mt-5 sm:min-h-[300px] md:-mt-6 md:min-h-[360px] lg:-mt-8 lg:min-h-[410px] xl:-mt-10 xl:min-h-[450px]">
      <span className="cloud cloud-b" />
      <span className="cloud cloud-d" />
      <UploadedLottieAnimation
        src={src}
        fallback={fallback}
        className="absolute left-1/2 top-[45%] h-[230px] w-[310px] max-w-full -translate-x-1/2 -translate-y-1/2 sm:h-[290px] sm:w-[390px] md:h-[330px] md:w-[450px] lg:h-[350px] lg:w-[470px] xl:h-[390px] xl:w-[530px]"
      />
    </div>
  );
}

function UploadedLottieAnimation({ src, fallback, className }: { src: string; fallback: React.ReactNode; className: string }) {
  const [animationData, setAnimationData] = useState<unknown>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let alive = true;

    fetch(src)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Lottie file not found");
        }
        return response.json();
      })
      .then((data) => {
        if (alive) {
          setAnimationData(data);
        }
      })
      .catch(() => {
        if (alive) {
          setFailed(true);
        }
      });

    return () => {
      alive = false;
    };
  }, [src]);

  if (failed) {
    return fallback;
  }

  return (
    <div className={className}>
      {animationData ? (
        <Lottie animationData={animationData} loop autoplay className="h-full w-full" />
      ) : (
        fallback
      )}
    </div>
  );
}

function PlanningAnimation() {
  return (
    <div className="lottie-soft lottie-orange-panel absolute left-0 top-2 h-44 w-56 overflow-hidden rounded-xl bg-[#ff8a00] p-4 shadow-lg">
      <span className="absolute inset-0 bg-[radial-gradient(circle_at_18%_92%,rgba(255,255,255,.28)_0_1px,transparent_2px),radial-gradient(circle_at_72%_18%,rgba(255,255,255,.24)_0_1px,transparent_2px)] bg-[length:14px_14px]" />
      <span className="absolute -left-10 top-4 h-24 w-40 rounded-full bg-[#ffbd20]/55" />
      <span className="absolute bottom-0 right-0 h-28 w-44 rounded-tl-full bg-[#ff5f00]/75" />
      <div className="relative z-10 flex h-full items-end gap-3">
        <div className="lottie-person-left relative h-32 w-16">
          <span className="absolute left-5 top-2 h-6 w-6 rounded-full bg-[#2f3438]" />
          <span className="absolute left-4 top-7 h-14 w-8 rounded-t-full bg-[#ffe16b]" />
          <span className="absolute left-8 top-[72px] h-12 w-3 -rotate-12 rounded-full bg-white" />
          <span className="absolute left-2 top-[72px] h-12 w-3 rotate-12 rounded-full bg-white" />
          <span className="absolute left-1 top-9 h-4 w-10 -rotate-45 rounded-full bg-[#ffe16b]" />
        </div>
        <div className="relative mb-6 h-16 flex-1 rounded-md bg-white/95 shadow-md">
          <span className="absolute left-4 top-4 h-2 w-16 rounded-full bg-[#ffe16b]" />
          <span className="absolute left-4 top-8 h-2 w-24 rounded-full bg-slate-200" />
          <span className="absolute left-4 top-12 h-2 w-20 rounded-full bg-slate-200" />
          <span className="lottie-chart absolute right-5 bottom-4 h-10 w-2 rounded-t-sm bg-[#ffbd20]" />
          <span className="lottie-chart lottie-bar-delay-1 absolute right-9 bottom-4 h-16 w-2 rounded-t-sm bg-[#ffe16b]" />
          <span className="lottie-chart lottie-bar-delay-2 absolute bottom-4 right-[52px] h-7 w-2 rounded-t-sm bg-[#ff8a00]" />
        </div>
        <div className="lottie-person-right relative h-28 w-14">
          <span className="absolute left-4 top-2 h-6 w-6 rounded-full bg-[#ffd0a6]" />
          <span className="absolute left-3 top-7 h-12 w-9 rounded-t-full bg-white" />
          <span className="absolute left-0 top-[60px] h-4 w-10 rotate-45 rounded-full bg-white" />
          <span className="absolute left-4 top-[72px] h-12 w-3 rotate-6 rounded-full bg-[#2f3438]" />
          <span className="absolute left-8 top-[72px] h-12 w-3 -rotate-6 rounded-full bg-[#2f3438]" />
        </div>
      </div>
    </div>
  );
}

function RocketLaunchIllustration() {
  return (
    <div className="hero-parallax relative mx-auto min-h-[430px] w-full max-w-[620px] overflow-hidden">
      <span className="cloud cloud-b" />
      <span className="cloud cloud-d" />
      <div className="lottie-soft absolute bottom-10 left-2 h-[330px] w-[590px] max-w-full overflow-hidden rounded-xl bg-white/95 p-4">
      <div className="absolute bottom-0 left-0 h-20 w-20 rounded-tr-full bg-[#eaf3f5]" />
      <div className="absolute bottom-0 right-0 h-20 w-20 rounded-tl-full bg-[#eaf3f5]" />
      <span className="absolute bottom-2 left-2 h-20 w-8 rounded-full bg-[#1fb86b]" />
      <span className="absolute bottom-3 right-3 h-20 w-8 rounded-full bg-[#1fb86b]" />

      <div className="absolute bottom-8 left-10 h-56 w-[430px] rounded-t-xl bg-[#405961] p-3 shadow-xl">
        <div className="relative h-full rounded-sm bg-white">
          <div className="absolute left-3 top-3 flex gap-1">
            <span className="h-2 w-2 rounded-full bg-[#ff5d4d]" />
            <span className="h-2 w-2 rounded-full bg-[#ffbd20]" />
            <span className="h-2 w-2 rounded-full bg-[#18ad5f]" />
          </div>
          <span className="lottie-ring absolute left-12 top-16 h-14 w-14 rounded-full border-[14px] border-slate-100" />
          <span className="lottie-ring absolute bottom-12 left-20 h-12 w-12 rounded-full border-[12px] border-slate-100" />
        </div>
      </div>
      <div className="absolute bottom-6 left-[210px] h-5 w-28 bg-[#405961] [clip-path:polygon(0_0,100%_0,88%_100%,12%_100%)]" />

      <div className="lottie-rocket absolute left-[245px] top-4 h-48 w-28">
        <span className="absolute left-8 top-0 h-40 w-14 rounded-t-full bg-[#f3f7f9]" />
        <span className="absolute left-8 top-0 h-14 w-14 rounded-t-full bg-[#258fe5]" />
        <span className="absolute left-10 top-16 h-10 w-10 rounded-full border-[8px] border-[#258fe5] bg-white" />
        <span className="absolute left-2 top-24 h-16 w-10 rounded-l-full bg-[#258fe5]" />
        <span className="absolute right-2 top-24 h-16 w-10 rounded-r-full bg-[#258fe5]" />
        <span className="absolute left-4 bottom-0 h-10 w-20 rounded-xl bg-[#1fb86b]" />
        <span className="absolute bottom-3 left-[38px] text-xs font-black text-white">START</span>
      </div>

      <svg className="lottie-person-right absolute bottom-8 right-8 h-48 w-40" viewBox="0 0 112 128" role="img" aria-label="Ilustrasi petugas menunjuk roket">
        <path d="M65 31c10 0 17 8 17 18v18c0 10-8 18-18 18S46 77 46 67V49c0-10 8-18 19-18Z" fill="#ffb38a" />
        <path d="M47 45c2-15 17-20 29-12 8 1 13 8 9 18-12-4-18-7-24-16-3 8-7 10-14 10Z" fill="#21333a" />
        <path d="M39 66c9-6 22-5 32 0l18 50H45L39 66Z" fill="#ffbd20" />
        <path d="M43 74L23 63l-6 9 25 18 15-6-14-10Z" fill="#ffbd20" />
        <path d="M21 63l-10-7-4 6 10 10 4-9Z" fill="#ffb38a" />
        <path d="M63 88l36 14-7 14-38-13 9-15Z" fill="#21333a" />
        <path d="M54 102l39 18-4 8H48l6-26Z" fill="#21333a" />
        <path d="M86 113l16 4-3 11H85l1-15Z" fill="#ffbd20" />
        <circle cx="65" cy="56" r="2" fill="#21333a" />
        <path d="M62 66c5 3 10 3 14-1" stroke="#cf7157" strokeWidth="2" fill="none" strokeLinecap="round" />
      </svg>
      </div>
    </div>
  );
}

function MaterialAnimation() {
  return (
    <div className="lottie-soft absolute left-1 top-6 h-44 w-44 rounded-xl border border-slate-200 bg-white/90 p-4 shadow-lg">
      <div className="relative mx-auto h-28 w-24">
        <span className="lottie-paper absolute left-0 top-3 h-24 w-20 rounded-md bg-[#e9f4ff] shadow-sm" />
        <span className="lottie-paper lottie-paper-delay absolute left-4 top-0 h-24 w-20 rounded-md bg-white shadow-md" />
        <span className="absolute left-8 top-8 h-2 w-11 rounded-full bg-[#258fe5]" />
        <span className="absolute left-8 top-14 h-2 w-9 rounded-full bg-[#18ad5f]" />
        <span className="absolute left-8 top-20 h-2 w-12 rounded-full bg-[#ffbd20]" />
      </div>
      <span className="lottie-ring absolute bottom-5 left-8 h-7 w-7 rounded-full border-4 border-[#258fe5]" />
    </div>
  );
}

function KegiatanCard({ item, delay }: { item: Kegiatan; delay: number }) {
  const image = getPublicUrl(item.foto_url);
  const materiUrl = getPublicUrl(item.materi_url);

  return (
    <Reveal delay={delay}>
      <article className="elegant-hover card-border-highlight h-full rounded-[18px] border border-transparent p-2">
        <Link href={`/kegiatan/${item.id}`} className="group block outline-none">
          <MediaBox image={image} title={item.judul} />
          <div className="px-3 py-3">
            <h3 className="line-clamp-2 text-lg font-black leading-tight text-slate-950 group-hover:text-accent-blue">
              {item.judul}
            </h3>
            <p className="mt-3 text-sm text-slate-600">
              on <span className="font-black">{formatDate(item.tanggal)}</span>
            </p>
          </div>
        </Link>
        <Button asChild className="mt-3 rounded-full bg-[#ffbd20] px-8 text-primary hover:bg-[#f4ad00]">
          <Link href={materiUrl ?? `/kegiatan/${item.id}`}>
            <Download size={16} /> Unduh Materi
          </Link>
        </Button>
      </article>
    </Reveal>
  );
}

function MediaBox({ image, title }: { image: string | null; title: string }) {
  if (image) {
    return (
      <div className="relative aspect-[1.42/1] w-full overflow-hidden rounded-[14px] bg-white transition duration-200 hover:shadow-soft">
        <Image
          src={image}
          alt={title}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="object-contain"
        />
      </div>
    );
  }

  return (
    <div className="flex aspect-[1.42/1] w-full flex-col items-center justify-center rounded-[14px] bg-[#c7c7c7] text-slate-950 transition duration-200 hover:bg-[#bfc5c9]">
      <ImageOff className="h-24 w-24 stroke-[2.5]" />
      <p className="mt-4 text-center text-xl font-semibold">Dokumentasi Belum Tersedia</p>
    </div>
  );
}

function EmptyActivities() {
  return (
    <div className="col-span-full rounded-lg border border-dashed border-slate-300 bg-white/65 p-8 text-center text-slate-600">
      Belum ada kegiatan untuk pilihan ini.
    </div>
  );
}
