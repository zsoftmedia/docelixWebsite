"use client";

import { useEffect } from "react";

/**
 * Animates [data-reveal] and [data-reveal-group] elements in as they scroll into view.
 *
 * Nothing is hidden until the visitor scrolls. An element is then armed (hidden, via
 * .reveal-armed) only while it is still below the viewport, and revealed once its top passes
 * the reveal line. Revealing is a position check on scroll rather than an intersection event,
 * so a fast scroll or a jump (End key, #anchor) can never skip an element and leave it hidden.
 * No-JS visits, full-page captures, printing, and reduced motion show everything.
 */
export function ScrollReveal() {
  useEffect(() => {
    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const targets = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal], [data-reveal-group]"),
    );
    if (!targets.length) return;

    const armed = new Set<HTMLElement>();
    let frame = 0;
    const revealPassed = () => {
      frame = 0;
      const line = window.innerHeight * 0.94;
      armed.forEach((el) => {
        if (el.getBoundingClientRect().top < line) {
          el.classList.add("is-revealed");
          armed.delete(el);
        }
      });
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(revealPassed);
    };

    // Arm elements in a band below the viewport, before they can be seen.
    const arm = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          arm.unobserve(el);
          if (el.getBoundingClientRect().top >= window.innerHeight) {
            el.classList.add("reveal-armed");
            armed.add(el);
          }
        }
        schedule();
      },
      { rootMargin: "0px 0px 60% 0px" },
    );
    const start = () => {
      for (const target of targets) arm.observe(target);
    };
    window.addEventListener("scroll", start, { once: true, passive: true });
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      window.removeEventListener("scroll", start);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) window.cancelAnimationFrame(frame);
      arm.disconnect();
    };
  }, []);
  return null;
}
