# Portfolio Design Prototype

Layout B, **Research directory**, is the chosen Windows 98 desktop composition. Nobel selected it on 20 October 2026. Layouts A and C remain available as design references.

This is the local design preview for the portfolio. The Netlify build publishes Layout B without the local design controls or noindex marker. LinkedIn, booking and Contact are connected. The CV remains in review and no download was added. Read the repository's [handoff](../../../HANDOFF.md) and [session log](../../../SESSION_LOG.md) for decisions and remaining work.

## Run

From the repository root:

```sh
python3 .scratch/portfolio-refresh/prototype/serve.py
```

Open `http://127.0.0.1:8766/` for the chosen Layout B. Use the floating arrows or the keyboard left/right arrows to compare the retained alternatives. Each layout opens About Me first. The Phone control shows the same page in a narrow viewport.

- `?variant=A`: Personal desktop.
- `?variant=B`: Research directory, chosen layout and default.
- `?variant=C`: Open notebook.

Use the desktop icons, Start menu, work links, and taskbar to open or restore windows. Desktop windows can move, maximise, minimise, and close. Phones use one maximised window at a time, and closing returns to the icons.

## Edit Markdown

- Edit the introduction in `content/about.md`.
- Edit Writing & talks in `content/writing.md` and Contact in `content/contact.md`.
- Edit Journey in `content/journey.md` and `content/journey/*.md`. Each chapter filename is its shareable ID. Its header sets the title, period, short index label and reading order. Use `@publication id` on a separate line to include a record from `content/publications.json` in Journey or Writing & talks.
- Edit expandable skill examples in `content/skills/*.md`. They link to the existing work pages.
- Edit a work entry in `content/work/<slug>.md`.
- Add an entry by copying `content/entry-template.md` into `content/work/` with a unique filename.
- Set `visible: true` to show an entry, or `false` to hide it.
- Set `featured: true` to include it in About Me and the desktop icons. Work and Start show every visible entry.
- Set `category` to group entries in Work. Current groups are Research, Experience, Projects and Other work.
- Use `order` to sort entries; lower values come first.
- Remove a work file to remove its entry. Keep filenames stable to preserve links.
- Supported icons: `research`, `film`, `campaign`, `folder`, `writing`, `person`, `mail`, `linkedin`, `calendar`, and `cv`.

### Desktop shortcuts

Edit `linkedin_url`, `meeting_url`, and `cv_url` in `content/about.md`. Use a full HTTP(S) URL, or place a CV PDF in `dist/assets/` and set `cv_url: assets/nobel-rimal-cv.pdf`. Linked shortcuts open a new tab. Empty values open a short coming-soon window, so the preview never points to a guessed destination. The shortcuts also appear in the Start menu.

The metadata format is a small YAML-style subset: one `key: value` per line, plain values, and lowercase `true`/`false`. The prototype supports Markdown headings, paragraphs, lists, emphasis, HTTP(S) links, internal `#work/<entry-id>` links, and images. Internal links open the matching window and preserve existing entry URLs. Put images in `dist/assets/` and reference them with `![Description](assets/filename.jpg)`. The finished implementation should use a standard Markdown parser.

While the local server runs, refresh the page after edits. The server rereads the Markdown files automatically. The layout code does not need to change.

## Open without the server

Run the following to refresh the static content snapshot:

```sh
python3 .scratch/portfolio-refresh/prototype/serve.py --build-only
```

Then open `dist/index.html` in a browser. Offline mode uses that saved snapshot. It does not read later Markdown edits until the snapshot is rebuilt.

## Build for Netlify

From the repository root, run:

```sh
python3 .scratch/portfolio-refresh/prototype/build_netlify.py
```

The build creates `.netlify/portfolio-dist/`. Netlify uses the same command and publish directory from `netlify.toml`. Only the selected Layout B files and generated public content are published. The private `private-review/` folder is outside the publish directory.

The prototype uses Python's standard library and plain HTML, CSS, and JavaScript. No dependencies or accounts are required. Do not deploy the prototype switcher or treat the draft content as final copy.

### Test Journey

With Playwright and Chromium available, run the browser regression from the repository root:

```sh
node .scratch/portfolio-refresh/prototype/tests/journey.cjs http://127.0.0.1:8766/
```

The same script accepts the file URL of the exported `index.html` or the HTTPS address of the live desktop. Set `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` to use an existing Chromium executable.

## Private records

Keep evidence notes and unfinished CVs in the repository root `private-review/`, never in `content/` or `dist/`. Only files in `dist/` are served, plus the generated public-content API. Do not copy the supplied context record, client files or participant material into either public directory.
