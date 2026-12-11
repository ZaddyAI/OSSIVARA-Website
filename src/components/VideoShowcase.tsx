import { VIDEO_SHOWCASE } from "@/lib/constants";
import VideoPlayer from "@/components/video/VideoPlayer";
import type { PlayerTrack } from "@/components/video/useVideoEngine";

const { chapters, film, pipeline } = VIDEO_SHOWCASE;

const DEMO_TRACKS: PlayerTrack[] = chapters.map((chapter) => ({
  id: chapter.id,
  title: chapter.title,
  src: film.video,
  poster: film.poster,
  time: chapter.time,
  durationLabel: chapter.duration,
  aspect: "16:9",
  backdrop: chapter.image,
  position: chapter.position,
  downloadName: "the-little-star-16x9.mp4",
}));

export default function VideoShowcase() {
  return (
    <section
      id="showcase"
      className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-xl py-section border-b border-dark-outline-variant scroll-mt-16"
    >
      <div className="flex flex-wrap items-end justify-between gap-gutter-md mb-gutter-xl">
        <div className="flex flex-col gap-gutter-xs" data-reveal>
          <span className="font-label text-label-md text-dark-primary">
            {VIDEO_SHOWCASE.eyebrow}
          </span>
          <h2 className="font-headline text-headline-lg text-dark-on-surface">
            {VIDEO_SHOWCASE.headline}
          </h2>
        </div>
        <div className="flex max-w-md flex-col items-start gap-gutter-sm" data-reveal>
          <p className="font-body text-body-md text-dark-on-surface-variant">
            {VIDEO_SHOWCASE.body}
          </p>
          <span className="font-label text-label-sm uppercase tracking-wider text-dark-primary/80">
            {VIDEO_SHOWCASE.hint}
          </span>
        </div>
      </div>

      <div data-reveal>
        <VideoPlayer
          tracks={DEMO_TRACKS}
          project="OSSIVARA"
          autoPlay={false}
          listenForPlay
          showThumbnails
          downloadName="the-little-star-16x9.mp4"
        />
      </div>

      {/* Pipeline context strip */}
      <div
        className="mt-gutter-md flex flex-wrap items-center justify-between gap-gutter-md rounded-md border border-dark-outline-variant bg-dark-surface-container-low px-gutter-lg py-gutter-md"
        data-reveal
      >
        <div className="flex flex-wrap items-center gap-gutter-sm">
          <span className="font-label text-label-md text-dark-primary">{pipeline.meta}</span>
          <span className="font-body text-body-md text-dark-on-surface">
            {pipeline.title} pipeline
          </span>
          <span className="font-label text-label-sm text-dark-on-surface-variant">
            {VIDEO_SHOWCASE.projectMeta}
          </span>
        </div>
        <div className="flex flex-wrap gap-gutter-xs">
          {pipeline.stages.map((stage, index) => (
            <span
              key={stage}
              className="inline-flex items-center gap-gutter-xs rounded-full border border-dark-outline-variant px-gutter-sm py-1 font-label text-[10px] uppercase tracking-wider text-dark-on-surface-variant transition-colors duration-200 hover:border-dark-primary/60 hover:text-dark-primary"
            >
              <span className="tabular-nums text-dark-primary/70">
                {String(index + 1).padStart(2, "0")}
              </span>
              {stage}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
