"use client";

import { useEffect } from "react";
import { appRegisterUrl } from "@/lib/site";

type Plausible = (event: string, options?: { props?: Record<string, string>; callback?: () => void }) => void;
declare global {
  interface Window { plausible?: Plausible & { q?: unknown[] } }
}

/** Longest a click waits for the event before following the link anyway: analytics must never block a sign-up. */
const MAX_WAIT_MS = 600;

/**
 * Reports "Signup Click" for every link to the web app's sign-up form (hero, pricing plans, …), with the page and the
 * button text, so Plausible shows which button brings sign-ups. One listener: new sign-up links need no extra code.
 * The finished sign-up itself is reported by the web app ("Signup").
 */
export function SignupTracking() {
  useEffect(() => {
    // Plausible's queue: events sent before its script has loaded are kept and delivered once it has.
    if (!window.plausible) {
      const queue: NonNullable<Window["plausible"]> = (...args) => { (queue.q ??= []).push(args); };
      window.plausible = queue;
    }

    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!link || !link.href.startsWith(appRegisterUrl)) return;
      const props = { page: window.location.pathname, cta: (link.textContent || "").trim().slice(0, 60) };
      const leavesPage = event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey && link.target !== "_blank";
      if (!leavesPage) {
        window.plausible?.("Signup Click", { props });
        return;
      }
      // Leaving the page would cancel the request: send first, then follow the link.
      event.preventDefault();
      let followed = false;
      const follow = () => { if (!followed) { followed = true; window.location.assign(link.href); } };
      window.plausible?.("Signup Click", { props, callback: follow });
      window.setTimeout(follow, MAX_WAIT_MS);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
