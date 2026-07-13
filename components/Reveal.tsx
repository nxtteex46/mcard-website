"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Animates every `.gs-reveal` descendant into view with a
 * staggered rise, once, as the wrapper enters the viewport.
 */
export default function Reveal({
  children,
  as: Tag = "div",
  className,
  id,
}: {
  children: React.ReactNode;
  as?: React.ElementType;
  className?: string;
  id?: string;
}) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const targets = ref.current?.querySelectorAll(".gs-reveal");
      if (!targets?.length) return;
      gsap.to(targets, {
        opacity: 1,
        y: 0,
        duration: 1.4,
        ease: "expo.out",
        stagger: 0.09,
        scrollTrigger: {
          trigger: ref.current,
          start: "top 78%",
          once: true,
        },
      });
    },
    { scope: ref }
  );

  return (
    <Tag ref={ref} className={className} id={id}>
      {children}
    </Tag>
  );
}
