import type { CSSProperties } from "react";
import { SKILLS_PIPELINES_SECTION } from "@/lib/constants";

const TAG_STYLES: Record<string, string> = {
  primary: "bg-dark-primary font-bold text-dark-on-primary",
  neutral: "bg-dark-surface-container-high text-dark-on-surface",
};

const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

export default function SkillsAndPipelines() {
  return (
    <section
      id="skills-pipelines"
      className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-xl py-section border-b border-dark-outline-variant scroll-mt-16"
    >
      <div className="flex flex-wrap items-end justify-between gap-gutter-md mb-gutter-xl">
        <div className="flex flex-col gap-gutter-xs" data-reveal>
          <span className="font-label text-label-md text-dark-primary">
            {SKILLS_PIPELINES_SECTION.eyebrow}
          </span>
          <h2 className="font-headline text-headline-lg text-dark-on-surface">
            {SKILLS_PIPELINES_SECTION.headline}
          </h2>
        </div>
        <p
          className="font-body text-body-md text-dark-on-surface-variant max-w-md"
          data-reveal
          style={delay(120)}
        >
          {SKILLS_PIPELINES_SECTION.body}
        </p>
      </div>

      {/* 4 Pipelines */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch mb-gutter-xl">
        {SKILLS_PIPELINES_SECTION.pipelines.map((pipeline, index) => (
          <article
            key={pipeline.id}
            data-reveal
            style={delay(index * 80)}
            className="lift-card group bg-dark-surface-container border border-dark-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-sm h-full"
          >
            <div className="flex flex-col gap-gutter-xs">
              <div className="flex items-center justify-between gap-gutter-xs">
                <span className="font-label text-label-md text-dark-primary">
                  {pipeline.meta}
                </span>
                <span
                  className={`px-gutter-xs py-gutter-xs rounded-xs font-label text-label-sm ${
                    TAG_STYLES[pipeline.tagVariant] ?? TAG_STYLES.neutral
                  }`}
                >
                  {pipeline.tag}
                </span>
              </div>
              <h3 className="font-title text-title-lg text-dark-on-surface transition-colors duration-state-change group-hover:text-dark-primary">
                {pipeline.title}
              </h3>
            </div>
            <p className="font-body text-body-md text-dark-on-surface-variant">
              {pipeline.body}
            </p>
          </article>
        ))}
      </div>

      {/* 13 Skills Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-md items-stretch">
        {SKILLS_PIPELINES_SECTION.skills.map((skill, index) => (
          <div
            key={skill.id}
            data-reveal
            style={delay((index % 3) * 70)}
            className="group bg-dark-surface-container-low border border-dark-outline-variant rounded-sm p-gutter-md flex flex-col gap-gutter-xs transition-colors duration-200 hover:border-dark-primary/60 hover:bg-dark-surface-container"
          >
            <span className="flex items-center gap-gutter-xs">
              <span
                className="h-1 w-1 rounded-full bg-dark-primary/60 transition-transform duration-200 group-hover:scale-150"
                aria-hidden="true"
              />
              <span className="font-title text-title-md text-dark-on-surface transition-colors duration-state-change group-hover:text-dark-primary">
                {skill.title}
              </span>
            </span>
            <span className="font-label text-label-sm text-dark-on-surface-variant">
              {skill.name}
            </span>
            <p className="font-body text-body-md text-dark-on-surface-variant">
              {skill.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
