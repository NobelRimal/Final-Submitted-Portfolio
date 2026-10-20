# Portfolio Design Prototype

Layout B, **Research directory**, is the chosen Windows 98 desktop composition. Nobel selected it on 20 October 2026. Layouts A and C remain available as design references.

This is a local design review. It is not the finished website and has not been published. Copy is a working draft. LinkedIn and booking shortcuts are connected; the CV and Contact window still need content. Read the repository's [handoff](../../../HANDOFF.md) and [session log](../../../SESSION_LOG.md) for decisions and remaining work.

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
- Edit a work entry in `content/work/<slug>.md`.
- Add an entry by copying `content/entry-template.md` into `content/work/` with a unique filename.
- Set `visible: true` to show an entry, or `false` to hide it.
- Set `featured: true` to include it in the introduction's selected work.
- Use `order` to sort entries; lower values come first.
- Remove a work file to remove its entry. Keep filenames stable to preserve links.
- Supported icons: `research`, `film`, `campaign`, `folder`, `writing`, `person`, `mail`, `linkedin`, `calendar`, and `cv`.

### Desktop shortcuts

Edit `linkedin_url`, `meeting_url`, and `cv_url` in `content/about.md`. Use a full HTTP(S) URL, or place a CV PDF in `dist/assets/` and set `cv_url: assets/nobel-rimal-cv.pdf`. Linked shortcuts open a new tab. Empty values open a short coming-soon window, so the preview never points to a guessed destination. The shortcuts also appear in the Start menu.

The metadata format is a small YAML-style subset: one `key: value` per line, plain values, and lowercase `true`/`false`. The prototype supports Markdown headings, paragraphs, lists, emphasis, HTTP(S) links, and images. Put images in `dist/assets/` and reference them with `![Description](assets/filename.jpg)`. The finished implementation should use a standard Markdown parser.

While the local server runs, refresh the page after edits. The server rereads the Markdown files automatically. The layout code does not need to change.

## Open without the server

Run the following to refresh the static content snapshot:

```sh
python3 .scratch/portfolio-refresh/prototype/serve.py --build-only
```

Then open `dist/index.html` in a browser. Offline mode uses that saved snapshot. It does not read later Markdown edits until the snapshot is rebuilt.

The prototype uses Python's standard library and plain HTML, CSS, and JavaScript. No dependencies or accounts are required. Do not deploy the prototype switcher or treat the draft content as final copy.
