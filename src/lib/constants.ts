/* Central editable data for the OSSIVARA website.
 * Edit titles, copy, links, pack lists and changelog entries here.
 */

export const GITHUB = '';

/* ---------- Types ---------- */
export interface Section {
  id: string;
  label: string;
}

export interface Reel {
  id: string;
  title: string;
  meta: string;
  img: string;
  videoSrc?: string;
  srtSrc?: string;
  desc: string;
  caption: string;
  details?: string;
}

export interface Step {
  n: string;
  name: string;
  desc: string;
}

export interface Capability {
  icon: string;
  title: string;
  desc: string;
}

export interface Part {
  meta: string;
  name: string;
  desc: string;
}

export interface Pack {
  name: string;
  slug: string;
  desc: string;
}

export interface FAQ {
  q: string;
  a: string;
}

export interface ChangelogFilter {
  key: string;
  label: string;
}

export interface ChangelogSection {
  heading: string;
  items: string[];
}

export interface ChangelogMediaItem {
  id: string;
  title: string;
  src: string;
  type?: 'image' | 'video' | 'audio';
  poster?: string;
  srtSrc?: string;
  meta?: string;
}

export interface ChangelogEntry {
  id: string;
  category: 'studio' | 'packs' | 'tools';
  badge: string;
  meta: string;
  title: string;
  desc: string;
  summary: string;
  media?: ChangelogMediaItem[];
  sections: ChangelogSection[];
}

/* ---------- Navigation ---------- */
export const SECTIONS: Section[] = [
  { id: 'demos', label: 'Demos' },
  { id: 'how-it-works', label: 'How It Works' },
  { id: 'parts', label: '4 Parts' },
  { id: 'packs', label: 'Studio Packs' },
  { id: 'faq', label: 'FAQ' },
  { id: 'changelog', label: 'Changelog' },
];

/* ---------- Hero / Demos ---------- */
export const REELS: Reel[] = [
  {
    id: 'film',
    title: 'He Saved 669 Children And Kept It Secret',
    meta: '9:16 · 01:43 · MP4',
    img: '/images/film-my-film.jpg',
    videoSrc: '/films/He Saved 669 Children And Kept It Secret/He Saved 669 Children And Kept It Secret.mp4',
    srtSrc: '/films/He Saved 669 Children And Kept It Secret/caption.srt',
    desc:
      'First complete vertical Short from OSSIVARA V2 (films/my-film): 13 eight-second clips, one voiceover, burned yellow captions and an auto ambient bed.',
    caption: 'September first, 1939. Two hundred fifty children crowd a Prague train station…',
    details: 'redpixel-story-shorts · redpixel-creative-style · image-then-animate · vertical-short-100s',
  },
  {
    id: 'redpixel',
    title: 'RedPixel Creative Style',
    meta: 'STYLE PACK · 2D',
    img: '/images/redpixel-desert.jpg',
    desc:
      'Hand-drawn 2D look with thick wobbly ink and gouache grain — a reference frame from the Desert Mine Diver example.',
    caption: 'A thousand feet under the ground, the gold mine is full of water.',
    details: 'styles/redpixel-creative-style · breakdowns.md & reference contact sheets',
  },
  {
    id: 'dogpit',
    title: 'Dog Pit Advisor',
    meta: 'SKILL EXAMPLE · 2D',
    img: '/images/redpixel-dogpit.jpg',
    desc:
      'One of four example scripts in redpixel-story-shorts, visualised in the RedPixel house style.',
    caption: 'The old advisor doesn’t beg. He asks for one thing.',
    details: 'skills/redpixel-story-shorts · example script + RedPixel style lock',
  },
  {
    id: 'grainpop',
    title: 'Grain Pop Look',
    meta: 'STYLE PACK · 2 VARIANTS',
    img: '/images/grain-pop.jpg',
    desc:
      'Grain-pop style in two variants: blue puffer / orange and a clean pencil sketchbook look for 60-second Shorts.',
    caption: 'Variant A — blue puffer / orange · Variant B — pencil sketchbook',
    details: 'styles/grain-pop · formats/grain-pop-60s (7–8 scenes, 2.8 words/s)',
  },
];

