# Repository Guidelines

## Agent Continuity

Read [HANDOFF.md](HANDOFF.md) and [SESSION_LOG.md](SESSION_LOG.md) first. Update both after meaningful changes, including decisions, checks, and outstanding work.

## Project Structure & Module Organization

This repository contains planning and a local prototype. No production framework or deployment is configured.

- `CONTEXT.md`: shared portfolio terms.
- `.scratch/portfolio-refresh/map.md` and `issues/`: decisions and their status.
- `.scratch/portfolio-refresh/prototype/`: throwaway preview, with its own `README.md`.
- The prototype keeps Markdown in `content/`, HTML/CSS/JavaScript in `dist/`, and images in `dist/assets/`.

Keep work entries independent from layout code. Preserve the Windows 98 direction and initially open About Me window. GoDaddy work belongs to Nobel.

## Build, Test, and Development Commands

Run commands from the repository root:

- `python3 .scratch/portfolio-refresh/prototype/serve.py`: start the local preview at `http://127.0.0.1:8766`.
- Add `--build-only` to that command to refresh the offline content snapshot.
- `node --check .scratch/portfolio-refresh/prototype/dist/app.js`: check JavaScript syntax.
- `git status --short`: inspect changed and untracked files.
- `git diff --check`: check tracked changes for whitespace errors; inspect untracked files separately.

The prototype uses Python's standard library and plain browser code. There is no package installation, production build, or test runner.

## Coding Style & Naming Conventions

Use simplified technical English in documentation and comments. Keep files focused and names descriptive, such as `contact-form` instead of `component2`.

No formatter or linter is configured. Use two-space indentation for JavaScript and four spaces for Python. Use lowercase, hyphenated Markdown filenames, such as `mp-election-campaign.md`. Keep metadata and longer descriptions in the entry file.

## Testing Guidelines

No testing framework or coverage target exists. For prototype changes, check the relevant browser interaction directly. Confirm About Me opens first, desktop window controls work, and phones show one window at a time.

For content changes, confirm adding or removing a Markdown entry updates navigation without layout edits. State which checks ran. Browser checks do not establish live deployment or physical-phone testing.

## Commit & Pull Request Guidelines

Use short, imperative subjects, such as `Add homepage layout`. Keep each commit focused on one change. `main` holds current work; `codex/portfolio-prototype` preserves the first prototype snapshot.

Pull requests should explain the change, link relevant issues, and list validation performed. Include screenshots for visible interface changes.

## Security & Configuration

Keep credentials and private configuration out of Git. Add generated output and local environment files to `.gitignore` when introducing tooling. Document required environment variables using placeholders, never real secrets.
