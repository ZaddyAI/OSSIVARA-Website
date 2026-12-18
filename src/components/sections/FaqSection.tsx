"use client";

import { useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { FAQS } from "@/lib/constants";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section id="faq" className="max-w-7xl mx-auto px-gutter-xl py-section border-b border-dark-outline-variant">
      <Reveal className="flex flex-wrap items-end justify-between gap-gutter-md mb-gutter-xl">
        <h2 className="font-headline text-headline-lg text-dark-on-surface">FAQ</h2>
        <p className="font-body text-body-md text-dark-on-surface-variant max-w-md">
          Common questions about the workspace, tooling and licensing.
        </p>
      </Reveal>

      <dl className="space-y-gutter-md">
        {FAQS.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <Reveal key={index} delay={index * 60}>
              <div
                className={`group bg-dark-surface-container-low border rounded-md transition-all duration-300 ease-out ${
                  isOpen
                    ? "border-dark-primary/70 shadow-[0_16px_40px_-26px_rgba(76,214,251,0.6)]"
                    : "border-dark-outline-variant hover:border-dark-primary/60 hover:bg-dark-surface-container hover:-translate-y-0.5"
                }`}
              >
                <dt className="font-title text-title-md text-dark-on-surface">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-gutter-md text-left p-gutter-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary rounded-md"
                  >
                    <span className={`transition-colors duration-200 ${isOpen ? "text-dark-primary" : "group-hover:text-dark-primary"}`}>
                      {faq.q}
                    </span>
                    <span
                      className={`inline-flex shrink-0 items-center justify-center w-7 h-7 rounded-xs border transition-all duration-300 ease-out ${
                        isOpen
                          ? "rotate-180 border-dark-primary bg-dark-primary text-dark-on-primary"
                          : "border-dark-outline-variant text-dark-on-surface-variant group-hover:border-dark-primary group-hover:text-dark-primary"
                      }`}
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    </span>
                  </button>
                </dt>
                <dd
                  className={`grid transition-all duration-300 ease-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="font-body text-body-md text-dark-on-surface-variant px-gutter-lg pb-gutter-lg">
                      {faq.a}
                    </p>
                  </div>
                </dd>
              </div>
            </Reveal>
          );
        })}
      </dl>
    </section>
  );
}
