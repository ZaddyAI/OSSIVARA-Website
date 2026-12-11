"use client";

import { useEffect } from "react";

/**
 * Adds `.is-visible` to every `[data-reveal]` element when it enters the
 * viewport. Server components can opt into the animation with a plain
 * `data-reveal` attribute — no need to become client components.
 */
export default function RevealObserver() {
  useEffect(() => {
    const targets = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]"),
    );

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );

    const seen = new WeakSet<Element>();
    const observe = (el: Element) => {
      if (seen.has(el)) return;
      seen.add(el);
      observer.observe(el);
    };

    targets.forEach((el) => {
      // Elements already in view on first paint should animate in immediately.
      observe(el);
    });

    // Filtering the changelog mounts new cards after this effect runs.
    const mutations = new MutationObserver(() => {
      document
        .querySelectorAll<HTMLElement>("[data-reveal]:not(.is-visible)")
        .forEach(observe);
    });
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutations.disconnect();
    };
  }, []);

  return null;
}
