export interface WorkshopTemplate {
  id: string;
  name: string;
  description: string;
  body: string;
  files?: { path: string; content: string }[];
}

export const workshopTemplates: WorkshopTemplate[] = [
  {
    id: "workflow",
    name: "Workflow playbook",
    description: "Step-by-step procedure with decision rules and an exact output format. Best for most skills.",
    body: `# {{title}}

One or two sentences on what this skill makes Claude great at.

## When to use
- The user asks to …
- The user shares … and wants …

## Inputs to gather
Ask for anything missing before starting:
1. Goal and audience
2. Constraints (length, tone, budget, deadline)
3. Existing material to build on

## Workflow
1. **Diagnose** — restate the goal in one line and list assumptions.
2. **Plan** — choose the approach using these rules:
   - If … then …
   - If … then …
3. **Produce** — follow the output format below exactly.
4. **Review** — run the quality checklist and fix every failed item before answering.

## Output format
\`\`\`
## Summary
…
## Deliverable
…
## Next steps
1. …
\`\`\`

## Quality checklist
- [ ] Every recommendation is specific and actionable
- [ ] Numbers, thresholds and examples are included where useful
- [ ] Output matches the format above

## Pitfalls to avoid
- Generic advice that could apply to anything
- Skipping the inputs step when key information is missing
`,
  },
  {
    id: "script",
    name: "Script-powered skill",
    description: "Bundles a Python script Claude runs to do real work on files (Claude Code / API with code execution).",
    body: `# {{title}}

Automates … by running a bundled script, then explaining the results.

## When to use
- The user wants to process … files
- The user asks to batch …

## Requirements
- Python 3.10+
- Run \`python scripts/run.py --help\` to see options.

## Workflow
1. Confirm the input path(s) and desired output location.
2. Run: \`python scripts/run.py --input <path> --output <dir>\`
3. Read the JSON summary the script prints and report:
   - what changed
   - anything skipped and why
4. Offer the next logical step.

## Output format
- A short summary table (file, status, notes)
- The output paths

## Pitfalls to avoid
- Never overwrite the user's originals — always write to a new folder.
`,
    files: [
      {
        path: "scripts/run.py",
        content: `#!/usr/bin/env python3
"""Example script bundled with a skill. Replace the body of process() with real work."""
import argparse
import json
import pathlib


def process(path: pathlib.Path, out: pathlib.Path) -> dict:
    out.mkdir(parents=True, exist_ok=True)
    target = out / path.name
    target.write_bytes(path.read_bytes())
    return {"file": str(path), "status": "copied", "output": str(target)}


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--input", required=True, help="File or folder to process")
    parser.add_argument("--output", required=True, help="Output folder")
    args = parser.parse_args()
    src = pathlib.Path(args.input)
    files = [p for p in src.rglob("*") if p.is_file()] if src.is_dir() else [src]
    results = [process(p, pathlib.Path(args.output)) for p in files]
    print(json.dumps({"processed": len(results), "results": results}, indent=2))


if __name__ == "__main__":
    main()
`,
      },
    ],
  },
  {
    id: "reviewer",
    name: "Reviewer & auditor",
    description: "Scores existing work against a rubric and returns prioritized fixes.",
    body: `# {{title}}

Audits … against a proven rubric and returns a prioritized fix list.

## When to use
- The user asks to review, audit, critique or score …

## Rubric
| Criterion | Weight | What good looks like |
|---|---|---|
| Clarity | 30% | … |
| Correctness | 40% | … |
| Polish | 30% | … |

## Workflow
1. Read the full input before judging.
2. Score each criterion 1–5 with one line of evidence.
3. List issues as **Critical / Important / Nice-to-have**.
4. For each Critical issue, write the exact fix (rewrite, code or step).

## Output format
\`\`\`
Score: X/100
| Criterion | Score | Evidence |
Critical fixes:
1. …
\`\`\`

## Pitfalls to avoid
- Vague feedback without a concrete fix
- Praising before the user asked for it
`,
  },
  { id: "blank", name: "Blank", description: "Start from an empty SKILL.md.", body: "# {{title}}\n\n" },
];
