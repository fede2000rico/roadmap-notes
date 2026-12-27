# Google L4 SWE Roadmap Notes

Personal 16-week career roadmap and technical knowledge base built with **Bun** and **Astro Starlight**, targeting **Software Engineer III (L4)** at Google.

## Setup & Local Development

```bash
make install   # bun install + uv sync
make hooks     # install pre-commit, commit-msg, and pre-push hooks
make dev       # start local Starlight dev server
```

Common `Makefile` targets:

- `make dev` — Start local Starlight dev server
- `make check` — Run `astro check` (TypeScript strict) and Biome lint/format check
- `make build` — Build production static site into `./dist`
- `make commit` — Interactive Conventional Commit prompt via Python Commitizen (`cz commit`)
- `make bump` — Bump version and update `CHANGELOG.md` via `cz bump`

## Adding Notes

Add Markdown (`.md`) or MDX (`.mdx`) files inside `src/content/docs/`:

- `src/content/docs/roadmap/` — 16-week phase plans
- `src/content/docs/dsa/` — LeetCode problem notes & pattern invariants
- `src/content/docs/ddia/` — *Designing Data-Intensive Applications* chapter summaries
- `src/content/docs/system-design/` — Whiteboard case studies + Excalidraw links
- `src/content/docs/projects/` — Architecture RFCs for flagship project repos

## Git Workflow & CI/CD

```text
devops/* | feature/*  ──(PR → CI)──▶  dev  ──(manual PR → CI)──▶  main  ──(CD: cz bump + GitHub Pages)
```

1. **Develop on parallel branches** (`devops/*`, `feature/*`) and open a **PR into `dev`** (triggers CI: `cz check`, `astro check`, Biome, `astro build`).
2. **Validate on `dev`**: Merging into `dev` re-triggers CI before promotion.
3. **Promote to `main`**: Open a manual **PR from `dev` to `main`** (CI must pass).
4. **Release & Deploy**: Merging into `main` triggers **CD**, which runs `cz bump --yes` (version + tag + `CHANGELOG.md`) and deploys `./dist` to **GitHub Pages**.
