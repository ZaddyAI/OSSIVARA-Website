import type { CSSProperties } from "react";
import { FEATURES_SECTION } from "@/lib/constants";
import Icon from "@/components/Icon";

const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

export default function Features() {
  return (
    <section
      id="features"
      className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-xl py-section border-b border-dark-outline-variant scroll-mt-16"
    >
      <div className="flex flex-col gap-gutter-xs mb-gutter-xl" data-reveal>
        <span className="font-label text-label-md text-dark-primary">
          {FEATURES_SECTION.eyebrow}
        </span>
        <h2 className="font-headline text-headline-lg text-dark-on-surface">
          {FEATURES_SECTION.headline}
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
        {FEATURES_SECTION.items.map((item, index) => (
          <article
            key={item.title}
            data-component-id="card-elevated"
            data-component-type="card"
            data-component-variant="elevated"
            data-reveal
            style={delay((index % 3) * 80)}
            className="lift-card group bg-dark-surface-container-low border border-dark-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm h-full"
          >
            <div className="flex items-center gap-gutter-sm">
              <Icon
                name={item.icon}
                className="text-[24px] text-dark-primary transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-110"
              />
              <h3 className="font-title text-title-lg text-dark-on-surface transition-colors duration-state-change group-hover:text-dark-primary">
                {item.title}
              </h3>
            </div>
            <p className="font-body text-body-md text-dark-on-surface-variant">{item.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
