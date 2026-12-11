/* ════════════════════════════════════════════════════════════════════════════════
   CONTENT — sourced from the OSSIVARA Studio workspace
   Demo film, 13 skills, 4 pipelines, engine commands and changelog
   ════════════════════════════════════════════════════════════════════════════════ */

export const SITE_META = {
  version: "v1.0.0",
  copyright: "© 2026 OSSIVARA",
};

/* Sections used by the rail + header. Header hides #hero, like the reference. */
export const SECTIONS = [
  { id: "hero", label: "Hero" },
  { id: "showcase", label: "Demos" },
  { id: "engine", label: "Engine" },
  { id: "features", label: "Features" },
  { id: "skills-pipelines", label: "Skills" },
  { id: "patch-notes", label: "Patch Notes" },
] as const;

/* ── The first end-to-end result, produced in the Studio workspace ─────────── */

export const DEMO_FILM = {
  title: "The Little Star That Couldn't Shine",
  video: "/demo/the-little-star-16x9.mp4",
  poster: "/stills/hero-poster-16x9.jpg",
};

export const HERO = {
  headline: "Turn a script into a finished AI film.",
  body:
    "A structured workspace for AI Shorts, Dramas and experimental video, with skills you can train over time.",
  ctaPrimary: "Get Started",
  ctaSecondary: "Watch the Demo",
  chapters: [
    {
      id: "the-little-star",
      title: "THE LITTLE STAR",
      time: 0,
      duration: "0:00",
      image: "/stills/01-intro-star.jpg",
      position: "center 33%",
    },
    {
      id: "the-storm",
      title: "THE STORM",
      time: 17,
      duration: "0:17",
      image: "/stills/02-storm-boat.jpg",
      position: "center 78%",
    },
    {
      id: "the-lighthouse",
      title: "THE LIGHTHOUSE",
      time: 36,
      duration: "0:36",
      image: "/stills/03-lighthouse.jpg",
      position: "center 64%",
    },
    {
      id: "the-resolution",
      title: "THE RESOLUTION",
      time: 49,
      duration: "0:49",
      image: "/stills/04-resolution.jpg",
      position: "center 34%",
    },
  ],
};

/* ── Video showcase: one film, four real chapters, one cinematic player ────── */

export const VIDEO_SHOWCASE = {
  eyebrow: "01 // DEMO VIDEOS",
  headline: "Demo Videos You Can Create",
  body:
    "The first finished cut, chapter by chapter. Move through the film with the controller — every frame was produced by the short pipeline and the OSSIVARA engine.",
  hint: "4 CHAPTERS · 64 SECONDS · 16:9 PRESENTATION",
  project: "OSSIVARA",
  projectMeta: "SHORT PIPELINE · 5 STAGES",
  film: DEMO_FILM,
  chapters: HERO.chapters,
  pipeline: {
    title: "Short",
    meta: "9:16 · 5 STAGES",
    stages: [
      "Refine production script",
      "Character sheets & style lock",
      "Shot list + generation prompts",
      "Voiceover / SFX / music sheet",
      "Edit plan & render instructions",
    ],
  },
};

/* ── Engine ─────────────────────────────────────────────────────────────────── */

