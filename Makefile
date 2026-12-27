.PHONY: install hooks dev check lint format build preview commit bump clean

install:
	bun install
	uv sync

hooks:
	uv run pre-commit install --hook-type pre-commit --hook-type commit-msg --hook-type pre-push

dev:
	bun dev

check:
	bun run check
	bun run lint

lint:
	bun run lint

format:
	bun run format

build:
	bun run build

preview:
	bun run preview

commit:
	uv run cz commit

bump:
	uv run cz bump --yes

clean:
	rm -rf dist .astro