/* ---------- Pipeline ---------- */
export const STEPS: Step[] = [
  { n: '01', name: 'Setup', desc: 'Create the film folder and link four packs.' },
  { n: '02', name: 'Topic', desc: 'Pick a topic that passes the skill’s rules.' },
  { n: '03', name: 'Script', desc: 'Write, self-check and save script.txt.' },
  { n: '04', name: 'Voiceover', desc: 'Record the voice and capture word timestamps.' },
  {
    n: '05',
    name: 'Image prompts',
    desc: 'Character refs, then backgrounds, then start frames.',
  },
  { n: '06', name: 'Animation prompts', desc: 'One animation prompt per 8 s clip.' },
  { n: '07', name: 'Assemble', desc: 'Join clips, burn captions and mix audio.' },
  { n: '08', name: 'Publish', desc: 'Title, description and tags, ready to upload.' },
];

export const CAPABILITIES: Capability[] = [
  {
    icon: 'radar',
    title: 'Runtime Pack Loading',
    desc:
      'Skills, styles, prompters and formats are folders with pack.json — studio.py discovers them at runtime.',
  },
  {
    icon: 'power',
    title: 'Bring Your Own Tools',
    desc:
      'Any voiceover, image or video generator works — ElevenLabs, Flow/Veo, Kling or your own stack.',
  },
  {
    icon: 'verified_user',
    title: 'Agent-Ready Context',
    desc:
      'studio.py context builds one CONTEXT.md from STUDIO.md, the chosen packs, credits and notes.',
  },
  {
    icon: 'fact_check',
    title: 'Assemble & Quality Gate',
    desc:
      'assemble.py joins clips, burns captions and mixes audio; check_video.py checks the final cut.',
  },
];

/* ---------- Four swappable parts ---------- */
export const PARTS: Part[] = [
  {
    meta: 'STORY · SCRIPT ONLY',
    name: 'Story Skill',
    desc:
      'Topic rules, title format, script craft, self check and example scripts. Never decides visuals.',
  },
  {
    meta: 'LOOK · VISUALS ONLY',
    name: 'Visual Style',
    desc:
      'Style Lock paragraph, palette, character look, lighting and camera language. Never decides story or timing.',
  },
  {
    meta: 'PROMPTS · GENERATOR',
    name: 'Prompter',
    desc:
      'How to write image and animation prompts for one generator. Pastes the active style lock, never its own look.',
  },
  {
    meta: 'NUMBERS · DELIVERY',
    name: 'Format',
    desc:
      'Aspect, resolution, fps, length, caption look, audio targets and the quality gate. Numbers only.',
  },
];

/* ---------- Studio packs ---------- */
export const PACKS_FEATURED = 6;

export const PACKS: Pack[] = [
  {
    name: 'RedPixel Story Shorts',
    slug: 'skills/redpixel-story-shorts',
    desc:
      'Topic rules, title format, script craft, self check and 4 example scripts.',
  },
  {
    name: 'True Story Action',
    slug: 'skills/true-story-action',
    desc:
      'Documented real events with visible action, tight pacing and verified facts.',
  },
  {
    name: 'Deadpan Story Tone',
    slug: 'skills/deadpan-story-tone',
    desc:
      'Add-on tone rules for deadpan delivery, combinable with any main story skill.',
  },
  {
    name: 'RedPixel Creative Style',
    slug: 'styles/redpixel-creative-style',
    desc:
      'Hand-drawn 2D: thick wobbly ink, gouache grain, pink/salmon skin, one palette per scene.',
  },
  {
    name: 'Grain Pop',
    slug: 'styles/grain-pop',
    desc:
      'Grain-pop look in two variants: blue puffer / orange and clean pencil sketchbook.',
  },
  {
    name: 'Image Then Animate',
    slug: 'prompters/image-then-animate',
    desc:
      'Three-stage image workflow — character refs, backgrounds, start frames — then 8 s animation prompts.',
  },
  {
    name: 'Multishot 8s',
    slug: 'prompters/multishot-8s',
    desc:
      'Direct 8-second multi-shot text-to-video prompts for generators without image input.',
  },
  {
    name: 'Vertical Short 100s',
    slug: 'formats/vertical-short-100s',
    desc:
      '9:16, 24 fps, 90–105 s, yellow 2–4 word captions, audio mix rules.',
  },
  {
    name: 'Vertical Short 60s',
    slug: 'formats/vertical-short-60s',
    desc:
      '9:16, 30 fps, 56–64 s, 3-word yellow captions at 62% height, 2.6 words/s pace.',
  },
  {
    name: 'Grain Pop 60s',
    slug: 'formats/grain-pop-60s',
    desc:
      '60-second grain-pop short: 7–8 scenes, hard cuts, 135–190 words at 2.8 words/s.',
  },
];

