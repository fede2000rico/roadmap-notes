# Google L4 SWE Roadmap Notes

[![CI](https://github.com/fede2000rico/roadmap-notes/actions/workflows/ci.yml/badge.svg?branch=dev)](https://github.com/fede2000rico/roadmap-notes/actions/workflows/ci.yml)
[![CD — Release & Pages](https://github.com/fede2000rico/roadmap-notes/actions/workflows/cd.yml/badge.svg?branch=main)](https://github.com/fede2000rico/roadmap-notes/actions/workflows/cd.yml)
[![GitHub Release](https://img.shields.io/github/v/release/fede2000rico/roadmap-notes?label=release&color=brightgreen)](https://github.com/fede2000rico/roadmap-notes/releases)

Personal 16-week career roadmap and technical knowledge base built with **Bun** and **Astro Starlight**, targeting **Software Engineer III (L4)** at Google.

**Live Documentation:** https://fede2000rico.github.io/roadmap-notes/

---

## What's Inside

### Content (`src/content/docs/`)

| Path | Description |
| --- | --- |
| `index.mdx` | Roadmap overview, target role (Google L4), and 16-week progress checklist |
| `routine.md` | Sustainable weekly cadence (Mon–Thu deep work, Sat project sprint, Sun review) |
| `roadmap/` | 4-phase execution plan (`phase-1-foundations` through `phase-4-system-design`) |
| `dsa/` | Pattern-based LeetCode notes, invariants, and complexity templates |
| `ddia/` | *Designing Data-Intensive Applications* chapter summaries and trade-off matrices |
| `system-design/` | 6 classic whiteboard case studies with Excalidraw links and capacity math |
| `projects/` | Architecture RFCs and links to flagship portfolio repositories |

### Tooling & Automation

| File | Purpose |
| --- | --- |
| `astro.config.mjs` | Starlight configuration (GitHub Pages `site`/`base`, dark mode default, folder sidebars) |
| `package.json` | Bun/Node dependencies (`astro`, `@astrojs/starlight`, `@astrojs/check`, `biome`, `typescript`) |
| `pyproject.toml` | Python tooling (`uv`, `commitizen`, `pre-commit`) and `cz bump` / `cz changelog` config |
| `.pre-commit-config.yaml` | Local Git hooks (`pre-commit`, `commit-msg`, `pre-push`) |
| `Makefile` | Unified task runner wrapping `bun` and `uv` |
| `.github/workflows/` | Automated `ci.yml`, `cd.yml`, and `cleanup-branch.yml` pipelines |

---

## Local Setup & Commands

Prerequisites: [Bun](https://bun.sh/) and [uv](https://docs.astral.sh/uv/) (Python 3.12+).

```bash
make install   # Install JS (bun) and Python (uv) dependencies
make hooks     # Install pre-commit, commit-msg, and pre-push git hooks
make dev       # Start local Astro Starlight dev server
```

Available `Makefile` targets:

| Command | Action |
| --- | --- |
| `make dev` | Start local Starlight dev server |
| `make check` | Run `astro check` (TypeScript strict) and `biome check` |
| `make format` | Auto-format JS/TS/JSON files with Biome |
| `make build` | Build production static site into `./dist` |
| `make preview` | Preview the `./dist` production build locally |
| `make commit` | Interactive Conventional Commit prompt via `cz commit` |
| `make bump` | Preview/run version bump and `CHANGELOG.md` update via `cz bump` |
| `make clean` | Remove `./dist` and `.astro` build artifacts |

---

## Contribution Guidelines

### 1. Branching Model

```text
feature/* | docs/* | devops/*  ──(PR → CI)──▶  dev  ──(manual PR → CI)──▶  main  ──(CD: cz bump + Release + Pages)
```

- **Never push directly to `main`** (blocked both locally by the `pre-push` hook and remotely by GitHub branch rules).
- Always create a parallel branch from `dev` (e.g., `docs/<topic>`, `feature/<topic>`, `devops/<topic>`).
- Open a Pull Request into `dev`. The CI workflow validates commits, types, lint/formatting, and the production build.
- Once merged into `dev`, the source branch is automatically deleted by `cleanup-branch.yml`.

### 2. Conventional Commits & Hooks

All commits must follow [Conventional Commits](https://www.conventionalcommits.org/):

- `feat:` new feature or major roadmap/project addition (triggers a **minor** bump)
- `fix:` bug fix or broken link/config fix (triggers a **patch** bump)
- `docs:` documentation or study notes updates
- `ci:` / `chore:` / `refactor:` / `perf:` / `style:` / `test:`

Use `make commit` (`uv run cz commit`) for guided commit messages. Local hooks automatically enforce:
- **`pre-commit`**: trailing whitespace, EOF newline, YAML/JSON syntax, large files, and Biome lint/format check.
- **`commit-msg`**: Conventional Commit format via `commitizen`.
- **`pre-push`**: blocks pushes to `main` and verifies `bun run build` passes before pushing.

### 3. Adding Study Notes

Create `.md` or `.mdx` files under the appropriate folder in `src/content/docs/` with Starlight frontmatter:

```markdown
---
title: "Note Title"
description: Concise summary for search and page metadata.
---
```

Sidebar navigation is auto-generated from the directory structure.

---

## Release Process

Releases are **fully automated** on merge into `main`:

1. Open a manual Pull Request from `dev` → `main` once CI passes on `dev`.
2. Merging the PR into `main` triggers **CD** ([`cd.yml`](.github/workflows/cd.yml)):
   - **Version & Changelog**: runs `uv run cz bump --yes`, updating `version` in `pyproject.toml` and `package.json`, appending to `CHANGELOG.md`, committing (`chore(release): <version> [skip ci]`), and creating tag `v<version>`.
   - **GitHub Release**: generates release notes automatically via `uv run cz changelog "$TAG" --dry-run` and publishes the release with `gh release create`.
   - **GitHub Pages Deploy**: builds `./dist` (`bun run build`) and deploys to GitHub Pages.
   - **Sync `dev`**: merges `origin/main` back into `dev` (`chore(release): sync dev with main [skip ci]`) so `dev` stays up to date without ever being deleted.
