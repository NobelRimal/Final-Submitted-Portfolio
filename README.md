# Nobel Rimal's Portfolio

A Windows 98-style portfolio for research labs, graduate programmes, employers, and clients.

This repository contains the Final Submitted Portfolio edition of Nobel’s Windows 98 desktop. The static Netlify export uses Layout B. The local preview also includes the design controls.

## Chosen design

**Layout B: Research directory** is the selected layout and the default. Nobel chose it on 20 October 2026. It opens About Me first, with an Explorer-style sidebar, contact links and a button that opens Portfolio. Desktop windows can move, minimise, maximise, and close. Phones show one window at a time.

**Portfolio** opens My Craft and Contents at `/#portfolio`. Its 13 beats cover MemePack HQ, MemePatra and Writing.exe. Desktop uses two panes. Phones show each visual below its text. Share a beat such as `/#portfolio/memepatra-system-features`. Older numbered addresses and the archived Nepstalgia reader still work. The desktop also links to About Me, Journey, CV, Contact and LinkedIn.

Layouts A and C remain available as design references.

**Journey** opens *The Internet as a Story*, Nobel's internet autobiography. It shares the desktop window controls and publication records with the rest of the site. Visitors can share the opening at `/#journey` or a chapter such as `/#journey/nepstalgia`.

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

The build command and public output folder are in `netlify.toml`. Run `python3 .scratch/portfolio-refresh/prototype/build_netlify.py` to create the same public folder locally at `.netlify/portfolio-dist`. Private review files remain outside the export.

## Edit content

- Edit the introduction and shortcut destinations in [`content/about.md`](.scratch/portfolio-refresh/prototype/content/about.md).
- To add the CV, place the public PDF in `dist/assets/` and set `cv_url` to its path, such as `assets/nobel-rimal-cv.pdf`. A full HTTPS URL works too. Both CV shortcuts use this field.
- Edit the case-study steps in [`dist/portfolio/steps.js`](.scratch/portfolio-refresh/prototype/dist/portfolio/steps.js), and the Contents titles and summaries in [`dist/portfolio/project-info.js`](.scratch/portfolio-refresh/prototype/dist/portfolio/project-info.js).
- The interactive map and phone list use `dist/portfolio/writing-data.js`. Keep full article text and private source files outside `dist/`. The static build copies that directory in full.
- Edit Writing & talks in `content/writing.md`, Contact in `content/contact.md`, and skill examples in `content/skills/`.
- Edit the Journey opening in `content/journey.md` and individual chapters in `content/journey/`. Journey and Writing & talks both read `content/publications.json`.
- Edit independent work entries in [`content/work/`](.scratch/portfolio-refresh/prototype/content/work/).
- Copy [`content/entry-template.md`](.scratch/portfolio-refresh/prototype/content/entry-template.md) into that folder to add work. Set `visible: true`, then use `featured` and `order` to control its placement in the design previews.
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
- Added five expandable skill lists linking to the same work entries.
- Kept existing LinkedIn and booking links. The CV shortcut still has no download.
- Checked all work entries on desktop and mobile, including 320 CSS pixels, window controls, keyboard disclosures, links and adding/removing Markdown entries.
- Prepared a private CV candidate and retained the twelve original checks in `private-review/`, outside served content and assets.

Nobel handles GoDaddy. The public CV destination is still empty. Phone checks use browser viewports.

## Saved history

The original private website repository was first uploaded on 21 October 2026. `main` holds the current work. The [prototype archive branch](https://github.com/NobelRimal/personal-website/tree/codex/portfolio-prototype) preserves the initial snapshot at commit `7ebd456`. Earlier decisions and checks remain in [SESSION_LOG.md](SESSION_LOG.md).

For a JavaScript syntax check, if Node.js is available:

```sh
node --check .scratch/portfolio-refresh/prototype/dist/app.js
```
