import type { CSSProperties } from "react";
import { ENGINE_SECTION } from "@/lib/constants";
import Icon from "@/components/Icon";

const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

export default function Engine() {
  return (
    <section
      id="engine"
      className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-xl py-section border-b border-dark-outline-variant scroll-mt-16"
    >
      <div className="flex flex-wrap items-end justify-between gap-gutter-md mb-gutter-xl">
        <div className="flex flex-col gap-gutter-xs" data-reveal>
          <span className="font-label text-label-md text-dark-primary">
            {ENGINE_SECTION.eyebrow}
          </span>
          <h2 className="font-headline text-headline-lg text-dark-on-surface">
            {ENGINE_SECTION.headline}
          </h2>
        </div>
        <p
          className="font-body text-body-md text-dark-on-surface-variant max-w-md"
          data-reveal
          style={delay(120)}
        >
          {ENGINE_SECTION.body}
        </p>
      </div>

      <div className="grid grid-cols-12 gap-gutter-md lg:gap-gutter-xl items-start mb-gutter-xl">
        <div className="col-span-12 min-w-0 lg:col-span-5" data-reveal="left">
          <div className="group h-full bg-dark-surface-container-low border border-dark-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md transition-colors duration-200 hover:border-dark-primary/60">
            <span className="font-label text-label-md text-dark-primary">
              ENGINE GUARANTEES
            </span>
            <ul className="flex flex-col gap-gutter-sm">
              {ENGINE_SECTION.guarantees.map((guarantee, index) => (
                <li
                  key={index}
                  className="flex items-center gap-gutter-sm font-body text-body-md text-dark-on-surface"
                >
                  <Icon
                    name="check_circle"
                    className="text-[24px] text-dark-primary transition-transform duration-200 group-hover:scale-110"
                  />
                  <span className="min-w-0">{guarantee}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div
          className="col-span-12 min-w-0 lg:col-span-7 overflow-hidden rounded-md border border-dark-outline-variant bg-dark-surface-container-lowest transition-colors duration-200 hover:border-dark-primary/60"
          data-reveal="right"
          style={delay(140)}
        >
          <div className="px-gutter-lg py-gutter-sm bg-dark-surface-container border-b border-dark-outline-variant flex items-center justify-between">
            <span className="font-label text-label-md text-dark-on-surface">
              {ENGINE_SECTION.terminalTitle}
            </span>
            <span className="font-label text-label-sm text-dark-primary">
              {ENGINE_SECTION.terminalType}
            </span>
          </div>
          <div className="overflow-x-auto p-gutter-lg flex flex-col gap-gutter-xs font-label text-label-md">
            {ENGINE_SECTION.terminalLines.map((line, index) => (
              <div
                key={index}
                className={
                  line.kind === "ok"
                    ? "whitespace-nowrap text-dark-primary"
                    : `${index > 0 ? "pt-gutter-xs" : ""} whitespace-nowrap text-dark-on-surface`
                }
              >
                {line.text}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-gutter-md items-stretch">
        {ENGINE_SECTION.steps.map((step, index) => (
          <article
            key={step.n}
            data-reveal
            style={delay(index * 70)}
            className="lift-card group bg-dark-surface-container-low border border-dark-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-xs h-full"
          >
            <span className="font-label text-label-md text-dark-primary">{step.n}</span>
            <h3 className="font-title text-title-md text-dark-on-surface transition-colors duration-state-change group-hover:text-dark-primary">
              {step.title}
            </h3>
            <p className="font-body text-body-md text-dark-on-surface-variant">{step.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
