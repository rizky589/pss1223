"use client";

import gsap from "gsap";
import { useEffect } from "react";

export function GsapSoft() {
  useEffect(() => {
    const targets = gsap.utils.toArray(".gsap-soft");

    if (targets.length === 0) {
      return;
    }

    gsap.fromTo(
      targets,
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 0.55, stagger: 0.08, ease: "power2.out" }
    );
  }, []);
  return null;
}
