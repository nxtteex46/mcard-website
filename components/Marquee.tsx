"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export default function Marquee({ text }: { text: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) return;
      gsap.to(".marquee__track", {
        xPercent: -50,
        duration: 28,
        ease: "none",
        repeat: -1,
      });
    },
    { scope: ref }
  );

  // two identical halves; the tween shifts by exactly one half for a seamless loop
  const half = Array.from({ length: 3 }, (_, i) => (
    <span key={i}>{text}&nbsp;</span>
  ));

  return (
    <div className="marquee" ref={ref} aria-hidden="true">
      <div className="marquee__track">
        {half}
        {half.map((_, i) => (
          <span key={`b${i}`}>{text}&nbsp;</span>
        ))}
      </div>
    </div>
  );
}
