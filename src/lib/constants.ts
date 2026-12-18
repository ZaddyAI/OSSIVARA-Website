/* Central editable data for the OSSIVARA website.
 * Edit titles, copy, links, pack lists and changelog entries here.
 */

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

export interface RuleDoc {
  file: string;
  desc: string;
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

/* ---------- Version ---------- */
export const STUDIO_VERSION = 'v0.3.0';

/* ---------- Navigation ---------- */
export const SECTIONS: Section[] = [
  { id: 'demos', label: 'Demos' },
  { id: 'how-it-works', label: 'How It Works' },
  { id: 'parts', label: 'Parts & Packs' },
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
  { n: '01', name: 'Setup', desc: 'Create the film folder and link four packs plus an optional director.' },
  { n: '02', name: 'Topic', desc: 'Pick a topic that passes the skill’s rules.' },
  { n: '03', name: 'Script', desc: 'Write, self-check and save script.txt.' },
  {
    n: '04',
    name: 'Voiceover',
    desc: 'Record or cast one ElevenLabs voice per speaker, capture word timestamps, then approve the optional Director’s Pass shotlist.',
  },
  {
    n: '05',
    name: 'Image prompts',
    desc: 'Character refs, then backgrounds, then start frames — copied from the shotlist in Director mode.',
  },
  { n: '06', name: 'Animation prompts', desc: 'One animation prompt per 8 s clip, following the shotlist when a director is loaded.' },
  { n: '07', name: 'Assemble', desc: 'Join clips, burn captions and mix audio.' },
  { n: '08', name: 'Publish', desc: 'Title, description and tags, ready to upload.' },
];

export const CAPABILITIES: Capability[] = [
  {
    icon: 'radar',
    title: 'Runtime Pack Loading',
    desc:
      'Skills, styles, directors, prompters and formats are folders with pack.json — studio.py discovers them at runtime.',
  },
  {
    icon: 'power',
    title: 'Bring Your Own Tools',
    desc:
      'Any voiceover, image or video generator works — ElevenLabs MCP multi-voice casts, Flow/Veo, Kling or your own stack.',
  },
  {
    icon: 'verified_user',
    title: 'Agent-Ready Context',
    desc:
      'studio.py context builds one CONTEXT.md from STUDIO.md, rules/, the chosen packs, shotlist, credits and notes.',
  },
  {
    icon: 'fact_check',
    title: 'Rules & Quality Gate',
    desc:
      'rules/ settles pack conflicts and studio.py check enforces timing, camera, audio and voice rules; assemble.py joins clips, burns captions and mixes audio; check_video.py checks the final cut.',
  },
];

export const RULES: RuleDoc[] = [
  { file: 'rules/README.md', desc: 'Index of the one authority above every pack.' },
  { file: 'rules/00_precedence.md', desc: 'Who owns what, who wins and how conflicts are resolved.' },
  { file: 'rules/01_timing.md', desc: 'Film vs clip clock, 8.0 s clips, shot lengths, pace and endings.' },
  { file: 'rules/02_audio_and_voices.md', desc: 'Voiceover, multi-voice ElevenLabs casts, generator sound and music.' },
  { file: 'rules/03_visuals.md', desc: 'Locks, green screen, no text in pictures, caption zone and hero design.' },
  { file: 'rules/04_camera.md', desc: 'Director vs prompter camera authority, one move per shot and cuts.' },
  { file: 'rules/05_safe_wording.md', desc: 'Filter-safe wording for violence, children and real people.' },
  { file: 'rules/06_files_and_gates.md', desc: 'File names, phase order, approval gates and versions.' },
  { file: 'rules/rules.json', desc: 'Machine-readable constants enforced by studio.py check.' },
];

/* ---------- Swappable parts (+ optional director) ---------- */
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
      'Style Lock paragraph, palette, character look, lighting, camera limits and camera language. Never decides story or timing.',
  },
  {
    meta: 'PROMPTS · GENERATOR',
    name: 'Prompter',
    desc:
      'How to write image and animation prompts for one generator. Pastes the active style lock, has a Director mode and never invents its own look.',
  },
  {
    meta: 'NUMBERS · DELIVERY',
    name: 'Format',
    desc:
      'Aspect, resolution, fps, length, shot limits, caption look, audio targets and the quality gate. Numbers only.',
  },
  {
    meta: 'CAMERA · OPTIONAL',
    name: 'Director',
    desc:
      'Camera, shot coverage, editing rhythm and sound cues. Writes shotlist.md; prompters copy its Shot Cards in Director mode. Never decides story, look or numbers.',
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
    name: 'Cinematic Director',
    slug: 'directors/cinematic-director',
    desc:
      'Optional fifth pack: camera, shot grammar, editing rhythm and GEN/EDIT sound cues. Writes a locked shotlist.md of Shot Cards.',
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
      'Any tools you already use for voiceover, images and video — for example ElevenLabs MCP for multi-voice casts and Flow/Veo for the image-then-animate workflow. The studio writes prompts and assembles with FFmpeg.',
  },
  {
    q: 'What does the optional director pack do?',
    a:
      'After voiceover analysis it runs the Director’s Pass: a Constraint Sheet from the format numbers, style camera limits and prompter shot count, then a locked shotlist.md of Shot Cards. Prompters copy those Shot Cards in Director mode, and studio.py check verifies shotlist timing and prompt sync.',
  },
  {
    q: 'How are multiple speakers voiced?',
    a:
      'Use the ElevenLabs MCP workflow: studio.py cast writes voices.json so you choose one unique voice per speaker, the script is split into voice_script.json with one take per speaker run, and studio.py voice stitches the takes into audio/voice.mp3 and tags audio/words.json with each speaker.',
  },
  {
    q: 'Is it free and open source?',
    a:
      'Yes. The studio, packs and tools are open source under the MIT license; you only pay for whichever generators and API providers you choose.',
  },
  {
    q: 'Can I add my own packs and use the output commercially?',
    a:
      'Yes. Create packs with studio.py newpack — skill, style, director, prompter or format — keep the rules in markdown and pack.json, and use your scripts and renders however you like — with licensed music.',
  },
];

