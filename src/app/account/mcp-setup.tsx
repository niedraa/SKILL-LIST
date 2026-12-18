import { CopyButton } from "@/components/ui/copy-button";

/** Copy-paste MCP setup for the most common clients. The user pastes their own API token. */
export function McpSetup({ origin, entitled }: { origin: string; entitled: boolean }) {
  const url = `${origin}/api/mcp`;
  const snippets: [string, string][] = [
    ["Claude Code", `claude mcp add --transport http skilllist ${url} --header "Authorization: Bearer YOUR_TOKEN"`],
    [
      "Claude Desktop / Cursor / Windsurf (mcp.json)",
      JSON.stringify({ mcpServers: { skilllist: { url, headers: { Authorization: "Bearer YOUR_TOKEN" } } } }, null, 2),
    ],
    ["VS Code (.vscode/mcp.json)", JSON.stringify({ servers: { skilllist: { type: "http", url, headers: { Authorization: "Bearer YOUR_TOKEN" } } } }, null, 2)],
  ];
  return (
    <div className="space-y-4" data-testid="mcp-setup">
      <div className={`rounded-xl px-4 py-3 text-[13.5px] ${entitled ? "bg-emerald-50 text-emerald-800" : "bg-amber-50 text-amber-800"}`}>
        {entitled
          ? "MCP is active on this account: your AI can search SkillList and load the skills you have access to."
          : "Searching the catalogue over MCP is free. Loading skills over MCP needs All-access or at least one purchased skill."}
      </div>
      <div className="flex items-center justify-between gap-3 rounded-xl border border-border bg-bg px-3 py-2">
        <code className="truncate font-mono text-[12.5px]">{url}</code>
        <CopyButton value={url} />
      </div>
      {snippets.map(([label, code]) => (
        <div key={label}>
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-[13px] font-medium">{label}</span>
            <CopyButton value={code} />
          </div>
          <pre className="overflow-x-auto rounded-xl bg-[#0e0e10] p-3 font-mono text-[12px] leading-relaxed text-white/90">{code}</pre>
        </div>
      ))}
      <p className="text-[12.5px] text-muted">Replace YOUR_TOKEN with an API token from the section above. Tools: search_skills, list_my_skills, get_skill, get_skill_file.</p>
    </div>
  );
}