/* ---------- FAQ ---------- */
export const FAQS: FAQ[] = [
  {
    q: 'What do I need to run OSSIVARA?',
    a:
      'Python 3.9+, FFmpeg and FFprobe with libass, and an AI agent that can read files. Optional faster-whisper gives exact word timing.',
  },
  {
    q: 'Which AI models and video tools work?',
    a:
      'Any tools you already use for voiceover, images and video — for example ElevenLabs for voice and Flow/Veo for the image-then-animate workflow. The studio writes prompts and assembles with FFmpeg.',
  },
  {
    q: 'Is it free and open source?',
    a:
      'Yes. The studio, packs and tools are open source under the MIT license; you only pay for whichever generators and API providers you choose.',
  },
  {
    q: 'Can I add my own packs and use the output commercially?',
    a:
      'Yes. Create packs with studio.py newpack, keep the rules in markdown and pack.json, and use your scripts and renders however you like — with licensed music.',
  },
];

/* ---------- Changelog ---------- */
export const CHANGELOG_FILTERS: ChangelogFilter[] = [
  { key: 'all', label: 'All' },
  { key: 'studio', label: 'Studio' },
  { key: 'packs', label: 'Packs' },
  { key: 'tools', label: 'Tooling' },
];

export const CHANGELOG_FEATURED = 2;

