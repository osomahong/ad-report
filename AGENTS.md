# Repository Guidelines

## Basic Guidelines
- responses must be in Korean

## Project Structure & Module Organization
All content lives under `docs/`. High-level product info starts at `docs/01_overview/prd.md`, with tech specs in `docs/01_overview/trd.md` and implementation prompts in `docs/02_dev_guide/`. Prefer creating new subdirectories such as `docs/03_research/` when adding major topics, and name files with lowercase snake_case (e.g., `data_sources.md`). Treat this repo as the single source of truth for the meta-report: update existing sections before creating new ones, and keep changes focused.

## Build, Test, and Development Commands
The project is documentation-only, so no build system is required. Use `ls docs` to scan available sections and `find docs -maxdepth 3 -type f` to list relevant files quickly. Preview Markdown in your editor or browser after editing to verify headings and links.

## Coding Style & Naming Conventions
Use standard Markdown with a single `#` heading at the top of each file, followed by descending ATX headings. Favor short sections and bullet lists over long paragraphs, and wrap inline paths or commands in backticks. Remain in ASCII unless the document already uses other characters. Add comments only when clarifying complex tables or lists; otherwise, let the prose stand on its own.

## Testing Guidelines
There is no automated test suite. Manual review consists of spell-checking, verifying heading hierarchy, confirming internal links, and previewing Markdown renders. When referencing commands or file names, ensure they match the actual tree under `docs/` to avoid dead guidance.

## Commit & Pull Request Guidelines
Write imperative commit messages (e.g., `Add user journey section`, `Refine PRD metrics`) and keep related edits together. Pull requests should summarize the change, link any relevant discussions, and include screenshots only when visual formatting matters. Avoid mixing tool configuration updates or automation with content edits unless you document those additions here or in a dedicated `docs/` README.

## Agent-Specific Instructions
Respect the existing voice of each document and edit in place when possible. If automation, scripts, or new directories are added, document the workflow in this guide or another clearly labeled Markdown file so future contributors understand the change.
