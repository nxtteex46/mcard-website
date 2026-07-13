"use client";

import { useEffect, useRef, useState } from "react";
import { heroSlides } from "@/lib/images";
import type { Dict } from "@/lib/dictionaries";

const DURATION = 6000;

export default function Hero({ dict }: { dict: Dict }) {
  const [active, setActive] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const count = heroSlides.length;

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    timer.current = setTimeout(() => setActive((a) => (a + 1) % count), DURATION);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [active, count]);

  const go = (i: number) => setActive((i + count) % count);
  const slide = dict.heroSlides[active % dict.heroSlides.length];

  return (
    <section className="hero">
      {heroSlides.map((src, i) => (
        <div key={src} className={`hero__slide${i === active ? " is-active" : ""}`} aria-hidden={i !== active}>
          <img src={src} alt="" fetchPriority={i === 0 ? "high" : "low"} />
        </div>
      ))}
      <div className="hero__scrim" aria-hidden="true"></div>

      <div className="hero__caption">
        <p className="hero__tag">{slide.tag}</p>
        <h1 className="hero__headline" key={active}>
          <span>{slide.title}</span>
        </h1>
        <a href={slide.href} target="_blank" rel="noreferrer" className="btn hero__cta">{slide.cta}</a>
      </div>

      <div className="hero__controls">
        <div className="hero__dots" role="tablist">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              className={`hero__dot${i === active ? " is-active" : ""}`}
              aria-label={`Slide ${i + 1}`}
              onClick={() => go(i)}
            >
              <span />
            </button>
          ))}
        </div>
        <span className="hero__count">
          <b>{String(active + 1).padStart(2, "0")}</b> / {String(count).padStart(2, "0")}
        </span>
      </div>
    </section>
  );
}
