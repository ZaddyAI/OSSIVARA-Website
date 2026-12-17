"use client";

import { useEffect, useState } from "react";
import Icon from "@/components/ui/Icon";

export function FloatingBackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("hero");
    if (!hero) {
      const onScroll = () => setVisible(window.scrollY > 450);
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
      return () => window.removeEventListener("scroll", onScroll);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(!entry.isIntersecting);
      },
      { threshold: 0.1 }
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      id="floating-back-to-top"
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      className={`fixed bottom-6 right-6 z-40 bg-dark-primary text-dark-on-primary rounded-full w-12 h-12 flex items-center justify-center shadow-lg hover:bg-dark-primary-container transition-all duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-dark-primary ${
        visible ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 translate-y-4 pointer-events-none"
      }`}
    >
      <Icon name="arrow_upward" aria-hidden="true" className="w-5 h-5" />
    </button>
  );
}
