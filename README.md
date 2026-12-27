# Zurich SWE & ML Infra Roadmap Notes

Personal 16-week career roadmap and technical knowledge base built with **Bun** and **Astro Starlight**, targeting **Google SWE III (L4)** and **Apple Search / ML Infrastructure** roles in Zurich.

## Local Development

```bash
bun install
bun dev
```

Available scripts:

- `bun dev` — Start local Starlight dev server
- `bun run check` — Run `astro check` (TypeScript strict mode)
- `bun run lint` — Run Biome lint and format check
- `bun run format` — Auto-format files with Biome
- `bun run build` — Build production static site into `./dist`
- `bun run preview` — Preview the production build locally
- `bun run commit` — Interactive Conventional Commit prompt via Commitizen (`cz`)

## Adding Notes

Add Markdown (`.md`) or MDX (`.mdx`) files inside `src/content/docs/`:

- `src/content/docs/roadmap/` — 16-week phase plans
- `src/content/docs/dsa/` — LeetCode problem notes & pattern invariants
- `src/content/docs/ddia/` — _Designing Data-Intensive Applications_ chapter summaries
- `src/content/docs/system-design/` — Whiteboard case studies + Excalidraw links
- `src/content/docs/projects/` — Architecture RFCs for flagship project repos

Sidebar navigation is auto-generated from these directories. Include frontmatter (`title`, `description`) at the top of every new note.

## Conventional Commits (`cz`)

All commits must follow [Conventional Commits](https://www.conventionalcommits.org/) (`feat`, `fix`, `docs`, `chore`, `refactor`, `ci`, `perf`, `style`, `test`), enforced locally by `commitlint` via Husky.

Stage your changes and run:

```bash
git add <files>
bun run commit
```

## Git Workflow & CI/CD

```text
feature/*  ──(PR / merge)──▶  dev  ──(auto-release + deploy)──▶  GitHub Pages
                                │
                                └──(PR only, CI required)──▶  main
```

1. **Develop on `feature/*` or `dev`**: Direct pushes to `main` are blocked locally by `.husky/pre-push`.
2. **Push to `dev`**: Local `pre-push` runs `bun run build` before pushing. On GitHub, the CD pipeline bumps the version, updates `CHANGELOG.md`, creates a Git tag (`[skip ci]`), builds `./dist`, and deploys to **GitHub Pages**.
3. **Promote to `main`**: Open a Pull Request from `dev` to `main` once milestones are verified.

## Required GitHub Repository Settings

Configure these manually in GitHub **Settings**:

1. **Branch Protection (`main`)** — _Settings → Branches → Add branch protection rule_:
   - Branch name pattern: `main`
   - Enable **Require a pull request before merging**
   - Enable **Require status checks to pass before merging** (select the CI check)
   - Enable **Do not allow bypassing the above settings** (blocks direct pushes)
2. **GitHub Pages** — _Settings → Pages_:
   - Source: **GitHub Actions**
