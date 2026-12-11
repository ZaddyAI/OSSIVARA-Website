import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import CodeBlock from "@/components/docs/CodeBlock";
import { SKILLS_PIPELINES_SECTION } from "@/lib/constants";
import Icon from "@/components/Icon";

export const metadata: Metadata = {
  title: "Docs",
  description:
    "OSSIVARA docs: requirements, API keys, quickstart, concepts, CLI reference and troubleshooting for producing AI Shorts, Dramas and experimental video.",
};

const SECTIONS = [
  { id: "requirements", label: "Requirements" },
  { id: "api-keys", label: "API keys & providers" },
  { id: "quickstart", label: "Quickstart" },
  { id: "concepts", label: "Concepts" },
  { id: "reference", label: "Reference" },
  { id: "troubleshooting", label: "Troubleshooting & FAQ" },
];

function H2({ id, children }: { id: string; children: string }) {
  return (
    <h2
      id={id}
      className="scroll-mt-24 font-display text-headline-lg text-dark-on-surface"
    >
      {children}
    </h2>
  );
}

function H3({ children }: { children: string }) {
  return (
    <h3 className="font-title text-title-lg text-dark-on-surface">{children}</h3>
  );
}

function P({ children }: { children: React.ReactNode }) {
  return (
    <p className="max-w-prose font-body text-body-lg leading-relaxed text-dark-on-surface-variant">
      {children}
    </p>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="flex list-disc flex-col gap-gutter-xs pl-gutter-lg font-body text-body-lg leading-relaxed text-dark-on-surface-variant">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

const ENV_EXAMPLE = `# .env — copy .env.example and fill in your keys (exact names are in .env.example)
OPENROUTER_API_KEY=
GEMINI_API_KEY=
ANTHROPIC_API_KEY=
OPENAI_API_KEY=`;

const QUICKSTART = `tools\\studio.cmd produce scripts\\TheLittleStar.md
tools\\studio.cmd status "The Little Star That Couldnt Shine"
tools\\studio.cmd preview "The Little Star That Couldnt Shine"
tools\\studio.cmd preview "The Little Star That Couldnt Shine" --approve
tools\\studio.cmd export "The Little Star That Couldnt Shine"`;

const CLI_REFERENCE = `studio doctor
studio list skills|pipelines|scripts|tools|templates|providers|executors|projects
studio context <script>
studio produce <script> [--interactive] [--fresh] [--only <stage>]
studio wizard
studio status <project>
studio preview <project> [--approve]
studio export <project>
studio regen <project> <shot_id> | --stage <id>
studio jobs <project> [--failed] [--retry]
studio manifest <project>
studio new "<Title>" <category>`;

export default function DocsPage() {
  return (
    <Nav>
      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
        <div className="mx-auto max-w-7xl px-gutter-md py-section sm:px-gutter-xl">
          <div className="flex flex-col gap-gutter-md">
            <span className="font-label text-label-md uppercase tracking-wider text-dark-primary">
              Docs
            </span>
            <h1 className="font-display text-display-lg text-dark-on-surface tracking-tight">
              Get started with OSSIVARA
            </h1>
            <p className="max-w-prose font-body text-body-lg leading-relaxed text-dark-on-surface-variant">
              Requirements, API keys, the five-command quickstart, core concepts
              and the CLI reference — everything you need to take a script to a
              finished film.
            </p>
          </div>

          {/* Mobile section chips */}
          <nav
            aria-label="On this page"
            className="mt-gutter-xl flex gap-gutter-xs overflow-x-auto pb-gutter-sm lg:hidden"
          >
            {SECTIONS.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="shrink-0 rounded-full border border-dark-outline-variant px-gutter-md py-2 font-label text-label-md text-dark-on-surface-variant transition-colors hover:border-dark-primary hover:text-dark-primary"
              >
                {section.label}
              </a>
            ))}
          </nav>

          <div className="mt-gutter-xl grid items-start gap-gutter-xl lg:grid-cols-[240px_minmax(0,1fr)] xl:grid-cols-[240px_minmax(0,1fr)_200px]">
            {/* Left sidebar */}
            <aside className="sticky top-24 hidden self-start lg:block">
              <nav aria-label="Docs sections" className="flex flex-col gap-gutter-xs">
                {SECTIONS.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="rounded-xs px-gutter-sm py-2 font-body text-body-md text-dark-on-surface-variant transition-colors hover:bg-dark-surface-container hover:text-dark-primary"
                  >
                    {section.label}
                  </a>
                ))}
              </nav>
            </aside>

            {/* Content */}
            <article className="flex min-w-0 flex-col gap-gutter-xl">
              <section className="flex flex-col gap-gutter-md">
                <H2 id="requirements">Requirements</H2>
                <P>
                  OSSIVARA runs as a local workspace with a headless CLI engine.
                  You bring the script and the API keys; the engine handles
                  discovery, stages, jobs and rendering.
                </P>
                <Bullets
                  items={[
                    "Windows recommended — the tools\\studio.cmd wrappers are batch files (the Python API also runs cross-platform).",
                    "Python 3 — run everything through tools\\studio.cmd or python -m studio.",
                    "FFmpeg and Git — checked automatically by studio doctor.",
                    "An API key for your chosen provider — or use free OpenRouter models, a local Ollama, or the offline mock.",
                  ]}
                />
                <CodeBlock title="powershell" code="tools\\studio.cmd doctor" />
                <P>
                  <code className="font-label text-label-md text-dark-primary">doctor</code>{" "}
                  verifies the workspace and reports which providers have keys
                  configured. Run{" "}
                  <code className="font-label text-label-md text-dark-primary">
                    tools\\studio.cmd list providers
                  </code>{" "}
                  to see what is available.
                </P>
              </section>

              <section className="flex flex-col gap-gutter-md">
                <H2 id="api-keys">API keys &amp; providers</H2>
                <P>
                  Keys live in your <code className="font-label text-label-md text-dark-primary">.env</code> file —
                  never hard-code them. Providers and models are configured in{" "}
                  <code className="font-label text-label-md text-dark-primary">studio.toml</code>.
                </P>
                <CodeBlock title=".env" code={ENV_EXAMPLE} />
                <Bullets
                  items={[
                    "openrouter — default. Free :free models, $0 per run.",
                    "gemini — Google Gemini via an OpenAI-compatible endpoint.",
                    "anthropic — Claude; needs account credit.",
                    "openai — needs credit; without it requests return 429.",
                    "ollama — local models on your machine, no key needed.",
                    "mock — offline provider for free smoke tests; no network, no cost.",
                  ]}
                />
              </section>

              <section className="flex flex-col gap-gutter-md">
                <H2 id="quickstart">Quickstart</H2>
                <P>
                  The standard flow is produce → status → preview → approve →
                  export. Export stays locked until a preview is approved, and
                  any regen or manual edit clears that approval.
                </P>
                <CodeBlock title="powershell — the five commands" code={QUICKSTART} />
                <P>
                  <code className="font-label text-label-md text-dark-primary">produce</code> runs
                  the pipeline stages for a script into a project folder.
                  Watch the rough cut with{" "}
                  <code className="font-label text-label-md text-dark-primary">preview</code>,
                  approve only what you actually saw, then{" "}
                  <code className="font-label text-label-md text-dark-primary">export</code>{" "}
                  renders clean and subtitled masters.
                </P>
              </section>

              <section className="flex flex-col gap-gutter-md">
                <H2 id="concepts">Concepts</H2>

                <H3>Pipelines</H3>
                <P>
                  A pipeline is a TOML definition of ordered stages (script →
                  characters → storyboard → audio → assembly). OSSIVARA ships
                  four: short, drama, video and zelva. Stage prompts live in{" "}
                  <code className="font-label text-label-md text-dark-primary">studio/prompts/</code>,
                  and a template next to a pipeline TOML overrides the shared
                  one.
                </P>

                <H3>Skills</H3>
                <P>
                  Skills are modular, trainable workflows discovered at runtime
                  from{" "}
                  <code className="font-label text-label-md text-dark-primary">.agents/skills/</code> —
                  nothing is hard-coded. A skill ships its own pipeline by
                  adding a{" "}
                  <code className="font-label text-label-md text-dark-primary">pipeline.toml</code>{" "}
                  next to its{" "}
                  <code className="font-label text-label-md text-dark-primary">SKILL.md</code>.
                  Drop in your own training notes and examples to steer output.
                </P>

                <H3>Preview gate</H3>
                <P>
                  Export refuses to run until a preview is approved with{" "}
                  <code className="font-label text-label-md text-dark-primary">
                    preview --approve
                  </code>
                  . What you approved is what ships.
                </P>

                <H3>Job ledger &amp; safe retries</H3>
                <P>
                  Every generation job is recorded with its prompt, references,
                  model, output, status and errors. A succeeded job is never
                  re-run, failed jobs retry safely on the same record, and
                  cancelled work never auto-runs. Inspect or retry with{" "}
                  <code className="font-label text-label-md text-dark-primary">
                    studio jobs &lt;project&gt; --failed --retry
                  </code>
                  .
                </P>

                <H3>Auto-resume</H3>
                <P>
                  Re-running{" "}
                  <code className="font-label text-label-md text-dark-primary">produce</code>{" "}
                  starts at the first missing, failed or stale stage instead
                  of redoing finished work. Records reset automatically when
                  the script or pipeline changes, or with{" "}
                  <code className="font-label text-label-md text-dark-primary">--fresh</code>.
                </P>

                <H3>production-config.json</H3>
                <P>
                  Each project&apos;s decisions — model, skills, tools, assets,
                  rules, stages and export sizes — live in one hand-editable{" "}
                  <code className="font-label text-label-md text-dark-primary">
                    production-config.json
                  </code>
                  . CLI flags override it.
                </P>
              </section>

              <section className="flex flex-col gap-gutter-md">
                <H2 id="reference">Reference</H2>

                <H3>Pipelines</H3>
                <div className="overflow-hidden rounded-md border border-dark-outline-variant">
                  {SKILLS_PIPELINES_SECTION.pipelines.map((pipeline) => (
                    <div
                      key={pipeline.id}
                      className="flex flex-col gap-gutter-xs border-b border-dark-outline-variant bg-dark-surface-container-low px-gutter-md py-gutter-sm last:border-b-0"
                    >
                      <span className="font-label text-label-md text-dark-primary">
                        {pipeline.title} · {pipeline.meta}
                      </span>
                      <p className="font-body text-body-md text-dark-on-surface-variant">
                        {pipeline.body}
                      </p>
                    </div>
                  ))}
                </div>

                <H3>Skills</H3>
                <div className="overflow-hidden rounded-md border border-dark-outline-variant">
                  {SKILLS_PIPELINES_SECTION.skills.map((skill) => (
                    <div
                      key={skill.id}
                      className="flex flex-col gap-0.5 border-b border-dark-outline-variant bg-dark-surface-container-low px-gutter-md py-gutter-sm last:border-b-0"
                    >
                      <span className="font-title text-title-md text-dark-on-surface">
                        {skill.title}{" "}
                        <span className="font-label text-label-sm text-dark-on-surface-variant">
                          {skill.name}
                        </span>
                      </span>
                      <p className="font-body text-body-md text-dark-on-surface-variant">
                        {skill.body}
                      </p>
                    </div>
                  ))}
                </div>

                <H3>CLI commands</H3>
                <CodeBlock title="powershell" code={CLI_REFERENCE} />
              </section>

              <section className="flex flex-col gap-gutter-md">
                <H2 id="troubleshooting">Troubleshooting &amp; FAQ</H2>

                <H3>Export refuses to run</H3>
                <P>
                  The preview must be approved first:{" "}
                  <code className="font-label text-label-md text-dark-primary">
                    studio preview &lt;project&gt; --approve
                  </code>
                  . Any regen or manual edit clears the approval — re-run
                  preview and approve again.
                </P>

                <H3>A job failed</H3>
                <P>
                  Run{" "}
                  <code className="font-label text-label-md text-dark-primary">
                    studio jobs &lt;project&gt; --failed
                  </code>{" "}
                  to inspect failures, then{" "}
                  <code className="font-label text-label-md text-dark-primary">--retry</code>{" "}
                  to retry them safely. Succeeded jobs are never re-run.
                </P>

                <H3>Produce redid finished stages</H3>
                <P>
                  Stage records reset automatically when the source script or
                  pipeline changes (or with{" "}
                  <code className="font-label text-label-md text-dark-primary">--fresh</code>),
                  so downstream stages re-run once after an upstream edit.
                </P>

                <H3>Provider returns 429 or has no credit</H3>
                <P>
                  Switch providers in{" "}
                  <code className="font-label text-label-md text-dark-primary">studio.toml</code>{" "}
                  — OpenRouter&apos;s free models or the offline{" "}
                  <code className="font-label text-label-md text-dark-primary">mock</code>{" "}
                  provider work with no credit. Check configured keys with{" "}
                  <code className="font-label text-label-md text-dark-primary">
                    studio list providers
                  </code>
                  .
                </P>

                <H3>Batch wrapper errors on Windows</H3>
                <P>
                  The .cmd wrappers must use CRLF line endings — cmd.exe
                  mangles LF-only batch files. Convert the line endings and
                  retry.
                </P>

                <H3>Do I need API keys to try it?</H3>
                <P>
                  No. Use{" "}
                  <code className="font-label text-label-md text-dark-primary">
                    --provider mock
                  </code>{" "}
                  for offline smoke tests, or a local Ollama setup. Real
                  generation needs a key for the provider you choose.
                </P>

                <H3>Can I use the output commercially?</H3>
                <P>
                  Your generated output is yours to use subject to the terms
                  of the provider and model you generated it with — check your
                  provider&apos;s commercial-use terms before publishing.
                </P>
              </section>

              {/* Prev / next */}
              <nav
                aria-label="Docs pagination"
                className="flex items-center justify-between gap-gutter-md border-t border-dark-outline-variant pt-gutter-lg"
              >
                <a
                  href="/"
                  className="inline-flex items-center gap-gutter-xs font-label text-label-md uppercase tracking-wider text-dark-on-surface-variant transition-colors hover:text-dark-primary"
                >
                  <Icon name="arrow_forward" className="rotate-180 text-[16px]" />
                  <span>Back to homepage</span>
                </a>
                <a
                  href="/#patch-notes"
                  className="inline-flex items-center gap-gutter-xs font-label text-label-md uppercase tracking-wider text-dark-on-surface-variant transition-colors hover:text-dark-primary"
                >
                  <span>Read the changelog</span>
                  <Icon name="arrow_forward" className="text-[16px]" />
                </a>
              </nav>
            </article>

            {/* Right rail — on this page */}
            <aside className="sticky top-24 hidden self-start xl:block">
              <span className="font-label text-label-md uppercase tracking-wider text-dark-on-surface-variant">
                On this page
              </span>
              <nav aria-label="On this page" className="mt-gutter-sm flex flex-col gap-gutter-xs">
                {SECTIONS.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="font-body text-body-md text-dark-on-surface-variant transition-colors hover:text-dark-primary"
                  >
                    {section.label}
                  </a>
                ))}
              </nav>
            </aside>
          </div>
        </div>
      </main>
      <Footer />
    </Nav>
  );
}
