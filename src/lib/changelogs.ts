export interface PatchSection {
  heading: string;
  items: string[];
}

export interface PatchMedia {
  label: string;
  src: string;
  poster: string;
  portrait?: boolean;
}

export interface PatchPost {
  id: string;
  category: "patch" | "engine";
  title: string;
  date: string;
  tag: string;
  description: string;
  subtitle: string;
  intro: string;
  sections: PatchSection[];
  media?: PatchMedia[];
}

export const PATCH_POSTS: Record<string, PatchPost> = {
  "patch-dec-10-jobs": {
    id: "patch-dec-10-jobs",
    category: "patch",
    title: "JOB LEDGER, SAFE RETRIES & AUTO-RESUME",
    date: "DEC 10, 2026",
    tag: "PATCH NOTES",
    description:
      "Added: generation-job ledger with safe retries, and auto-resume from the first unfinished stage.",
    subtitle: "OSSIVARA ENGINE • BACKLOGS A + C",
    intro:
      "Every generation job is now recorded, and production resumes finished work instead of re-running it — failed jobs retry safely, finished stages are never redone.",
    sections: [
      {
        heading: "ADDED — GENERATION-JOB LEDGER (A)",
        items: [
          "One ledger record per generation job: prompt, references, model, output, status (pending/running/succeeded/failed/cancelled), retry count, error and timestamps",
          "Stage-run records track status, attempts, output, model, error and timestamps for every pipeline stage",
          "A common executor seam records every run durably, with validation and default-parameter hooks for each executor",
          "CLI: studio jobs <project> [--failed] [--retry]",
        ],
      },
      {
        heading: "ADDED — SAFE RETRIES (A)",
        items: [
          "A succeeded job is never re-run",
          "Failed jobs retry on the same ledger record; cancelled jobs never auto-run",
          "Retrying refuses succeeded jobs unless forced",
        ],
      },
      {
        heading: "ADDED — AUTO-RESUME (C)",
        items: [
          "produce starts at the first stage that is not succeeded: missing record, crashed running, failed, stale, or deleted/empty output",
          "Stage records reset automatically when the source script content changes, the pipeline changes, or --fresh / --overwrite is passed",
          "Re-running an upstream stage marks every later stage stale (regen --stage X included); explicit --only bypasses resume",
        ],
      },
      {
        heading: "VERIFIED",
        items: [
          "Mock-provider end-to-end: full run, resume, --fresh, script-change invalidation, stale-after-regen — passed",
          "Executor ledger test (8 cases) and .gitignore test (9 cases) — passed; test project removed afterwards",
        ],
      },
    ],
  },
  "dev-update-2": {
    id: "dev-update-2",
    category: "engine",
    title: "STRUCTURE ALIGNMENT: 13 SKILLS & ENGINE DOCS",
    date: "DEC 10, 2026",
    tag: "DEV UPDATE #2",
    description:
      "Added: 4 support skills (13 total), engine docs, annotated pipeline examples, voice asset folders and the workspace audit.",
    subtitle: "OSSIVARA WORKSPACE • STRUCTURE ALIGNMENT",
    intro:
      "Four new skills, engine documentation, annotated pipeline examples and a full workspace audit were added.",
    sections: [
      {
        heading: "ADDED — SKILLS",
        items: [
          "reference-media-analysis — composition, lighting, palette and shot breakdowns from image/video references",
          "reference-audio-analysis — voice traits vs. performance from audio references (authorized voices only)",
          "scene-and-camera-continuity — continuity ledger for character state, props, lighting, shot size, screen direction",
          "quality-control — technical checks on media, audio and subtitles before preview and export",
          "13 skills total now discovered by the engine at runtime",
        ],
      },
      {
        heading: "ADDED — DOCS, EXAMPLES & TEMPLATES",
        items: [
          "studio/docs/ — architecture, providers, configuration, job-lifecycle, quality-control",
          "pipelines/examples/ — annotated my-workflow.toml + README (never auto-loaded)",
          "assets/voices/{references,profiles,generated} + assets/README.md; .gitkeep markers throughout assets/ and project templates",
          "Templates: 04_audio/{ambience,mix} folders + 04_audio/README.md",
          "GEMINI.md agent quickstart; additive updates to AGENTS.md, root README.md and existing skill SKILL.md files",
        ],
      },
      {
        heading: "ADDED — .GITIGNORE & AUDIT",
        items: [
          ".gitignore — generated media, .env, __pycache__, OS/editor junk, vendored tools/lemo-opuscar/, render build dirs; stages.json / jobs.json stay tracked as non-rebuildable history",
          "OSSIVARA-Audit.md — full status audit (Implemented / Partial / Missing) plus engine backlog A–G",
        ],
      },
      {
        heading: "REMOVED",
        items: [
          "OSSIVARA-Recommended-Changes.md — absorbed into OSSIVARA-Audit.md (status tables + backlog); plan complete, file removed",
        ],
      },
    ],
  },
  "patch-dec-10-demo": {
    id: "patch-dec-10-demo",
    category: "patch",
    title: "FIRST DEMO FILM — THE LITTLE STAR",
    date: "DEC 10, 2026",
    tag: "PATCH NOTES",
    description:
      "Added: first finished film — 64.3s final cut with full narration, 16:9 presentation master, animatic v1, stills and demo docs.",
    subtitle: "OSSIVARA DEMO • 19 SHOTS · 720×1280",
    intro:
      "The Little Star That Couldn't Shine added as the first finished result, with final film, presentation master, animatic and stills.",
    media: [
      {
        label: "Final film",
        src: "/demo/the-little-star-16x9.mp4",
        poster: "/stills/hero-poster-16x9.jpg",
      },
      {
        label: "Animatic v1",
        src: "/demo/the-little-star-animatic.mp4",
        poster: "/stills/animatic-poster.jpg",
        portrait: true,
      },
    ],
    sections: [
      {
        heading: "ADDED — FINAL FILM",
        items: [
          "the-little-star.mp4 — 64.3s, 9:16, 720×1280 @ 30fps, H.264 video + AAC audio, full English narration, 19 shots across six scenes and a closing card",
          "the-little-star-16x9.mp4 — 16:9 presentation master, 1280×720 @ 30fps, 64.3s",
          "Source script: TheLittleStar.md, in the Studio scripts folder; project folder: The Little Star That Couldnt Shine (shorts)",
        ],
      },
      {
        heading: "ADDED — ANIMATIC, STILLS & DOCS",
        items: [
          "the-little-star-animatic.mp4 — animatic v1 (previs), 79.0s, 9:16, 540×960 @ 30fps, 19 shot cards (shot_01–shot_19)",
          "Stills: 01-intro-star, 02-storm-boat, 03-lighthouse, 04-resolution, plus hero and animatic posters",
          "Demo docs cover specs, stills and re-render commands (remotion studio / remotion render)",
        ],
      },
      {
        heading: "CHANGED — PRODUCTION PACKAGE & CUT",
        items: [
          "Production package regenerated on OpenRouter after the first Gemini run: refined script, character locks, 19-shot storyboard with generation prompts, voiceover sheet, assembly plan",
          "Cut assembled in Remotion: code-animated beats for sky, star, storm, boat, beacon and harbor; per-shot edge-tts narration on the AAC track",
        ],
      },
      {
        heading: "NOTES",
        items: [
          "v1 music bed intentionally omitted — narration and captions carry the story alone",
          "Next step: cinematic 3D version — generate clips from the storyboard prompts into the project generations and audio folders, then preview → --approve → export",
        ],
      },
    ],
  },
  "dev-update-1": {
    id: "dev-update-1",
    category: "engine",
    title: "WORKSPACE & ENGINE v0.1",
    date: "DEC 09, 2026",
    tag: "DEV UPDATE #1",
    description:
      "Added: workspace skeleton, first 9 skills, studio engine v0.1 CLI/SDK, 4 pipelines and the bible knowledge base.",
    subtitle: "OSSIVARA STUDIO • WORKSPACE CREATED",
    intro:
      "The workspace starts here: a nine-folder structure, a runtime-discovered engine and the short, drama, video and zelva pipelines.",
    sections: [
      {
        heading: "ADDED — WORKSPACE SKELETON",
        items: [
          "Folders: .agents/, assets/, bible/, pipelines/, projects/ (short / drama-series / video templates), scripts/, studio/, tools/",
          "AGENTS.md workspace rules, root README.md, CLAUDE.md, .env.example / .env, tools/new-project.cmd",
        ],
      },
      {
        heading: "ADDED — SKILLS (FIRST BATCH)",
        items: [
          "Base six: ai-drama-direction, audio-and-voice-design, character-consistency, post-edit-and-assembly, viral-shorts-scripting, visual-prompt-craft",
          "Workflow: create-video-from-script",
          "Third-party: lemo-opuscar (+ vendored library clone in tools/lemo-opuscar/) and zelva-story-video",
        ],
      },
      {
        heading: "ADDED — STUDIO ENGINE v0.1",
        items: [
          "Runtime discovery of skills, templates, pipelines, scripts, tools, rules and assets; context-pack builder with max_context_chars",
          "Providers: Anthropic, OpenAI-compatible (OpenRouter / Gemini / DeepSeek / OpenAI / Ollama), plus offline mock for free smoke tests",
          "Pipeline TOML loader and execution engine with per-stage prompts (studio/prompts/), fail-fast stage results, --only / --skip / --dry-run / --interactive",
          "production-config.json decision record (selection.py, wizard.py); deterministic shots.json manifest (manifest.py); preview/export render with approval gate (render.py); stage-2 executor interface",
          "CLI: doctor, list, context, produce, wizard, status, preview, export, regen, manifest, new — wrapped by tools/studio.cmd",
          "Pipelines: drama, short, video, zelva; config in studio.toml",
        ],
      },
      {
        heading: "ADDED — KNOWLEDGE BASE & FIRST CONTENT",
        items: [
          "bible/: tools-registry.md, style guides (cinematic-3d-animation, documentary-realism, hand-drawn-2d-story), voice-and-audio-standards.md, format-and-duration-matrix.md",
          "First script: scripts/TheLittleStar.md, plus script template and inbox README",
        ],
      },
    ],
  },
};

export const PATCH_FILTERS = [
  { id: "all", label: "All" },
  { id: "patch", label: "Patch Notes" },
  { id: "engine", label: "Development Updates" },
];
