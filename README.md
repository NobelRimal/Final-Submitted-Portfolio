# Nobel Rimal's Portfolio

A Windows 98-style portfolio for research labs, graduate programmes, employers, and clients.

This repository contains a local preview, a static Netlify build, and the record of the portfolio's progress. The Netlify build publishes the chosen Layout B without local design controls. Nobel reports an active site, but its connection to this checkout is unverified. Netlify will create a separate site unless a custom domain is connected.

## Chosen design

**Layout B: Research directory** is the selected layout and the default. Nobel chose it on 20 October 2026. It opens About Me first, with an Explorer-style sidebar and a lead research case study. Desktop windows can move, minimise, maximise, and close. Phones show one window at a time.

Layouts A and C remain available as design references.

![Updated Layout B desktop on 25 October 2026](.scratch/portfolio-refresh/prototype/screenshots/content-update-desktop-2026-10-25.jpg)

The [phone capture](.scratch/portfolio-refresh/prototype/screenshots/content-update-phone-2026-10-25.jpg) shows the same update. These are local browser previews, not physical-phone or live-site tests.

## Run locally

Use Python 3. There are no packages to install. From the repository root:

```sh
python3 .scratch/portfolio-refresh/prototype/serve.py
```

Open [the local preview](http://127.0.0.1:8766/). Add `?phone=1` for the phone preview, or `?variant=A` and `?variant=C` to view the other layouts.

To refresh the offline content snapshot:

```sh
python3 .scratch/portfolio-refresh/prototype/serve.py --build-only
```

Then open `.scratch/portfolio-refresh/prototype/dist/index.html` in a browser. Rebuild the snapshot after Markdown edits when using offline mode.

## Deploy on Netlify

The repository includes `netlify.toml`. Connect the GitHub repository `NobelRimal/personal-website` to Netlify. Netlify will run the configured Python build command and publish `.netlify/portfolio-dist`. The build output is ignored by Git. Keep `private-review/` private; Netlify publishes only the configured output folder.

## Edit content

- Edit the introduction and shortcut destinations in [`content/about.md`](.scratch/portfolio-refresh/prototype/content/about.md).
- Edit Writing & talks in `content/writing.md`, Contact in `content/contact.md`, and skill examples in `content/skills/`.
- Edit independent work entries in [`content/work/`](.scratch/portfolio-refresh/prototype/content/work/).
- Copy [`content/entry-template.md`](.scratch/portfolio-refresh/prototype/content/entry-template.md) into that folder to add work. Set `visible: true`, then use `featured` and `order` to control its placement.
- Refresh the running preview after edits. Navigation follows the visible Markdown entries without layout changes.

The [prototype guide](.scratch/portfolio-refresh/prototype/README.md) explains metadata, images, shortcuts, and the supported Markdown format.

## Project files and progress

| Path | Purpose |
| --- | --- |
| [HANDOFF.md](HANDOFF.md) | Current state, decisions, checks, and remaining inputs |
| [SESSION_LOG.md](SESSION_LOG.md) | Dated progress and validation history |
| [CONTEXT.md](CONTEXT.md) | Shared portfolio terms |
| [AGENTS.md](AGENTS.md) | Repository working rules |
| [Planning map](.scratch/portfolio-refresh/map.md) | Requirements and decision links |
| [Decision tickets](.scratch/portfolio-refresh/issues/) | Individual decisions and their status |
| [Prototype](.scratch/portfolio-refresh/prototype/) | Local server, Markdown content, site files, assets, and screenshots |

The `.scratch/portfolio-refresh/prototype/` folder contains this project's implementation. Its `dist/` folder holds hand-written HTML, CSS, and JavaScript. The generated `dist/content.js` snapshot is excluded from Git; either preview command above recreates it from the Markdown files. Keep the implementation even though the folder is named `.scratch`.

## Current status

Completed locally:

- Preserved Layout B, clickable desktop icons, About Me on arrival, window controls and one-window phone behaviour.
- Updated About Me, the three lead accounts, twelve additional work entries, Writing & talks and Contact.
- Added five expandable skill lists linking to the same work entries. All public copy stays in Markdown.
- Kept existing LinkedIn and booking links. The CV shortcut still has no download.
- Checked all work entries on desktop and mobile, including 320 CSS pixels, window controls, keyboard disclosures, links and adding/removing Markdown entries.
- Prepared a private CV candidate and retained the twelve original checks in `private-review/`, outside served content and assets.

The Netlify build is prepared, but it has not been deployed or connected to a custom domain. A fresh browser visit to the reported active domain returned an SSL error, and its hosting source remains unverified. Nobel handles GoDaddy. The public CV destination is still empty. Physical-phone testing and a full accessibility audit remain unverified.

## Saved history

This private repository was first uploaded on 21 October 2026. `main` holds the current work. The [prototype archive branch](https://github.com/NobelRimal/personal-website/tree/codex/portfolio-prototype) preserves the initial snapshot at commit `7ebd456`. Earlier decisions and checks remain in [SESSION_LOG.md](SESSION_LOG.md).

For a JavaScript syntax check, if Node.js is available:

```sh
node --check .scratch/portfolio-refresh/prototype/dist/app.js
```
