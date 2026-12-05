# Skills

| Name                  | Source                                                                          | When to use it                                                                                          |
| --------------------- | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| `frontend-design`     | [vercel-labs/agent-eval](https://github.com/vercel-labs/agent-eval)             | Building or restyling any UI: pages, sections, components — for distinctive, non-generic visual design. |
| `tailwind-v4`         | [mastra-ai/mastra](https://github.com/mastra-ai/mastra)                         | Writing or reviewing Tailwind CSS v4 utility classes and `@theme` config — v4-specific best practices.  |
| `tailwind-4-docs`     | [lombiq/tailwind-agent-skills](https://github.com/lombiq/tailwind-agent-skills) | Looking up exact Tailwind v4 API/behavior details beyond general best practice.                         |
| `conventional-commit` | [github/awesome-copilot](https://github.com/github/awesome-copilot)             | Writing every git commit message in this repo.                                                          |
| `create-readme`       | [github/awesome-copilot](https://github.com/github/awesome-copilot)             | Drafting or restructuring `README.md`.                                                                  |
| `postgres-drizzle`    | [ccheney/robust-skills](https://github.com/ccheney/robust-skills)               | Future work: once a Postgres + Drizzle backend is introduced (not present yet).                         |

Skill content lives in `.agents/skills/<name>/` and is symlinked into `.claude/skills/<name>/`
for Claude Code discovery. Installed via `npx skills add <repo-url> --skill <name>`, tracked in
`skills-lock.json`.
