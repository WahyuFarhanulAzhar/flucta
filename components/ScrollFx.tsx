"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Global scroll-driven effects, wired to data attributes so sections can
 * stay server components:
 *
 * - [data-reveal]        fade-up (or plain fade with data-reveal="fade")
 * - [data-reveal-group]  staggered fade-up of direct children
 * - [data-bar]           chart bars grow from the baseline
 */
export default function ScrollFx() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (new URLSearchParams(window.location.search).has("static")) {
      document.documentElement.classList.add("static-anim");
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.to(el, {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: "power3.out",
          delay: Number(el.dataset.revealDelay ?? 0),
          scrollTrigger: { trigger: el, start: "top 88%" },
        });
      });

      document
        .querySelectorAll<HTMLElement>("[data-reveal-group]")
        .forEach((group) => {
          gsap.to(Array.from(group.children), {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            stagger: 0.12,
            scrollTrigger: { trigger: group, start: "top 85%" },
          });
        });

      document.querySelectorAll<HTMLElement>("[data-counter]").forEach((el) => {
        const target = parseFloat(el.dataset.target ?? "0");
        const decimals = Number(el.dataset.decimals ?? 0);
        const prefix = el.dataset.prefix ?? "";
        const suffix = el.dataset.suffix ?? "";
        const state = { v: 0 };
        gsap.to(state, {
          v: target,
          duration: 1.6,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 95%" },
          onUpdate() {
            el.textContent = prefix + state.v.toFixed(decimals) + suffix;
          },
        });
      });

      document.querySelectorAll<HTMLElement>("[data-bars]").forEach((chart) => {
        gsap.from(chart.querySelectorAll("[data-bar]"), {
          scaleY: 0,
          transformOrigin: "bottom",
          duration: 1.1,
          ease: "power3.out",
          stagger: 0.04,
          scrollTrigger: { trigger: chart, start: "top 85%" },
        });
      });
    });

    return () => ctx.revert();
  }, []);

  return null;
}
