# Portfolio Agent Handoff

Last updated: 21 October 2026, Asia/Kathmandu.

## Start Here

This is the continuity record for `/Users/nobelrimal/Documents/ChatGPT/personal website`. Read this file, [SESSION_LOG.md](SESSION_LOG.md), and [AGENTS.md](AGENTS.md) before continuing. The [planning map](.scratch/portfolio-refresh/map.md) holds the decision tickets; [CONTEXT.md](CONTEXT.md) defines shared terms.

The current deliverable is a working **local design prototype**, with draft portfolio copy. The live website has not been updated or deployed. Do not mistake the separate `/Users/nobelrimal/Documents/personalwebsite` project for this checkout.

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
- Nobel handles GoDaddy. Do not investigate hosting credentials, recover source from GoDaddy, or publish as part of the present planning work.

## Current Prototype

Everything runs from [.scratch/portfolio-refresh/prototype/](.scratch/portfolio-refresh/prototype/README.md). It uses plain HTML, CSS, JavaScript, and Python's standard library. There is no package manifest, production framework, dependency installation, test runner, or deployment configuration.

| File | Purpose |
| --- | --- |
| `prototype/serve.py` | Local server, Markdown reader, `/api/content`, offline content export |
| `prototype/content/about.md` | Introduction and LinkedIn, booking, and CV destinations |
| `prototype/content/work/*.md` | Independent work entries; navigation follows visible files |
| `prototype/content/entry-template.md` | Template for new entries, hidden by default |
| `prototype/dist/app.js` | Three layouts, SVG icons, navigation, window behaviour |
| `prototype/dist/style.css` | Shared retro styling, responsive layout, black controls |
| `prototype/dist/content.js` | Generated offline snapshot; do not edit as the source |
| `prototype/dist/assets/` | Portrait and any future public CV PDF or other assets |
| `prototype/screenshots/` | Review evidence from different stages, not all current |

Paths in this table are relative to `.scratch/portfolio-refresh/`. Despite the name `dist`, its HTML, CSS, and application JavaScript are the hand-written source of this prototype. Do not delete it as disposable build output.

The root [README.md](README.md) provides the project overview and setup instructions for GitHub. `.gitignore` excludes the generated `content.js` snapshot, local environment files, OS files, and Python caches. Either documented preview command recreates `content.js`; the handwritten website files and progress records remain tracked.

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

Work metadata includes `title`, `short_title`, `type`, `role`, `summary`, `icon`, `order`, `featured`, and `visible`. Stable filenames become entry IDs. Add, remove, reorder, or hide entries through Markdown. This prototype has a limited custom parser; a finished implementation should use a standard Markdown parser.

## Destinations and Remaining Inputs

