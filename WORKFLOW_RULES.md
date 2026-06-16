# Workflow Rules (Claude + Codex)

## Branching
- Work happens on `staging`.
- PRs into `staging` only. `main` remains untouched until staging passes.

## Ground rules
- No guessing: if unsure, write assumptions and pause.
- Always report:
  - expected outcome
  - actual outcome
  - exact error logs
  - file paths changed

## Output format for updates
Each update message must contain:
1) What changed (bullet list)
2) Files touched (paths)
3) How to run/test (commands)
4) Any known risks / TODOs

## Build gate
No “done” claims unless:
- `npm run build` passes locally
- `/admin` loads locally
- Docker Postgres is running and connected