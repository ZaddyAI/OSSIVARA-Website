const SKILLS = [
  { name: "viral-shorts-scripting", body: "Hooks, pacing and vertical Short scripts that hold attention." },
  { name: "ai-drama-direction", body: "Episodic arcs, dialogue subtext and emotional beats." },
  { name: "visual-prompt-craft", body: "Model-ready image & video prompts with camera language." },
  { name: "character-consistency", body: "Locked faces, outfits and proportions across every shot." },
  { name: "audio-and-voice-design", body: "Voice direction, lip-sync prep, TTS tags, music & SFX cues." },
  { name: "post-edit-and-assembly", body: "FFmpeg assembly, captions, color and export masters." },
  { name: "create-video-from-script", body: "The universal orchestrator: scripts/ in, project folder out." },
  { name: "lemo-opuscar", body: "Films made entirely in code — 99 styles from the Lemo-Opuscar library." },
  { name: "zelva-story-video", body: "90–105s hand-drawn 2D story Shorts, topic to final assembly." },
  { name: "reference-media-analysis", body: "Composition, lighting, palette and shot breakdowns from references." },
  { name: "reference-audio-analysis", body: "Stable voice traits vs. performance — authorized voices only." },
  { name: "scene-and-camera-continuity", body: "Continuity ledger: props, light, screen direction, shot state." },
  { name: "quality-control", body: "Technical checks on media, audio and subtitles before export." },
];

const PIPELINES = [
  {
    name: "Short",
    meta: "9:16 · 5 stages",
    body: "Vertical Shorts & Reels — script, characters, storyboard, audio, assembly. The Little Star ran on this one.",
    tag: "Most used",
  },
  {
    name: "Drama",
    meta: "Episodic · 6 stages",
    body: "Series bible → episode script → characters → shotlist, with per-episode folders and continuity across the season.",
    tag: "Series",
  },
  {
    name: "Video",
    meta: "16:9 · 5 stages",
    body: "Standalone films — YouTube videos, trailers, music videos, ads and stories that need room to breathe.",
    tag: "Standalone",
  },
  {
    name: "Zelva",
    meta: "2D story · 5 stages",
    body: "Hand-drawn shocking-true-story Shorts: topic → script → 8-second multi-shot prompts → assembled final cut.",
    tag: "Warden AI skill",
    note: "Powered by the Warden AI skill — every Zelva video carries the “Skill provided by Warden AI” credit by license.",
  },
];

export default function Skills() {
  return (
    <>
      <section id="skills" className="scroll-mt-24 border-t border-line bg-abyss/50 py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5">
          <div className="font-mono text-[11px] font-bold tracking-[0.35em] text-gold">
            04 — TRAINABLE SKILLS
          </div>
          <h2 className="mt-4 font-display uppercase leading-[0.95]">
            <span className="block text-5xl md:text-6xl">13 skills.</span>
            <span className="block text-5xl text-gold md:text-6xl">One universe.</span>
          </h2>
          <p className="mt-6 max-w-2xl leading-relaxed text-mist">
            Every skill is a folder you can train by hand — drop rules into its
            training notes and examples, and the engine injects them into
            every run. Your style compounds.
          </p>

          <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {SKILLS.map((s, i) => (
              <article
                key={s.name}
                className="group border border-line bg-panel/50 p-5 transition-colors hover:border-neon/70"
              >
                <div className="font-mono text-[10px] font-bold tracking-widest text-gold/80">
                  SKILL-{String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="mt-3 break-all font-mono text-sm font-bold text-white group-hover:text-gold">
                  {s.name}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-mist">{s.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="pipelines" className="scroll-mt-24 border-t border-line py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5">
          <div className="font-mono text-[11px] font-bold tracking-[0.35em] text-gold">
            05 — PIPELINES
          </div>
          <h2 className="mt-4 font-display uppercase leading-[0.95]">
            <span className="block text-5xl md:text-6xl">Pick your</span>
            <span className="text-outline block text-5xl md:text-6xl">Format.</span>
          </h2>

          <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {PIPELINES.map((p) => (
              <article
                key={p.name}
                className="flex flex-col border border-line bg-panel/60 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-gold/60"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.25em] text-neon">
                    {p.tag}
                  </span>
                  <span className="font-mono text-[10px] tracking-widest text-mist">{p.meta}</span>
                </div>
                <h3 className="mt-6 font-display text-4xl uppercase">{p.name}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-mist">{p.body}</p>
                {p.note && <p className="mt-4 border-t border-line/70 pt-3 text-[11px] leading-relaxed text-mist/80">{p.note}</p>}
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
