"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Pause button for the hero product film (WCAG 2.2.2: moving content needs a way to stop it). It also pauses the film
 * while it is scrolled out of view, so the loop costs nothing off screen. Both work through data attributes on the
 * [data-film] wrapper; globals.css pauses every animation inside it.
 */
export function HeroFilmControl({ className, pauseLabel, playLabel }: { className: string; pauseLabel: string; playLabel: string }) {
  const ref = useRef<HTMLButtonElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const film = ref.current?.closest<HTMLElement>("[data-film]");
    if (!film || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => film.toggleAttribute("data-offscreen", !entry.isIntersecting));
    observer.observe(film);
    return () => observer.disconnect();
  }, []);

  function toggle() {
    const next = !paused;
    setPaused(next);
    ref.current?.closest("[data-film]")?.toggleAttribute("data-paused", next);
  }

  return <button ref={ref} type="button" className={className} onClick={toggle} aria-label={paused ? playLabel : pauseLabel} title={paused ? playLabel : pauseLabel}>
    {paused
      ? <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5Z" /></svg>
      : <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="5" y="4" width="5" height="16" rx="1.2" /><rect x="14" y="4" width="5" height="16" rx="1.2" /></svg>}
  </button>;
}
