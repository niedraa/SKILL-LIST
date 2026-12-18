import { PRICE_LABEL } from "@/lib/config";

export const faqItems = [
  {
    q: "What exactly is a Claude Skill?",
    a: "A Skill is a folder with a SKILL.md file (instructions + metadata) and optional scripts, templates and references. Claude reads the short description, and when your request matches, it loads the full instructions and follows them — like handing a senior specialist their playbook.",
  },
  {
    q: "Why does every skill cost the same?",
    a: `One flat price keeps things simple: ${PRICE_LABEL} in the euro area, local prices elsewhere. Buy only the skills you need and keep them forever, including future updates — or get every skill with All-access.`,
  },
  {
    q: "Where do skills work?",
    a: "In Claude Code (drop the folder in ~/.claude/skills), Claude.ai and Claude Desktop (upload the .zip in Settings → Capabilities), and the Claude API / Agent SDK. Each skill page lists its compatibility.",
  },
  {
    q: "Can I sell my own skills?",
    a: "Yes. Open the Workshop, write or import a SKILL.md, add scripts and templates, and run the built-in linter. Once approved by our review team your skill is listed and you earn 70% of each sale.",
  },
  {
    q: "What if a skill doesn’t work for me?",
    a: "If a skill doesn’t work as described, tell us within 14 days with your order ID and we refund you in full. Every official skill page shows a verified run on sample input before you buy.",
  },
  {
    q: "Is Yoda Skills affiliated with Anthropic?",
    a: "No. Yoda Skills is an independent marketplace built on the open Agent Skills format. Claude is a trademark of Anthropic, PBC.",
  },
  {
    q: "Can I automate downloads?",
    a: "Yes. Create an API token in Account → API and fetch any skill you own with a single curl command — perfect for dotfiles, CI and team setups.",
  },
];