- **LinkedIn:** `https://www.linkedin.com/in/nobelrimal/`. Recovered from the separate saved website project; the new shortcut uses that exact address. Login/profile availability was not tested.
- **Meeting:** `https://calendly.com/npr7556-nyu/30min`. The browser showed Nobel Rimal's “30 Minute Meeting” calendar with available dates on 20 October. No meeting was booked. The separate project's notes mention a future replacement link; none has been supplied here.
- **CV:** `cv_url` is empty. Clicking CV opens a coming-soon window. Nobel has been asked for a local file path or public URL; no answer is recorded yet. Do not substitute the LinkedIn profile export or invent a CV.
- **Contact window:** still has placeholder copy. Working LinkedIn and calendar shortcuts do not mean this window is complete.
- **Portfolio copy:** remains a draft. The MP is unnamed; do not invent an identity, dates, methods, metrics, or outcomes. TOP experience is distinct from its separate proposed outreach-assistant software.
- **Research evidence:** [Aura Farming Against The State](https://www.memelord.blog/p/nepal-protest-memes) is Nobel's published account. Its page byline differs, but the introduction credits him. It is not independent research validation; the dataset excerpt's availability remains unverified.

## Information Audit: 20 October 2026

The information audit covered what is still needed to complete the website. It was a content and source review, not a new browser, device, or live-site test. No website content or implementation changed during that audit.

- The lead research entry needs its research question, sample and selection method, concrete findings, limitations, and visible supporting material. TOP and the election campaign need dates, specific personal contributions, examples of delivered work, and supported outcomes where available. Numerical results are not required when no reliable measurement exists.
- About Me lacks a short education/background summary and a current statement of the opportunities Nobel welcomes. Education and earlier work history are already in `/Users/nobelrimal/Desktop/nobel profile/Master Application Dossier - Source Notes.md`; recover these before asking him to repeat them. Current availability still needs confirmation.
- The CV destination remains empty. Contact is still a placeholder; the existing LinkedIn and meeting routes can be reused. A public email is optional.
- The MP's identity and campaign dates remain absent from the checked sources. A deliberately anonymous case study is possible; do not infer the candidate from Nobel's separate Sumana Shrestha internship.
- Existing research assets were located in the separate `/Users/nobelrimal/Documents/personalwebsite` project: `content/data/protests.csv` and `public/documents/brochurefinal.pdf`. Their existence was checked, but their contents, publication suitability, and public availability were not fully audited. The separate project also contains publication records. Do not copy its claims or treat its older input requests as instructions for this checkout.
- Layout B has now been selected. The source still has a preview title, `noindex`, and preview controls, and lacks a search description and social sharing metadata. These are final implementation tasks, alongside accessibility, device, link, and loading checks. Keep the preview protections until preparing a public version.

## Next Work and Evidence Limits

Ticket state: 01 (mobile), 03 (featured work), 04 (layout and prototype capture), and 06 (Markdown editing) are resolved. Ticket 02 (existing source/hosting) is resolved as out of scope. Ticket 05 is open and its dependencies are resolved.

1. Continue from the user's next request; do not restart the design interview or repeat confirmed choices.
2. Connect the chosen CV when provided. Keep its destination editable in `content/about.md`.
3. Complete [Agree the Portfolio Handoff and Readiness Checks](.scratch/portfolio-refresh/issues/05-build-and-validation.md). It remains `open` and is now unblocked. Saving the project to GitHub does not resolve that broader readiness decision.

Historical checks passed for JavaScript syntax, local serving, window controls, dragging, phone single-window behaviour, and adding/removing a temporary Markdown entry. The new shortcuts and black controls were visually checked. See [SESSION_LOG.md](SESSION_LOG.md) for the exact scope. Physical-phone testing, a full keyboard/accessibility audit, finished content review, production checks, and deployment remain unverified.

After selecting B, fresh checks confirmed that both the plain preview URL and `?phone=1` open B with About Me first. Desktop minimise, restore, maximise, and unmaximise worked. In the phone preview, opening the lead case study replaced About Me; closing it returned to desktop icons. JavaScript and Python syntax checks passed. Screenshots are `prototype/screenshots/selected-B-desktop-2026-10-20.jpg` and `selected-B-phone-2026-10-20.jpg` under `.scratch/portfolio-refresh/`. These were local browser checks, not physical-phone or live-site checks.

The minimise control was then changed from a low underscore to a centred black line, shared by every window. Its accessible button label remains intact. JavaScript syntax, visual alignment, and minimise/restore behaviour passed fresh checks. See `prototype/screenshots/centred-minimise-2026-10-20.jpg` under `.scratch/portfolio-refresh/`; earlier screenshots predate this adjustment.

## GitHub Repository

On 21 October 2026, Nobel asked to put the website and progress on GitHub. The private repository is [NobelRimal/personal-website](https://github.com/NobelRimal/personal-website), with `main` as its default branch and `origin` set to `https://github.com/NobelRimal/personal-website.git`.

The first commit, `7ebd4565117767a4f36715f32359f7cfbbe57e0f`, captures the prototype and progress records. The same snapshot is preserved on [codex/portfolio-prototype](https://github.com/NobelRimal/personal-website/tree/codex/portfolio-prototype). Main continues with the current documentation. The initial upload and private visibility were verified; a fresh copy from the commit rebuilt its content snapshot successfully. Earlier work is recorded in `SESSION_LOG.md`, not reconstructed as backdated commits.

`.scratch/` still holds the implementation and must remain tracked. Generated `content.js` stays local and is rebuilt when needed. No GitHub Pages or live deployment was configured. The earlier engineering-skills configuration was previewed but not applied; do not claim that setup is complete.

After meaningful work, update this current-state record, append a dated session entry, and reconcile affected tickets. Record what was verified and what still needs input. Keep old screenshots and historical checks clearly dated rather than presenting them as fresh validation.
