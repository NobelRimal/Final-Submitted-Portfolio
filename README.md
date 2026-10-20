# Nobel Rimal's Portfolio

A Windows 98-style portfolio for research labs, graduate programmes, employers, and clients.

This repository contains a working **local design prototype** and the record of its progress. The portfolio copy is still a draft. The live website has not been updated or deployed from this project.

## Chosen design

**Layout B: Research directory** is the selected layout and the default. Nobel chose it on 20 October 2026. It opens About Me first, with an Explorer-style sidebar and a lead research case study. Desktop windows can move, minimise, maximise, and close. Phones show one window at a time.

Layouts A and C remain available as design references.

![Selected Layout B desktop on 20 October 2026](.scratch/portfolio-refresh/prototype/screenshots/selected-B-desktop-2026-10-20.jpg)

This desktop capture predates the final change to centre the minimise symbol. See the [corrected control close-up](.scratch/portfolio-refresh/prototype/screenshots/centred-minimise-2026-10-20.jpg) and [Layout B phone preview](.scratch/portfolio-refresh/prototype/screenshots/selected-B-phone-2026-10-20.jpg), also captured on 20 October 2026. These are local browser previews, not physical-phone or live-site tests.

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

## Edit content

- Edit the introduction and shortcut destinations in [`content/about.md`](.scratch/portfolio-refresh/prototype/content/about.md).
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

- Selected Layout B, Windows 98 desktop, name-only wallpaper, portrait, and black window controls with a centred minimise symbol.
- About Me on arrival, desktop window controls, and a single-window phone layout.
- Markdown-based work entries, LinkedIn and meeting shortcuts, and a CV shortcut ready for its file.
- Recorded checks for local serving, syntax, window behaviour, and adding or removing Markdown entries.

Remaining work:

- Add the chosen CV, finish Contact, and confirm current availability.
- Complete the research, TOP, and election campaign entries with supported details and work samples.
- Complete the readiness handoff recorded in the decision tickets. The prototype archive is saved on `codex/portfolio-prototype`.
- Prepare final page metadata and complete accessibility, device, link, and loading checks before publication.

Nobel handles GoDaddy. No production build or deployment is configured. The detailed checks in the session log have dates and limits; they do not establish live deployment or physical-phone testing.

## Saved history

This private repository was first uploaded on 21 October 2026. `main` holds the current work. The [prototype archive branch](https://github.com/NobelRimal/personal-website/tree/codex/portfolio-prototype) preserves the initial snapshot at commit `7ebd456`. Earlier decisions and checks remain in [SESSION_LOG.md](SESSION_LOG.md).

For a JavaScript syntax check, if Node.js is available:

```sh
node --check .scratch/portfolio-refresh/prototype/dist/app.js
```