export const CHANGELOG: ChangelogEntry[] = [
  {
    id: 'v010-launch',
    category: 'studio',
    badge: 'PATCH NOTES',
    meta: 'DEC 17, 2026 · v0.1.0',
    title: 'OSSIVARA Studio V2 Launches',
    desc:
      'The first published snapshot: a universal pipeline, four swappable pack types, a Python CLI, FFmpeg assembly and a quality gate — all under MIT.',
    summary:
      'OSSIVARA Studio V2 is published. The studio is a universal pipeline for AI-made short videos: choose a story skill, a visual style, a prompt writer and a delivery format, and an AI agent runs the job from topic to final render. This first snapshot includes the pipeline, the CLI, every pack, the tools and the docs under the MIT license.',
    sections: [
      {
        heading: 'STUDIO CORE',
        items: [
          'README.md covers the studio, requirements, the 8-step workflow and the command reference',
          'STUDIO.md defines the universal pipeline every agent follows, with stop-and-wait gates and no-invented-facts rules',
          'studio.py CLI: list, new, context, check, assemble and newpack commands',
        ],
      },
      {
        heading: 'PIPELINE',
        items: [
          'Eight steps: setup, topic, script, voiceover, image prompts, animation prompts, assemble and publish',
          'studio.py context builds films/<film>/CONTEXT.md from STUDIO.md plus the chosen packs, credits and notes',
          'studio.py assemble joins clips, burns captions and credits, mixes audio, and writes renders/final.mp4 and caption.srt',
        ],
      },
      {
        heading: 'RELEASE',
        items: [
          'MIT license added to the project',
          'CHANGELOG.md created 2026-12-17, dated with the first release v0.1.0',
          '.gitignore excludes generated film media (audio, images, clips, renders) so clones stay small',
        ],
      },
    ],
  },
  {
    id: 'v010-packs',
    category: 'packs',
    badge: 'PACK RELEASE',
    meta: 'DEC 17, 2026 · v0.1.0',
    title: '10 Packs & the First Film',
    desc:
      'Three story skills, two visual styles, two prompters and three delivery formats ship with films/my-film, the first 13-clip vertical Short.',
    summary:
      'Ten mix-and-match packs ship in four folders, plus the first complete film built from them. Skills decide the story, styles decide the look, prompters write the generator prompts and formats set the numbers. films/my-film combines redpixel-story-shorts, redpixel-creative-style, image-then-animate and vertical-short-100s.',
    media: [
      {
        id: 'v010-first-film',
        title: 'He Saved 669 Children And Kept It Secret',
        src: '/films/He Saved 669 Children And Kept It Secret/He Saved 669 Children And Kept It Secret.mp4',
        type: 'video',
        poster: '/images/film-my-film.jpg',
        srtSrc: '/films/He Saved 669 Children And Kept It Secret/caption.srt',
        meta: '9:16 · 01:43 · MP4',
      },
    ],
    sections: [
      {
        heading: 'STORY SKILLS',
        items: [
          'redpixel-story-shorts — topic rules, title format, script craft, self check and 4 example scripts',
          'true-story-action — documented real events with visible action and tight pacing',
          'deadpan-story-tone — add-on tone rules for deadpan delivery, combinable with any story skill',
        ],
      },
      {
        heading: 'STYLES, PROMPTERS & FORMATS',
        items: [
          'redpixel-creative-style — hand-drawn 2D, wobbly ink, gouache grain, pink/salmon skin, one palette per scene',
          'grain-pop — two reference variants (blue puffer / orange and pencil sketchbook)',
          'image-then-animate and multishot-8s prompters',
          'vertical-short-100s, vertical-short-60s and grain-pop-60s formats',
        ],
      },
      {
        heading: 'FIRST FILM',
        items: [
          'films/my-film — 13 eight-second clips assembled at 720×1280, 24 fps, 103 s with burned yellow captions and an auto ambient bed',
          'Tracked text artifacts: film.json, script.txt, sources.md, clip_plan.md, flow_prompts.md, flow_animation.md, caption.srt',
          'pack.json in every pack records name, type, entry, include list, required_credit and assemble settings',
        ],
      },
    ],
  },
  {
    id: 'v010-tools',
    category: 'tools',
    badge: 'DEV UPDATE',
    meta: 'DEC 17, 2026 · v0.1.0',
    title: 'CLI, FFmpeg Assembler & Quality Gate',
    desc:
      'studio.py scaffolds a film and builds agent context; assemble.py joins clips, burns captions and mixes audio; check_video.py gates the cut.',
    summary:
      'The tooling layer runs the studio from the command line. studio.py creates film folders, composes CONTEXT.md from the universal pipeline and selected packs, validates packs and required credits, and launches assembly. tools/assemble.py handles the FFmpeg pipeline and tools/check_video.py checks the finished vertical Short.',
    sections: [
      {
        heading: 'STUDIO CLI',
        items: [
          'python3 studio.py new FILM --skill --style --prompter --format scaffolds films/FILM',
          'list, context, check and assemble cover the whole pack workflow',
          'newpack copies a blank skill, style, prompter or format template pack',
        ],
      },
      {
        heading: 'ASSEMBLY & QA',
        items: [
          'tools/assemble.py normalises clips to the same size, fps and stereo audio, then joins them in order',
          'Builds 2–4 word yellow caption chunks from audio/words.json or script.txt and writes sidecar caption.srt',
          'Music defaults to none; --music auto adds an ambient bed, or pass a licensed file',
          'tools/check_video.py reports resolution, fps, duration, audio, shot count, shot lengths and low-motion shots; --strips writes a filmstrip per shot',
        ],
      },
    ],
  },
  {
    id: 'v010-docs',
    category: 'tools',
    badge: 'DOCS UPDATE',
    meta: 'DEC 17, 2026 · v0.1.0',
    title: 'Docs, Changelog & Repository Hygiene',
    desc:
      'STUDIO.md, the pack format reference, prompt review and assembly notes — plus CHANGELOG.md and .gitignore for generated media.',
    summary:
      'The documentation explains how packs are structured, why the studio rewrites weak spots from the original prompt pack, and how assembly works in detail. The repository keeps generated media out of git and documents every release in CHANGELOG.md.',
    sections: [
      {
        heading: 'DOCUMENTATION',
        items: [
          'docs/PACK-FORMAT.md — pack.json schema and what each pack type holds and never holds',
          'docs/PROMPT-REVIEW.md — ten weak spots in the original prompt pack and how the studio fixes each',
          'docs/assembly-notes.md — clip inspection, word timing, join, captions, audio mix and quality gate',
        ],
      },
      {
        heading: 'REPOSITORY',
        items: [
          'CHANGELOG.md documents the v0.1.0 snapshot dated 2026-12-17',
          'prompts/00 to 10 give one copy-paste step per file, with stop points',
          '.gitignore excludes generated film media (audio, images, clips, renders) so clones stay small',
        ],
      },
    ],
  },
];

export const CHANGELOG_ORDER = CHANGELOG.map((entry) => entry.id);

export const STUDIO_TREE = `OSSIVARA-V2/
├─ studio.py            CLI (list, new, context, check, assemble, newpack)
├─ STUDIO.md            universal pipeline every agent follows
├─ prompts/             01_setup.md ... 10_new_style_from_images.md
├─ skills/              story + script rules (no visuals)
├─ styles/              visual look + reference frames (no story)
├─ prompters/           image-then-animate, multishot-8s
├─ formats/             aspect, fps, duration, captions, audio targets
├─ tools/               assemble.py (FFmpeg) & check_video.py (QA)
└─ films/my-film/       film.json, CONTEXT.md, script.txt, clips/, renders/`;
