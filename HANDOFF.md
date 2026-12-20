# Portfolio Agent Handoff

Last updated: 20 December 2026, Asia/Kathmandu.

## Code quality experiment · 20 December 2026

Branch `codex/code-quality` starts at `5d6bfd8` in Final-Submitted-Portfolio. It uses the committed 17-piece archive. Later local and live updates are separate. Writing.exe now prepares both layouts once and tracks icons by article ID. The timeline supports zero or one dated article.

Next review target is printing. The shared reader removes Writing.exe controls and duplicate timeline entries by CSS selector. Let the writing renderer supply one printable list and test the printed output before changing that path.

## Portfolio first open · 16 December 2026

The local reader selects Contents on mount so project text stays hidden until selected. First open and refresh matched in Chromium on the preview and static export. Portfolio and navigation tests passed. Pending publication.

## Live release · 16 December 2026

Netlify published Journey checkpoint `a8706e9` through production merge `8cb66d9` on [nobelrimal.net](https://nobelrimal.net/#journey). The main workspace stays on `extra-retro`. Use the release checkout in `.netlify/portfolio-release` for production. The uncropped legend source sheet is local only.

## Start Here

This is the continuity record for `/Users/nobelrimal/Desktop/FinalPortfolio14Dec`. Read this file, [SESSION_LOG.md](SESSION_LOG.md), and [AGENTS.md](AGENTS.md) before continuing. The [planning map](.scratch/portfolio-refresh/map.md) holds the decision tickets; [CONTEXT.md](CONTEXT.md) defines shared terms.

The Windows 98 portfolio has a local design preview and a static Netlify build. On 29 November, the HTML, CSS and JavaScript on nobelrimal.net matched the earlier production export from this checkout. Use the existing Netlify project for this domain. The separate `/Users/nobelrimal/Documents/personalwebsite` checkout is a different project.


The scrolling stories and Story Reader share responsive Times New Roman typography in reader.css. Active sections use the existing opacity transition without a vertical rule.

The local MemePack HQ explainer shows Nobel’s reported 140K+ view count in a recessed box and describes community help against disinformation.

## Writing.exe map

The local View dropdown defaults to Relational. Chronological places the 15 dated entries in publication order with two undated entries below. Desktop icons dart into place. Phones switch from field groups to a vertical timeline. See the 16 December Writing.exe views entry in SESSION_LOG.md for checks. Pending publication.

The 17 pieces use six legend WebPs in the map and Index preview. The same icons appear on the field filters and phone list. Coursework represents the source field Coursework and reportage. Artwork drifts up to 3px around fixed coordinates and pauses on selection, hover and focus. Reduced motion keeps it still.

## Full zine

Open full zine loads the two Figma SVGs (outside fold first, inside fold second) in `dist/portfolio/assets/FULL_Zine/`, front above back. The inline artwork and walkthrough use the existing WebP. The local viewer applies zoom to both sides.

## Final Submitted Portfolio

The 16 December checkpoint is on the submission repository branch [codex/portfolio-progress-2026-12-16](https://github.com/NobelRimal/Final-Submitted-Portfolio/tree/codex/portfolio-progress-2026-12-16). GitHub main had newer history, so the checkpoint uses a separate branch. The root HTML sets the fixed tab title `<(o_o<) Nobel Rimal`. The local static export keeps the same title. Netlify deployed this checkpoint from production commit `055dfea`. The workspace is now on `extra-retro` for design experiments.

Five transparent PNG and lossless WebP pairs are ready in `dist/portfolio/assets/icons/`. The extra-retro Index uses all five WebPs. Each of the three projects opens in Story Reader. Previous and Next change projects. Explore continues at the second beat and scrolling ends within that project. Back to Story Reader returns to its introduction. The window menu contains About Me, Portfolio and Contact. Use Start for Journey and Writing & talks. See the 16 December icon entry in SESSION_LOG.md for checks and copies.

The local site uses `dist/assets/hourglass.svg` as its startup loader. The initial `#desktop` markup in `dist/index.html` shows it until `renderDesktop()` draws the shortcuts. Reduced motion uses the still frame. The local export includes the loader. The live release includes the loader.

This checkout keeps the desktop window manager and its split-pane Portfolio reader. The local revision has 13 story beats across MemePack HQ (6), MemePatra (4) and Writing.exe (3). About Me reads Skills & Interests and the Substack and Twitter links from `content/about.md`. Both CV shortcuts open `assets/Rimal_CV.pdf` in a new tab. The PDF title is `Rimal_CV`. The Netlify configuration redirects the previous CV path after deployment. The setup is in [README.md](README.md).

The local zine walkthrough includes Nobel’s supplied paragraphs under Protest memes and At the protest. The headings still trigger the meme examples and the credited ambulance photo.

Portfolio opens on My Craft and Contents with three project links in the order above. The Portfolio windows, Contents links and step controls support direct links such as `/#portfolio/memepatra-3`. The earlier work entries and Writing & talks can still be opened from Start or their original routes. On a phone, the About Me sidebar links appear below the introduction and portfolio button.

The [original repository](https://github.com/NobelRimal/personal-website) is the live site source (`upstream`). The [Final Submitted Portfolio repository](https://github.com/NobelRimal/Final-Submitted-Portfolio) is the separate submission edition (`origin`).

## Portfolio revision · 15 December 2026

Production main at `NobelRimal/personal-website` is at `8cb66d9`. Netlify serves the CV PDF, interactive archetypes and TikTok source link on nobelrimal.net. This release builds on `7080726`, which uses the four matching WebPs in MemePack HQ. The release checkout is in `.netlify/portfolio-release`. Pushing to production main triggers the existing Netlify build. In `prototype/dist/portfolio/`, edit narrative copy in `steps.js`, project titles and route aliases in `project-info.js`, and media controls in `media.js`. The desktop viewer follows the midpoint of the copy pane. The zine close-ups and ambulance change the visual within one beat. Phones up to 700 CSS pixels wide show visuals inline. The preview switcher hides while Portfolio is active to keep its controls reachable.

The active sequence ends with Writing.exe. Older numeric addresses resolve to the corresponding current beat. For example, `#portfolio/zine-7` opens `#portfolio/zine-walkthrough` and `#portfolio/memepatra-3` opens `#portfolio/memepatra-system-features`. Nepstalgia remains available through `#portfolio/nepstalgia-1` to `-8` and `#work/nepstalgia`. The Writing & talks archive remains separate.

Nobel approved the complete original 16-page pitch PDF, including the final contact slide. Local page previews in `assets/pitch/` keep navigation available without a PDF plug-in. Replace both the previews and PDF together if the deck changes. Writing.exe uses 17 approved records in `writing-data.js`, including three unpublished class pieces, one with the supplied Google Doc link. The other two have summaries only. Coordinates, fields, summaries and edges came from the supplied graph. Never copy raw article text or the input ZIPs into the public directory.

The Nepali Twitter audience map in `#portfolio/memepatra-archetypes` uses the supplied Stitch page’s six interactive archetypes in the right pane on desktop and inline on phones. Sort by share or name, then open a card for its details. The sample figures are labelled as illustrative. The portrait crops, styles and scripts are bundled with the site.

### MemePack HQ visuals

Beat 1.2 uses the supplied nine-post Nepobaby grid. The screenshot contains no individual comments. In 1.3 the full zine leads to Grab Your Tools, Break the Barrier, the three protest memes and the ambulance. The original story still describes the QR code at the time of the protest. Its expired close-up has been retired. Beat 1.5 shows the Telegram channel and remix instructions side by side on desktop and stacked on phones. Each screenshot opens separately for zoom.

Beat 1.4, What next? Let's strategize, uses Nobel’s supplied screenshot as the local video thumbnail and links to his original TikTok below it.

The offline snapshot and static export passed the Portfolio suite at 1440, 1024, 390 and 320 CSS pixels. Navigation passed on the export at 1440, 390 and 320. Journey passed at those widths during the preceding reader update.

## Addresses and Back

The desktop manages addresses in `dist/app.js`. About Me opens at the site root. Window addresses include `#portfolio`, `#journey`, `#writing`, `#work`, `#work/<entry>`, `#contact`, `#cv` and `#desktop`. Keep old links working when editing the address list. Portfolio steps and Journey chapters update the current address as the reader scrolls. Choosing a link or opening a window adds a visit to browser history.

Each window shows a path with links to its parent folders and a Copy link button. Back follows the visit history. From a shared link with no earlier site visit, Back goes up the folder path to About Me. The empty desktop has Back on its taskbar.

Run `node .scratch/portfolio-refresh/prototype/tests/navigation.cjs http://127.0.0.1:8766/` with Playwright and the local preview running. The test uses a stand-in clipboard to avoid changing the system clipboard. Run `tests/portfolio.cjs` and `tests/journey.cjs` from the same prototype directory with the same URL. All three accept a local index file URL.

## Journey

The published Windows 98 reader uses a folder tree, framed chapters and a sticky Print button. The phone selector shares the Print row. The shared address bar keeps Back. There are no reader paging controls. Chromium passed Journey and navigation checks at 1440, 390 and 320 px. A4 output includes the complete story. Updated screenshots are in the prototype screenshots folder. The live Journey and navigation tests passed at all three widths.

Journey opens *The Internet as a Story* from the desktop or the Start menu. About Me still opens on arrival. The opening uses `/#journey` and chapter links use `/#journey/<id>`. The reader tracks the chapter and progress as the window scrolls. On a phone a chapter selector replaces the side index. Nepstalgia opens its existing work window.

Edit the narrative in `prototype/content/journey.md` and `prototype/content/journey/*.md` under `.scratch/portfolio-refresh/`. The twelve shared publication records are in `content/publications.json`. The reader, its styles and the original symbolic SVG scenes are in `dist/journey-*` and `dist/journey.css`. The neutral Factions avatar is provisional. The original Homie Minister collage was absent, so that checkpoint uses its article link. Add the original image if recovered. The CIJ talk has no supplied event link. Exit 11 lists the essay on printed page 286. The Issuu viewer restricted direct access.

Release `aff4bf3` is live at [nobelrimal.net/#journey](https://nobelrimal.net/#journey). All nine public files matched the local build byte for byte. The live site and the local export both passed Chromium checks at 1440, 390 and 320 CSS pixels, including chapter history, window controls, the archive, all fifteen work entries and reduced motion. Test details and release evidence are in the session log.

## Confirmed Direction

- Portfolio for research labs, graduate programmes, employers, and clients. No single audience takes priority.
- Keep the quirky Windows 98 desktop, clickable icons, bevelled windows, and retro visual language. It should communicate design taste, understanding of online culture, and research ability.
- Open **About Me** on arrival. Desktop is the priority. Phones use one maximised window at a time; closing returns to desktop icons.
- **Layout B: Research directory** is the chosen layout, confirmed on 20 October 2026 after the A/B/C comparison. It uses an Explorer-style sidebar and a prominent lead case study.
- Content belongs in Markdown files that Nobel and Codex can edit. No CMS, visual editor, or admin dashboard.
- Start with MemePack HQ / Nepal protest research as the lead evidence of research ability, plus That One Platform experience and communication strategy for an MP's election campaign in Nepal. Allow more work entries later.
- Wallpaper shows only Nobel's name, currently styled as lowercase `nobel` / `rimal`. The subtitle “A personal computer” was removed at his request.
- Include **LinkedIn**, **Book a meeting** with a calendar icon, and **CV**. Close, maximise, and minimise symbols must be black. Centre the minimise minus vertically and horizontally within its button.
- Use simplified technical English and do the work directly. Search available saved context before asking Nobel to repeat information.
- Nobel handles GoDaddy. Do not alter DNS or connect the active domain without a direct request.

## Current Prototype

Everything runs from [.scratch/portfolio-refresh/prototype/](.scratch/portfolio-refresh/prototype/README.md). It uses plain HTML, CSS, JavaScript, and Python's standard library. There is no package manifest, production framework, or test runner. `netlify.toml` runs a static export that publishes the selected layout.

| File | Purpose |
| --- | --- |
| `prototype/serve.py` | Local server, Markdown reader, `/api/content`, offline content export |
| `prototype/build_netlify.py` | Static production export for Netlify |
| `netlify.toml` | Netlify build command and publish directory |
| `prototype/content/about.md` | Introduction and LinkedIn, booking, and CV destinations |
| `prototype/content/work/*.md` | Fifteen independent work entries, grouped by category |
| `prototype/content/writing.md` and `contact.md` | Editable writing, talks and contact copy |
| `prototype/content/skills/*.md` | Five expandable skills lists linking to the same work entries |
| `prototype/content/entry-template.md` | Template for new entries, hidden by default |
| `prototype/dist/app.js` | Three layouts, SVG icons, navigation, window behaviour |
| `prototype/dist/style.css` | Shared retro styling, responsive layout, black controls |
| `prototype/dist/content.js` | Generated offline snapshot; do not edit as the source |
| `prototype/dist/assets/` | Portrait and any future public CV PDF or other assets |
| `prototype/screenshots/` | Review evidence from different stages, not all current |

Paths in this table are relative to `.scratch/portfolio-refresh/`. Despite the name `dist`, its HTML, CSS, and application JavaScript are the hand-written source of this prototype. Do not delete it as disposable build output.

The root [README.md](README.md) provides the project overview and setup instructions for GitHub and Netlify. `.gitignore` excludes the generated `content.js` snapshot, Netlify output, local environment files, OS files, and Python caches. Preview and Netlify build commands recreate generated content from Markdown.

**B: Research directory** is the chosen layout and code default. In response to the final A/B/C comparison, Nobel said, “I really like Layout B.” This settles the choice. **A: Personal desktop** and **C: Open notebook** remain available as design references; do not reopen the layout decision unless Nobel asks.

On 20 October, all three layouts were opened in the local browser for a direct comparison. Captures are `prototype/screenshots/choice-A-2026-10-20.jpg`, `choice-B-2026-10-20.jpg`, and `choice-C-2026-10-20.jpg` under `.scratch/portfolio-refresh/`. They include the current shortcuts, name-only wallpaper, and black controls. Nobel then selected B.

## Run and Edit

From this repository root:

```sh
python3 .scratch/portfolio-refresh/prototype/serve.py
python3 .scratch/portfolio-refresh/prototype/serve.py --build-only
node --check .scratch/portfolio-refresh/prototype/dist/app.js
```

The first command runs the preview. The second refreshes only the offline snapshot. The third checks JavaScript syntax.

Open the [chosen layout B](http://127.0.0.1:8766/). The plain URL defaults to B; [layout A](http://127.0.0.1:8766/?variant=A) and [layout C](http://127.0.0.1:8766/?variant=C) remain available for reference. Use `http://127.0.0.1:8766/?phone=1` for the default phone preview. Refresh after Markdown edits; the server reads them on each content request. Offline `dist/index.html` needs a rebuilt snapshot.

A listener on `127.0.0.1:8766` was confirmed during this handoff. Check before starting a second server. Tool sessions and browser tab IDs are temporary and should not be reused blindly in another chat. In the sandbox, binding the local port previously needed tool approval.

Work metadata includes `title`, `short_title`, `type`, `category`, `role`, `summary`, `icon`, `order`, `featured`, and `visible`. Featured entries appear on the desktop and About Me. All entries appear in Work and Start. Internal Markdown links use `#work/<entry-id>` and open the existing window. Stable filenames become entry IDs. Add, remove, reorder, or hide entries through Markdown. This prototype has a limited custom parser; a finished implementation should use a standard Markdown parser.

## Content Update: 25 October 2026

Read the attached CV and website context v0.61, including Start here, factual records A–F and routing guide H. Draft CV section G was used only to identify outstanding checks. The full attachment was not copied into the repository or website.

- Rewrote About Me with the economics degree, research direction, Kathmandu location, fieldwork/writing/design/tools and recorded languages.
- Expanded MemePack HQ as the lead participant account. Kept selection, Python collection, contextual reading, curation, observation and limits explicit. Omitted unverified counts and the deferred pipeline as a completed method.
- Replaced vague TOP and campaign copy with the confirmed roles and contributions. Wagle's campaign and the Shrestha internship have separate entries.
- Added Dolakha Newar, coursework, Nepstalgia, ThriftNepal, MemePatra, AI OR NOT, Dolma, Newdle, parliamentary research, NYUAD community work, Sense the Crisis and earlier roles. There are fifteen work entries in total.
- Added ten checked Nepali Times articles, the accurately credited Memelord essay, student coursework, three talks/workshops and the TOUGH talk interview. Exact unchecked talk dates and the unresolved Exit 11 journal citation remain omitted.
- Added five expandable skill categories: Culture, Research, Language, Writing, and Design & tools. They link to the same work entries, without duplicate project pages.
- Contact now uses the existing LinkedIn and Calendly destinations. It states the recorded autumn 2027 graduate-study direction, without claiming other availability.
- Public prose uses British English, no semicolons and no em dashes. AI assistance is still credited where it is a factual part of the work.

The local preview retains its design controls and noindex. The Netlify export removes those controls and publishes the selected Layout B. Nobel still handles GoDaddy. Keep a Netlify default domain separate from the reported active domain until its hosting source and any DNS change are confirmed.

## Evidence and CV

- Private notes: [content review](private-review/website-content-review-2026-10-25.md).
- Private CV candidate from resolved facts: [candidate](private-review/cv-update-candidate.md). It omits uncertain claims instead of treating them as resolved. The supplied three-page draft was not modified or published.
- All twelve supplied CV checks remain recorded privately. Unavailable sources are referenced but not reviewed. No raw research data, client files, transcripts, private messages, phone number or full handoff were put in public content or assets.
- The current ThriftNepal README still describes preparation for public deployment and no public activation. Its 31 October 2026 launch remains planned.
- The Nepstalgia podcast remains unlisted because release was not established. No deferred interview or award audit was reopened.

## Destinations and Remaining Work

- **LinkedIn:** `https://www.linkedin.com/in/nobelrimal/`, preserved. It reached an authentication wall in the 25 October browser check.
- **Meeting:** `https://calendly.com/npr7556-nyu/30min`, preserved. Nobel's 30 Minute Meeting loaded with available dates. No booking made.
- **CV:** The new local filename and title were checked against all three pages of the original. The previous public address was verified in release `68fb1bd`.
- **Active domain:** `https://nobelrimal.com` returned `ERR_SSL_UNRECOGNIZED_NAME_ALERT` in this browser. This does not establish a cause or general downtime. The live source and release route remain unverified.
- **Publication links:** Ten Nepali Times pages and Memelord credit/date checked. Host's TOUGH talk post checked, video not watched. Exit 11 could not be opened and is omitted as a journal citation. Instagram access remains unverified.
- **Other project routes:** Newdle, Sense the Crisis and the current AI game landing page loaded. TOP returned its title but no text body in the fresh retrieval, with an earlier same-day browser read recorded in the supplied context.

The local handoff/readiness ticket is resolved for this content update. Production metadata, a full accessibility audit, physical-phone testing, hosting source confirmation and deployment remain outside these local checks. Optional evidence improvements do not block the implemented content. Do not ask Nobel to repeat the completed interview.

## Fresh Validation

- JavaScript and Python syntax, generated offline content and whitespace checks passed.
- All fifteen work entries opened on desktop and mobile, including a 320 CSS-pixel viewport, without horizontal content overflow.
- About Me opens first. Desktop minimise, restore, maximise and unmaximise passed. Phone navigation keeps one window and close returns to the desktop.
- Native disclosure controls worked with the keyboard. Skills opened the matching work windows. Writing, Contact, CV and existing project hashes worked.
- A temporary Markdown file added a sixteenth entry and a featured desktop shortcut without layout edits. Removing it returned the count to fifteen. No test entry remains.
- Internal links and preserved contact destinations were checked. Public Markdown and generated content were scanned for private records and prohibited prose punctuation.
- Screenshots are `content-update-desktop-2026-10-25.jpg`, `content-update-phone-2026-10-25.jpg` and `content-update-case-phone-2026-10-25.jpg` in the prototype screenshots folder. These are browser viewport checks, not physical-phone or live-site tests.

## GitHub Repository

On 21 October 2026, Nobel asked to put the website and progress on GitHub. The private repository is [NobelRimal/personal-website](https://github.com/NobelRimal/personal-website), with `main` as its default branch and `origin` set to `https://github.com/NobelRimal/personal-website.git`.

The first commit, `7ebd4565117767a4f36715f32359f7cfbbe57e0f`, captures the prototype and progress records. The same snapshot is preserved on [codex/portfolio-prototype](https://github.com/NobelRimal/personal-website/tree/codex/portfolio-prototype). Commit `448525a` adds the October content update, November Nepstalgia changes, and Netlify build setup. The push to `main` succeeded. The private-review folder was excluded. Earlier work is recorded in `SESSION_LOG.md`, not reconstructed as backdated commits.

`.scratch/` still holds the implementation and must remain tracked. Generated `content.js` stays local and is rebuilt when needed. GitHub Pages is not configured. Netlify configuration is in `netlify.toml`; the live domain was confirmed on 29 November. The earlier engineering-skills configuration was previewed but not applied; do not claim that setup is complete.

After meaningful work, update this current-state record, append a dated session entry, and reconcile affected tickets. Record what was verified and what still needs input. Keep old screenshots and historical checks clearly dated rather than presenting them as fresh validation.

### Writing.exe legend assets

Six 512 × 512 transparent PNG and lossless WebP pairs are in `dist/portfolio/assets/icons/`. The filenames start with `legend-` and use the field names from the reference screenshot. The map has not been changed.

### Journey icon exports

The 11 numbered PNG and lossless WebP pairs in `dist/portfolio/assets/icons/journey/` are 272 px square. Use the numbered size folders for small icons. For a 24 px slot, use 24, 48 and 72 for 1×, 2× and 3× screens. The published Journey reader uses the numbered WebPs alongside the existing scroll-driven scenes. Keep the icon folder with the reader when publishing.