export const ENGINE_SECTION = {
  eyebrow: "02 // ENGINE",
  headline: "Structural Script-to-Video Engine",
  body:
    "Run the full pipeline from the CLI with runtime discovery, job tracking and a mandatory preview gate.",
  guarantees: [
    "Runtime discovery — nothing hard-coded",
    "Preview gate — export locked until approved",
    "Auto-resume — never redo finished stages",
    "Job ledger — every generation recorded",
  ],
  terminalTitle: "studio.cmd — CLI",
  terminalType: "POWERSHELL",
  terminalLines: [
    { text: "$ tools\\studio.cmd doctor", kind: "cmd" },
    { text: "✓ 13 skills · 4 pipelines · ffmpeg/git OK", kind: "ok" },
    { text: "$ tools\\studio.cmd produce TheLittleStar", kind: "cmd" },
    { text: "✓ script ✓ characters ✓ storyboard", kind: "ok" },
    { text: "✓ audio ✓ assembly — package complete", kind: "ok" },
    { text: "$ tools\\studio.cmd preview \"The Little Star\" --approve", kind: "cmd" },
    { text: "✓ approved — export unlocked", kind: "ok" },
    { text: "$ tools\\studio.cmd export \"The Little Star\"", kind: "cmd" },
    { text: "✓ clean + subtitled masters rendered", kind: "ok" },
  ],
  stepsHeadline: "Five Stages",
  steps: [
    {
      n: "01",
      title: "Drop a script",
      body: "Any .md or .txt into scripts/. Title, format and aspect are read from its header.",
    },
    {
      n: "02",
      title: "Produce",
      body: "Runs the short pipeline's five stages — script, characters, storyboard, audio, assembly — and saves each output into the project folder.",
    },
    {
      n: "03",
      title: "Generate media",
      body: "Keyframes, Kling/Veo clips, ElevenLabs narration and music land in the project folders.",
    },
    {
      n: "04",
      title: "Preview & approve",
      body: "Watch the rough cut. Fix one shot with regen. Approve only what you actually saw.",
    },
    {
      n: "05",
      title: "Export",
      body: "Clean and subtitled masters render in 06_exports/ — locked until preview approval.",
    },
  ],
};

/* ── Features ───────────────────────────────────────────────────────────────── */

export const FEATURES_SECTION = {
  eyebrow: "03 // FEATURES",
  headline: "Built for Reliable Production",
  items: [
    {
      icon: "radar",
      title: "Dynamic Discovery",
      body: "Skills, templates, pipelines, bible and rules are found at runtime. Drop a file in — the engine picks it up. Nothing is hard-coded.",
    },
    {
      icon: "power",
      title: "Pluggable AI",
      body: "Anthropic, OpenAI, OpenRouter, Gemini, DeepSeek or local Ollama via studio.toml. Keys stay in .env; the default is OpenRouter's free model.",
    },
    {
      icon: "verified_user",
      title: "Preview Gate",
      body: "A rough cut must be watched and approved before export unlocks — and any regen immediately re-locks it. What you approved is what ships.",
    },
    {
      icon: "replay",
      title: "Auto-Resume",
      body: "Stage 3 died at 2 a.m.? Produce resumes at the first incomplete stage instead of redoing finished work. Script changes invalidate safely.",
    },
    {
      icon: "fact_check",
      title: "Job Ledger",
      body: "Every generation call is recorded — prompt, model, refs, output, status, retries, errors. Failed jobs retry safely; successes are never repeated.",
    },
    {
      icon: "tune",
      title: "Decision Record",
      body: "Model, skills, tools, assets, rules and approvals live in one hand-editable production-config.json per project. CLI flags override it.",
    },
  ],
};

/* ── Skills & pipelines ─────────────────────────────────────────────────────── */

