"use client";

import { FAQS } from "@/lib/constants";

export function FaqSection() {
  return (
    <section id="faq" className="max-w-7xl mx-auto px-gutter-xl py-section border-b border-dark-outline-variant">
      <div className="flex flex-wrap items-end justify-between gap-gutter-md mb-gutter-xl">
        <h2 className="font-headline text-headline-lg text-dark-on-surface">FAQ</h2>
        <p className="font-body text-body-md text-dark-on-surface-variant max-w-md">
          Common questions about the workspace, tooling and licensing.
        </p>
      </div>

      <dl className="space-y-gutter-md">
        {FAQS.map((faq, index) => (
          <div key={index} className="bg-dark-surface-container-low border border-dark-outline-variant rounded-md p-gutter-lg">
            <dt className="font-title text-title-md text-dark-on-surface mb-gutter-sm">{faq.q}</dt>
            <dd className="font-body text-body-md text-dark-on-surface-variant">{faq.a}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
