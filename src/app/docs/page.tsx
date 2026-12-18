import type { Metadata } from "next";
import Link from "next/link";
import { T } from "@/i18n/locale";
import { site } from "@/lib/config";

export const metadata: Metadata = {
  title: "Install guide — how to use Claude Skills",
  description: "Install Yoda Skills skills in Claude Code, Claude.ai, Claude Desktop and the Claude API in under a minute. Plus API tokens and automation.",
  alternates: { canonical: "/docs" },
};

export default function DocsPage() {
  return (
    <div className="container-page max-w-3xl pb-24">
      <header className="pb-10 pt-12 md:pt-16">
        <span className="eyebrow">
          <T k="docs.eyebrow" />
        </span>
        <h1 className="mt-3 text-[clamp(2rem,4.4vw,3rem)] font-semibold leading-[1.04] tracking-[-0.04em]">
          <T k="docs.title" />
        </h1>
        <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-muted">
          <T k="docs.lead" />
        </p>
      </header>
      <article className="prose prose-skill prose-numbered max-w-none prose-headings:tracking-tight prose-h2:mt-12">
      <h2 id="any-ai">
        <T k="docs.anyAi" />
      </h2>
      <p>Every skill is a native Agent Skill for Claude, and you can download it from your library (<em>Use in other AIs</em>) in these formats:</p>
      <ul>
        <li><strong>ChatGPT</strong>: instructions and knowledge files for a Custom GPT or a Project. Turn on Code Interpreter for skills with scripts.</li>
        <li><strong>Gemini</strong>: a Gem (instructions plus up to 10 knowledge files).</li>
        <li><strong>Cursor</strong>: <code>.cursor/rules/&lt;skill&gt;.mdc</code>, an agent-requested rule, plus the bundled files.</li>
        <li><strong>GitHub Copilot</strong>: <code>.github/prompts/&lt;skill&gt;.prompt.md</code>. Run it with <code>/&lt;skill&gt;</code> in Copilot Chat.</li>
        <li><strong>Codex, Gemini CLI, Windsurf, Aider…</strong>: the skill folder plus an <code>AGENTS.md</code> entry.</li>
        <li><strong>Any assistant</strong>: one universal Markdown prompt to paste into Mistral, Perplexity, DeepSeek, Meta AI and others.</li>
      </ul>
      <p>Scripts bundled with a skill need an environment that can run code. Without one, the skill&rsquo;s manual steps still apply.</p>

      <h2 id="mcp">
        <T k="docs.mcp" />
      </h2>
      <p>
        Connect Yoda Skills to Claude Desktop, Claude Code, Cursor, Windsurf or VS Code over MCP (Streamable HTTP) at <code>{site.url}/api/mcp</code>, using an API token from your account. Copy-paste configurations are in{" "}
        <Link href="/account">Account → MCP server</Link>.
      </p>
      <ul>
        <li><code>search_skills</code>: search the catalogue. Free with any account.</li>
        <li><code>list_my_skills</code>, <code>get_skill</code>, <code>get_skill_file</code>: load the skills you have access to. Requires <Link href="/pricing">All-access</Link> or a purchased skill.</li>
      </ul>

      <h2 id="verification">
        <T k="docs.verification" />
      </h2>
      <p>
        Each official skill page has a <strong>Proof</strong> section: a real run of the skill on sample input, recorded as numbered exhibits — the input we gave it,
        the exact command, the terminal output, and the files, renders or screenshots it produced.
      </p>
      <ul>
        <li>
          <strong>Skills with bundled scripts</strong> are run headless exactly as their SKILL.md documents (Python, Node, Blender via <code>bpy</code>, ffmpeg…). Output is
          pasted verbatim; long logs are trimmed with an explicit “lines omitted” marker.
        </li>
        <li>
          <strong>Instruction-only skills</strong> are run by Claude following the SKILL.md on one of the skill’s example prompts; the deliverable it produced is shown.
        </li>
        <li>Sample inputs are synthetic or demo data, and say so. We never show real client data or claim real-world rankings or revenue.</li>
        <li>Anything we could not run (a paid API, a GPU) is stated under “Limits” on the proof.</li>
      </ul>

      <h2>
        <T k="docs.inside" />
      </h2>
      <pre>{`my-skill/
├── SKILL.md        # frontmatter (name, description) + instructions
├── README.md       # install notes & example prompts
├── scripts/        # optional executable helpers
└── templates/      # optional templates & references`}</pre>
      <p>
        Claude only reads the short <code>description</code> until your request matches it — then it loads the full instructions and any files it needs. You can install dozens of skills without bloating your context.
      </p>

      <h2>Claude Code</h2>
      <ol>
        <li>Download the <code>.zip</code> from your <Link href="/library">library</Link>.</li>
        <li>
          Unzip into your personal skills folder: <code>unzip my-skill.zip -d ~/.claude/skills/</code> — or into <code>.claude/skills/</code> inside a project to share it with your team via git.
        </li>
        <li>Start Claude Code. Ask naturally — the skill triggers when relevant.</li>
      </ol>

      <h2>Claude.ai & Claude Desktop</h2>
      <ol>
        <li>Open Settings → Capabilities and make sure Skills (and code execution) are enabled.</li>
        <li>Click <strong>Upload skill</strong> and choose the <code>.zip</code>.</li>
        <li>Toggle it on, then chat as usual.</li>
      </ol>

      <h2>Claude API & Agent SDK</h2>
      <p>
        Upload the skill folder with the Skills API and reference it in the container configuration of your Messages request (code execution tool required), or place the folder in <code>.claude/skills/</code> of an Agent SDK project. See Anthropic’s documentation for the current API shape.
      </p>

      <h2>
        <T k="docs.automate" />
      </h2>
      <p>
        Create a token in <Link href="/account">Account → API tokens</Link>, then download any skill you own:
      </p>
      <pre>{`export SKILLLIST_TOKEN=skl_…
curl -fsSL -H "Authorization: Bearer $SKILLLIST_TOKEN" \\
  ${site.url}/api/v1/skills/<slug>/download -o skill.zip
unzip -o skill.zip -d ~/.claude/skills/

# raw SKILL.md only
curl -H "Authorization: Bearer $SKILLLIST_TOKEN" "${site.url}/api/v1/skills/<slug>/download?format=md"`}</pre>
      <p>
        Responses: <code>401</code> invalid token, <code>402</code> skill not owned, <code>404</code> unknown slug, <code>429</code> rate limited (60/min). The public catalog is available at <code>/api/skills</code>.
      </p>

      <h2>
        <T k="docs.tips" />
      </h2>
      <ul>
        <li>Phrase requests the way the skill’s example prompts do — they match its description.</li>
        <li>Skills with scripts need an environment that can run code (Claude Code, or code execution enabled).</li>
        <li>Combine skills: a keyword clustering skill + a content brief skill + a schema skill make a full SEO pipeline.</li>
      </ul>
      </article>
    </div>
  );
}