/* ---------- Changelog ---------- */
export const CHANGELOG_FILTERS: ChangelogFilter[] = [
  { key: 'all', label: 'All' },
  { key: 'studio', label: 'Studio' },
  { key: 'packs', label: 'Packs' },
  { key: 'tools', label: 'Tooling' },
];

export const CHANGELOG_FEATURED = 4;

export const CHANGELOG: ChangelogEntry[] = [
  {
    id: 'v030-rules',
    category: 'studio',
    badge: 'RULES UPDATE',
    meta: 'DEC 18, 2026 · v0.3.0',
    title: 'Smarter Rules & Automatic Quality Checks',
    desc:
      'A built-in rulebook now keeps every pack working together, and the studio checks timing, camera, audio and voices before you assemble.',
    summary:
      'Version 0.3.0 introduces a central rulebook that settles any conflict between packs. If your format calls for short shots while your style prefers a slow camera, the rules decide which wins so you always get a consistent result. The studio also checks your production against these rules automatically before assembly.',
    sections: [
      {
        heading: 'WHAT CHANGED',
        items: [
          'One rulebook decides how packs work together, instead of leaving conflicts to guesswork',
          'Clear ownership: story comes from the skill, look from the style, camera from the director, timing from the format, and prompt structure from the prompter',
          'When two rules disagree, the stricter limit wins and the decision is recorded in your project notes',
        ],
      },
      {
        heading: 'AUTOMATIC CHECKS',
        items: [
          'Every shot stays within the allowed length, and the film’s average shot length stays on target',
          'Camera moves match what the style allows — no forbidden moves or overly long static shots',
          'Clips are validated as 8.0-second segments with the correct number of shots and one camera move per shot',
          'Audio prompts never ask the video generator to add speech or music, and every speaker keeps a unique voice',
        ],
      },
      {
        heading: 'DOCUMENTATION',
        items: [
          'Studio guide, pack format docs and step-by-step prompts updated to match the new rules and voice workflow',
        ],
      },
    ],
  },
  {
    id: 'v030-voices',
    category: 'tools',
    badge: 'VOICE UPDATE',
    meta: 'DEC 18, 2026 · v0.3.0',
    title: 'ElevenLabs Multi-Voice Casting',
    desc:
      'Give every character their own voice with an ElevenLabs workflow that keeps speakers consistent from the first line to the last.',
    summary:
      'Films with dialogue can now use a full voice cast. Connect the ElevenLabs MCP, choose a distinct voice for each speaker, and the studio handles take management, loudness matching and word-level speaker labels automatically. Narrator-only films still use one smooth continuous take.',
    sections: [
      {
        heading: 'CHOOSE & LOCK A CAST',
        items: [
          'Every speaker — narrator and characters — gets their own unique voice, approved by you and locked for the whole film',
          'The script is split into one take per run of a speaker, so conversations flow naturally',
          'A step-by-step guide walks you through connecting the ElevenLabs MCP and generating every take',
        ],
      },
      {
        heading: 'STITCH & TIMING',
        items: [
          'Generated takes are joined into one voiceover with matched loudness and a short pause between speakers',
          'Every word is tagged with the speaker who said it, keeping captions and timing accurate',
          'The video generator never speaks or adds music — all dialogue lives only in the voiceover track',
        ],
      },
      {
        heading: 'CHECKS',
        items: [
          'The studio verifies that no two speakers share a voice and that the voice script matches the written script exactly',
        ],
      },
    ],
  },
  {
    id: 'v020-director',
    category: 'packs',
    badge: 'NEW FEATURE',
    meta: 'DEC 18, 2026 · v0.2.0',
    title: 'Cinematic Director Pack: Plan Every Shot',
    desc:
      'An optional fifth pack adds a Director’s Pass — plan shot sizes, camera moves, pacing and sound cues before generating a single image.',
    summary:
      'Version 0.2.0 adds an optional Director pack for filmmakers who want more control. After your voiceover is ready, the studio creates a shot-by-shot plan tailored to your style, format and pacing rules. Approve the plan once, and every image and animation prompt follows it — keeping your edits sharp and your visuals consistent.',
    sections: [
      {
        heading: 'DIRECTOR’S PASS',
        items: [
          'The director builds a shot plan from your format limits, style camera rules and prompter shot count',
          'Each shot includes timing, shot size, angle, one camera move, a visual prompt and sound cues',
          'You review and approve a compact shot table before any images are generated',
        ],
      },
      {
        heading: 'DIRECTOR MODE',
        items: [
          'Start frames are generated from each clip’s first shot, and animation prompts follow the approved shot list exactly',
          'Camera moves, holds and cuts stay within your format and style limits',
          'Sound cues are separated into generator sound effects and edit notes for music and mixing',
          'Clip boundaries are marked as continuous (next clip starts from the last frame) or fresh (new start frame)',
        ],
      },
    ],
  },
  {
    id: 'v020-studio',
    category: 'studio',
    badge: 'STUDIO UPDATE',
    meta: 'DEC 18, 2026 · v0.2.0',
    title: 'Director-Aware Studio & Smoother Workflow',
    desc:
      'The studio CLI, project context and quality checks now understand directors — plus a cleaner default for image-then-animate shot counts.',
    summary:
      'The whole studio is now in sync with the optional Director pack. Create projects with a director in one command, browse directors alongside other packs, and get automatic validation that your shot list, prompts and clip timings all agree.',
    sections: [
      {
        heading: 'WORKFLOW',
        items: [
          'Add a director when creating a film, or start a new director pack from a blank template',
          'The project context shared with your AI agent now includes the approved shot list automatically',
          'Quality checks verify that the director’s shot list has continuous timing and matches the generated animation prompts',
        ],
      },
      {
        heading: 'IMPROVEMENTS & FIXES',
        items: [
          'Image-then-animate now recommends 4–5 shots per 8-second clip for clearer, more coherent scenes',
          'Windows users are no longer affected by a file-encoding issue that could drop the first clip or shot',
          'Studio guide, pack format docs and step-by-step prompts updated to cover Director mode',
        ],
      },
    ],
  },
  {
    id: 'v010-launch',
    category: 'studio',
    badge: 'PATCH NOTES',
    meta: 'DEC 17, 2026 · v0.1.0',
    title: 'OSSIVARA Studio V2 Launches',
    desc:
      'The first public release: a universal pipeline for AI-made short videos, with swappable packs, a Python CLI, FFmpeg assembly and quality checks — all open source under MIT.',
    summary:
      'OSSIVARA Studio V2 is here. Pick a story skill, visual style, prompt writer and delivery format, then let an AI agent take your film from topic to final render. The first release includes the complete 8-step pipeline, command-line studio, built-in packs, assembly tools and documentation — all under the MIT license.',
    sections: [
      {
        heading: 'STUDIO CORE',
        items: [
          'A universal 8-step pipeline guides your AI agent from topic and script to prompts, assembly and publishing',
          'Clear approval gates stop and wait for your input at every important step',
          'Built-in discipline keeps facts accurate and prevents invented details',
        ],
      },
      {
        heading: 'PIPELINE',
        items: [
          'Story skill picks the topic and writes the script, style defines the look, prompter writes generator prompts, and format sets timing and dimensions',
          'A single project context file gives your AI agent everything it needs to stay consistent',
          'One assembly command joins clips, burns captions, mixes audio and produces the final video',
        ],
      },
      {
        heading: 'RELEASE',
        items: [
          'Released under the MIT open-source license',
          'Generated media is kept out of version control so the repository stays lightweight and fast to clone',
        ],
      },
    ],
  },
  {
    id: 'v010-packs',
    category: 'packs',
    badge: 'PACK RELEASE',
    meta: 'DEC 17, 2026 · v0.1.0',
    title: '10 Built-In Packs & the First Demo Film',
    desc:
      'Three story skills, two visual styles, two prompters and three delivery formats — plus a complete 13-clip vertical Short to show them in action.',
    summary:
      'Ten mix-and-match packs ship with the studio across four categories. Story skills shape the narrative, styles define the look, prompters translate ideas into generator prompts, and formats set the numbers. The first demo film, “He Saved 669 Children And Kept It Secret,” shows the full pipeline end to end.',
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
          'RedPixel Story Shorts — topic rules, title format, script craft, self-check and four example scripts',
          'True Story Action — documented real events with visible action and tight pacing',
          'Deadpan Story Tone — an optional tone pack for deadpan delivery that pairs with any story skill',
        ],
      },
      {
        heading: 'STYLES, PROMPTERS & FORMATS',
        items: [
          'RedPixel Creative Style — hand-drawn 2D with wobbly ink, gouache grain and one palette per scene',
          'Grain Pop — two visual variants: blue puffer / orange and clean pencil sketchbook',
          'Image Then Animate and Multishot 8s prompters for image-to-video or text-to-video generators',
          'Vertical Short 100s, Vertical Short 60s and Grain Pop 60s delivery formats',
        ],
      },
      {
        heading: 'FIRST DEMO FILM',
        items: [
          '13 eight-second clips assembled at 720×1280, 24 fps, 103 seconds, with yellow captions and a subtle ambient sound bed',
          'Every step is documented in the project files — script, sources, clip plan, prompts and captions',
          'Each pack carries a small configuration file that records its name, type, files and assembly settings',
        ],
      },
    ],
  },
  {
    id: 'v010-tools',
    category: 'tools',
    badge: 'DEV UPDATE',
    meta: 'DEC 17, 2026 · v0.1.0',
    title: 'Command-Line Studio, FFmpeg Assembler & Quality Gate',
    desc:
      'A Python CLI scaffolds films and prepares agent context, while bundled tools handle FFmpeg assembly, captions and final video checks.',
    summary:
      'The studio runs from the command line. Create a project, build the AI agent’s context from the pipeline and chosen packs, validate packs and credits, and launch assembly. Behind the scenes, an FFmpeg assembler joins clips, burns captions and mixes audio, then a quality gate checks the finished vertical Short.',
    sections: [
      {
        heading: 'STUDIO CLI',
        items: [
          'Create a new film project with your chosen skill, style, prompter and format',
          'List, inspect and build context for projects, check packs and credits, and assemble the final video',
          'Start new custom packs from blank templates',
        ],
      },
      {
        heading: 'ASSEMBLY & QA',
        items: [
          'Clips are normalized to the same size, frame rate and stereo audio, then joined in order',
          'Captions are generated in short 2–4 word chunks with accurate timing and saved as a separate subtitle file',
          'Music is optional by default, with an auto ambient bed or your own licensed track available',
          'The quality gate reports resolution, frame rate, duration, audio, shot count, shot lengths and low-motion shots, and can export a filmstrip per shot',
        ],
      },
    ],
  },
  {
    id: 'v010-docs',
    category: 'tools',
    badge: 'DOCS UPDATE',
    meta: 'DEC 17, 2026 · v0.1.0',
    title: 'Documentation, Changelog & Repository Hygiene',
    desc:
      'Clear guides for the pipeline, pack format, prompt design and assembly — plus a public changelog and clean repository settings.',
    summary:
      'Documentation explains how packs are structured, why the studio redesigns weak spots from the original prompt pack, and how assembly works in detail. The repository keeps generated media out of version control and records every release in a public changelog.',
    sections: [
      {
        heading: 'DOCUMENTATION',
        items: [
          'Pack format guide — how packs are structured and what each pack type can and cannot control',
          'Prompt review — ten weak spots in the original prompt pack and how the studio fixes each one',
          'Assembly notes — clip inspection, word timing, joining, captions, audio mixing and quality checks',
        ],
      },
      {
        heading: 'PROJECT',
        items: [
          'A public changelog tracks every release with dates and clear notes',
          'Step-by-step prompts cover the entire workflow, from setup to publishing and fixes',
          'Generated media stays out of version control so the repository remains easy to clone',
        ],
      },
    ],
  },
];

export const CHANGELOG_ORDER = CHANGELOG.map((entry) => entry.id);

export const STUDIO_TREE = `OSSIVARA-V2/
├─ studio.py            CLI (list, new, context, check, cast, voice, assemble, newpack)
├─ STUDIO.md            universal pipeline every agent follows
├─ rules/               authority above all packs (precedence, timing, audio, camera, gates)
├─ prompts/             01_setup.md ... 10_new_style_from_images.md (incl. 04a voices, 04b director)
├─ skills/              story + script rules (no visuals)
├─ styles/              visual look + camera limits + reference frames (no story)
├─ directors/           optional camera + shot coverage (shotlist.md, Shot Cards)
├─ prompters/           image-then-animate, multishot-8s (Director mode)
├─ formats/             aspect, fps, duration, captions, audio targets
├─ tools/               assemble.py, check_video.py, voice_build.py
└─ films/my-film/       film.json, CONTEXT.md, script.txt, shotlist.md, voices.json, clips/, renders/`;