export const SKILLS_PIPELINES_SECTION = {
  eyebrow: "04 // SKILLS & PIPELINES",
  headline: "4 Pipelines & 13 Trainable Skills",
  body:
    "Choose a pipeline format and pair it with modular skills you can train with your own notes and benchmark examples.",
  pipelines: [
    {
      id: "short",
      meta: "9:16 · 5 STAGES",
      tag: "Most used",
      tagVariant: "primary",
      title: "Short",
      body: "Vertical Shorts & Reels — script, characters, storyboard, audio, assembly. The Little Star ran on this one.",
    },
    {
      id: "drama",
      meta: "16:9 · 6 STAGES",
      tag: "Series",
      tagVariant: "neutral",
      title: "Drama",
      body: "Series bible → episode script → characters → shotlist → audio → assembly, with per-episode folders and season continuity.",
    },
    {
      id: "video",
      meta: "16:9 · 5 STAGES",
      tag: "Standalone",
      tagVariant: "neutral",
      title: "Video",
      body: "Standalone 16:9 films — YouTube videos, trailers, music videos, ads and stories that need room to breathe.",
    },
    {
      id: "zelva",
      meta: "9:16 · 5 STAGES",
      tag: "Story Shorts",
      tagVariant: "neutral",
      title: "Zelva",
      body: "Skill-shipped workflow: 90–105s hand-drawn 2D true-story Shorts with 8-second multi-shot prompts.",
    },
  ],
  skills: [
    {
      id: "viral-shorts-scripting",
      title: "Viral Shorts Scripting",
      name: "viral-shorts-scripting",
      body: "High-retention vertical Short scripts with 0–3s hooks, visual beat timing and payoff endings.",
    },
    {
      id: "ai-drama-direction",
      title: "AI Drama Direction",
      name: "ai-drama-direction",
      body: "Narrative AI dramas with scene breakdowns, dialogue subtext, emotional pacing and cliffhangers.",
    },
    {
      id: "visual-prompt-craft",
      title: "Visual Prompt Craft",
      name: "visual-prompt-craft",
      body: "Model-ready image and video prompts with camera motion, lighting and style tokens.",
    },
    {
      id: "character-consistency",
      title: "Character Consistency",
      name: "character-consistency",
      body: "Locked faces, outfits, proportions and visual identity across every shot and episode.",
    },
    {
      id: "audio-and-voice-design",
      title: "Audio and Voice Design",
      name: "audio-and-voice-design",
      body: "Voiceovers, dialogue, lip-sync prep, music cues and SFX layering for shorts and dramas.",
    },
    {
      id: "post-edit-and-assembly",
      title: "Post-Edit and Assembly",
      name: "post-edit-and-assembly",
      body: "Clip assembly, audio muxing, subtitles, color and final exports with FFmpeg.",
    },
    {
      id: "create-video-from-script",
      title: "Create Video from Script",
      name: "create-video-from-script",
      body: "The universal orchestrator: scripts/ in, a fully scaffolded project folder out.",
    },
    {
      id: "lemo-opuscar",
      title: "Lemo-Opuscar",
      name: "lemo-opuscar",
      body: "Films made entirely in code across 99 Lemo-Opuscar visual styles.",
    },
    {
      id: "zelva-story-video",
      title: "Zelva Story Video",
      name: "zelva-story-video",
      body: "90–105s hand-drawn 2D story Shorts: topic → script → 8s prompts → assembly.",
    },
    {
      id: "reference-media-analysis",
      title: "Reference Media Analysis",
      name: "reference-media-analysis",
      body: "Composition, lighting, palette and shot breakdowns from image and video references.",
    },
    {
      id: "reference-audio-analysis",
      title: "Reference Audio Analysis",
      name: "reference-audio-analysis",
      body: "Stable voice traits vs. performance from audio references — authorized voices only.",
    },
    {
      id: "scene-and-camera-continuity",
      title: "Scene and Camera Continuity",
      name: "scene-and-camera-continuity",
      body: "Continuity ledger: character state, props, lighting, shot size and screen direction.",
    },
    {
      id: "quality-control",
      title: "Quality Control",
      name: "quality-control",
      body: "Technical checks on media, audio and subtitles before preview and export.",
    },
  ],
};

/* ── Footer ─────────────────────────────────────────────────────────────────── */

export const FOOTER = {
  brandName: "OSSIVARA STUDIO",
  brandDesc: "An intelligent universe of visual storytelling.",
  links: [
    { label: "DEMOS", href: "/#showcase" },
    { label: "ENGINE", href: "/#engine" },
    { label: "SKILLS", href: "/#skills-pipelines" },
    { label: "PATCH NOTES", href: "/#patch-notes" },
    { label: "GITHUB", href: "https://github.com/ZaddyAI/OSSIVARA-Website" },
  ],
};

export const CHANGELOG_SECTION = {
  eyebrow: "05 // CHANGELOG",
  headline: "Patch Notes & Dev Updates",
};
