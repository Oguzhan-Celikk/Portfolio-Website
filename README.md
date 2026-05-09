TERMINAL tab — Interactive shell
Type commands and press Enter:

Command	Result
help	Lists all available commands
whoami	Shows your name, role, location, status
ls	Lists portfolio files
ls projects	Lists all your projects with status
dotnet run	Fakes a .NET build → streams each GET /api/projects/{id} → 200 OK response for all your projects
dotnet --version	Returns 8.0.204
git log	Shows your recent commit history
coffee --refill	Draws ASCII coffee art ☕, clears the "Needs more coffee" warning from Problems tab, turns the badge green
clear	Clears terminal output
↑ / ↓ arrows	Navigate command history


OUTPUT tab — Site logs
Pre-filled with timestamped startup logs including two API health checks: GET /api/v1/projects — 200 OK (42ms) and GET /api/v1/skills — 200 OK (18ms)

PROBLEMS tab — Humorous warnings (badge shows 1)
⚠ Needs more coffee ☕ — Developer caffeine levels critically low
⚠ Domain layer looking a bit thin. Did you skip the Business Logic today?
(Run coffee --refill in the terminal to resolve them!)

DEBUG CONSOLE tab — Syntax-highlighted variable dump
Full const declarations with VS Code syntax coloring for your developer info, tech stack, and portfolio metadata.