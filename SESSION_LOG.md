# Portfolio Session Log

This log records material work and user decisions across chats. Append dated entries after meaningful work; keep [HANDOFF.md](HANDOFF.md) as the current-state summary. This is a project history, not a raw tool transcript.

## 13 October 2026: Repository Guide and Workflow Preferences

Historical record recovered from the earlier chat summary and checked against the current repository where possible.

- Inspected an initially empty repository, without application source, dependencies, tests, assets, commits, or remote.
- Created `AGENTS.md`, titled **Repository Guidelines**, with repository-specific contributor instructions. It has since been updated for the prototype's actual files and commands.
- Nobel invoked `setup-matt-pocock-skills`, chose local Markdown issues, and accepted the proposed default triage labels: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, and `wontfix`.
- Prepared an engineering configuration preview, including an agent-skills guide and tracker/domain documents. It was not applied. Do not infer that `docs/agents/` or `docs/adr/` exists from that draft.
- Learned that checking an untracked file with `git diff --no-index` can return a nonzero status for an ordinary difference. Inspect actual whitespace diagnostics before calling that a failed check.

## 19–20 October 2026: Wayfinder Planning

Nobel invoked Wayfinder to update nobelrimal.com as a portfolio. The conversation established:

1. The site serves research labs, graduate programmes, employers, and clients.
2. Its Windows 98 desktop identity should demonstrate unusual design taste and an understanding of online culture while making research ability legible.
3. Visitors arrive at an open **About Me** window.
4. Mobile keeps the retro look but uses one maximised window at a time, with icons accessible after closing. Desktop remains the priority.
5. Nobel will handle GoDaddy. Source recovery and hosting investigation were removed from scope.
6. MemePack HQ and Nepal protest research lead the portfolio. TOP experience and an MP's election campaign are initial additional entries, with more to come.
7. Nobel explicitly chose editable Markdown files over a visual editor.

Created `CONTEXT.md`, `.scratch/portfolio-refresh/map.md`, and six decision tickets. Current ticket states are summarised in the handoff. Browser attempts to inspect the live domain encountered SSL/name-resolution errors; these did not establish the cause or general availability of the website.

Sources used for initial content included the profile vault's `Master Application Dossier.md`, `Master Application Dossier - Source Notes.md`, the TOP repository's `CONTEXT.md`, and the published [Aura Farming Against The State](https://www.memelord.blog/p/nepal-protest-memes). Claims remain bounded by those sources. The campaign role came directly from Nobel; the politician's name has not been supplied here.

## 20 October 2026: Local Prototype Built

Created `.scratch/portfolio-refresh/prototype/` with:

- Three structurally different layouts: A, personal desktop; B, Explorer-style research directory; C, notebook introduction.
- Shared teal wallpaper, pixel-style SVG icons, grey bevelled windows, blue title bars, Start menu, taskbar, and Kathmandu clock.
- An initially open About Me window; desktop windows support opening, closing, minimising, maximising, and dragging.
- A narrow phone preview and one-window mobile behaviour.
- Separate About Me and work Markdown files, an entry template, metadata-based visibility/ordering/featured selection, and automatic work navigation.
- A Python standard-library server on loopback port 8766, live `/api/content`, and generated offline `dist/content.js`.
- Nobel's portrait copied from `/Users/nobelrimal/Desktop/nobel profile/Nobel Rimal portrait.jpg` into `dist/assets/nobel-portrait.jpg`.
- A README explaining how to run and edit the preview; AGENTS.md updated for the actual structure.

The first prototype checks established:

- Local HTTP 200 and passing JavaScript syntax checks.
- All three layouts rendered and opened About Me first. An early variant-rendering call error was fixed before review.
- A work entry opened; desktop maximise, minimise, and drag behaviour were exercised.
- Closing About Me in the phone viewport returned to icons. Opening TOP left exactly one window.
- A temporary Markdown entry changed the collection from three to four entries and back to three after removal, without layout edits. The temporary file was removed.
- Offline content export completed.

These were prototype checks. No physical phone, live deployment, production build, or full accessibility audit was verified. Draft content and missing contact details remained visible as such.

## 20 October 2026: Design Feedback and Revisions

### Name-only desktop

Nobel said “I love this so much” and asked to replace “personal computer” with only his name. The reviewed preview was B.

- Removed `<small>A personal computer</small>` from `dist/app.js` and its unused CSS rule.
- Preserved the existing lowercase, two-line `nobel` / `rimal` wallpaper styling.
- Refreshed B and visually checked the result.

This records approval of the shown direction. It does not establish that Nobel chose B exclusively; he later reviewed A and its phone view. A remains the default and all variants remain available.

### LinkedIn, meeting, and CV icons

Nobel requested a LinkedIn icon, a calendar icon labelled **Book a meeting**, and a **CV** icon.

- Added three matching SVG icons to the desktop and Start menu.
- Added `linkedin_url`, `meeting_url`, and `cv_url` metadata to `content/about.md`.
- Configured LinkedIn as `https://www.linkedin.com/in/nobelrimal/` and booking as `https://calendly.com/npr7556-nyu/30min`.
- Recovered these exact links from `/Users/nobelrimal/Documents/personalwebsite/lib/sections.ts`. That is a separate project, not this prototype's source. Its `INPUTS.md` notes a future booking-link replacement and a missing updated CV.
- Verified the saved Calendly page in a browser: it displayed Nobel Rimal, a 30-minute meeting, and available dates. The web extraction tool could not read it; browser verification succeeded. No appointment was selected or booked.
- Linked shortcuts open a new tab with `noopener noreferrer` and an accessible new-tab label. Empty destinations open a clear placeholder window.
- Left `cv_url` blank. No current CV PDF was found in the targeted saved files. The LinkedIn PDF export was not substituted. Asked Nobel for the desired local file path or public URL; no answer is recorded.
- Added scrolling for the longer Start menu and mobile desktop. Documented shortcut editing and refreshed the offline snapshot.
- JavaScript syntax passed. Inspected desktop and phone icon layouts, verified the CV placeholder opens, and returned the preview to desktop.

### Black window controls

Nobel supplied a screenshot showing white control symbols and requested black symbols.

- Added `color: #000` to the shared `.window-control` CSS rule. Previously the controls inherited white from the title bar.
- Visually checked refreshed B and A previews. The shared rule applies to every window/layout, including mobile close controls; a fresh physical-phone test was not run.
- Saved a cropped screenshot of the corrected A title bar.

### Review evidence

All images below are under `.scratch/portfolio-refresh/prototype/screenshots/`:

| Screenshot | What it records |
| --- | --- |
| `A-personal-desktop.jpg` | Initial A; predates later revisions |
| `B-research-directory.jpg` | Name-only wallpaper and all three new shortcuts; predates the black-controls fix |
| `C-open-notebook.jpg` | Initial C; predates later revisions |
| `phone-about-me.jpg` | Initial phone introduction |
| `phone-desktop-shortcuts.jpg` | Phone desktop with the new shortcuts |
| `black-window-controls.jpg` | Corrected black symbols in A's title bar |

Screenshots are review evidence from distinct stages, not interchangeable images of the latest full site.

## 20 October 2026: Continuity Handoff

At Nobel's request, created this log and `HANDOFF.md`, linked both from `AGENTS.md`, and reconciled stale planning/README wording with the implemented prototype and subsequent feedback.

Verified directly at this point: the configured links, empty CV URL, three retained layouts, name-only wallpaper, shared black-controls rule, existing screenshot files, and a local listener on port 8766. Git still has no commits or remote. No site code, live hosting, or account settings were changed during this documentation step.

Remaining work: CV destination, Contact content, supported final portfolio copy, explicit final layout selection, prototype archival capture, and the broader readiness/handoff decision. This continuity work does not resolve those items or authorise deployment.

Documentation validation checked local Markdown links, trailing whitespace, and conflict markers, excluding code examples from link checks. The contributor guide remains within its requested 200–400 words. Application checks were not rerun for this documentation-only change; the earlier results above remain historical.

## 20 October 2026: Missing Information Audit

Nobel asked what information is missing to complete the website. Reviewed the current About Me, three work entries, Writing and Contact windows, page metadata, and planning records. Compared them with the saved dossier source notes and the separate website project's input notes and existing assets.

The main content gaps are research method and findings, concrete TOP and campaign work examples, role dates, supported results, a short background summary, current availability, the chosen CV, and finished Contact copy. The public identity of the campaign is not established; it may remain deliberately anonymous. Existing LinkedIn and booking links can support Contact without requiring a public email.

Located an existing protest CSV and brochure PDF in `/Users/nobelrimal/Documents/personalwebsite`, plus saved publication records. These are candidate evidence for the refreshed portfolio, not newly verified research or proof that a public download works. Education and prior role history already exist in the profile source notes. The user should not need to recreate this material.

The final layout choice and publication checks remain open. Source inspection confirmed preview controls, a preview page title, and `noindex`, with no search description or social sharing metadata. Consulted Google Search Central's `noindex` guidance and W3C's preliminary accessibility guidance to separate final build checks from missing personal information.

No site code, portfolio copy, external account, or deployment changed. A local HTTP request could not connect in this tool context; no fresh browser or physical-device test was performed. Existing ticket states remain unchanged. Recorded the findings in `HANDOFF.md`.

## 20 October 2026: A/B/C Layout Comparison

Nobel asked to see the choices before settling the final layout. Reopened all three current variants in the local browser and saved `choice-A-2026-10-20.jpg`, `choice-B-2026-10-20.jpg`, and `choice-C-2026-10-20.jpg` in the prototype's screenshots folder.

- A puts a large portrait and brief introduction above equally styled project rows.
- B uses an Explorer folder list and gives the lead research project more space.
- C uses a longer personal introduction with the portrait and project links beside it.

All three keep the same desktop and initially open About Me window. Recommended B for a clear route into the lead research entry and left it open for comparison. No user selection has been made and the code default remains A.

The local server was already running; an attempt to start another reported that the port was in use. The browser successfully loaded the existing preview. Running the preview command refreshed the generated offline content snapshot. No layout code or source content changed. These captures confirm the opening desktop views only; phone and full interaction checks were not repeated.

## 20 October 2026: Layout B Selected

Nobel replied to the final comparison, “I really like Layout B.” Recorded B, **Research directory**, as the chosen layout. Changed the application's fallback from A to B and updated the server's printed preview URL. A and C remain accessible as design references.

Updated the README, planning map, layout ticket, and handoff. The layout choice is settled. Ticket 04 remains claimed only for its separate archival capture; no branch capture was performed.

Validation:

- JavaScript and Python syntax checks passed.
- The plain local URL opened B with About Me first.
- Desktop minimise, taskbar restore, maximise, and unmaximise worked.
- The default phone preview opened B. Opening the lead research entry replaced About Me with one project window; closing it returned to the icons. About Me reopened from its icon.
- Saved `selected-B-desktop-2026-10-20.jpg` and `selected-B-phone-2026-10-20.jpg` in the prototype screenshots folder. Left the phone preview open.

No portfolio copy, hosting, or live deployment changed. The phone check used the browser's embedded viewport, not a physical phone.

## 20 October 2026: Centre the Minimise Symbol

Nobel supplied close-up screenshots and asked to move the minimise minus from the bottom to the centre of its button.

- Replaced the underscore with an 8 by 2 pixel line, centred by the shared minimise-button style. Retained the black colour and accessible button label.
- Refreshed the local desktop preview. Browser measurements confirmed horizontal and vertical centring, and the visual close-up showed the corrected line.
- Minimise and taskbar restore worked. JavaScript syntax passed. The existing phone rule still hides minimise; no new physical-phone test was run.
- Saved `centred-minimise-2026-10-20.jpg` in the prototype screenshots folder. No content or deployment changed.

## 21 October 2026: GitHub Preparation

Nobel asked to put the website and progress so far on GitHub. Prepared this checkout for a private repository named `NobelRimal/personal-website`.

- Added a root README with the chosen design, setup instructions, editing guide, screenshots, and links to progress records.
- Added `.gitignore` for local environment files, OS files, Python caches, logs, and generated `dist/content.js`. Kept `.scratch` planning, handwritten website files, portrait, and screenshots in scope.
- Inspected the upload files for credentials, private configuration, external symlinks, and large assets. No credentials or private configuration were found. The portrait was the largest file at about 5 MB.
- Removed camera metadata from the repository's portrait copy without recompressing the image. Verified that decoded pixels, dimensions, and the colour profile were unchanged. The original source portrait outside this checkout was not changed.
- JavaScript and Python syntax checks passed, and the offline content snapshot rebuilt successfully.

GitHub upload and verification are recorded separately after they complete. No live website deployment is part of this request.

## 21 October 2026: GitHub Upload and Prototype Archive

Created the private repository [NobelRimal/personal-website](https://github.com/NobelRimal/personal-website) and uploaded 36 files on `main`. GitHub confirmed private visibility and `main` as the default branch. The local and remote initial commit matched: `7ebd4565117767a4f36715f32359f7cfbbe57e0f`.

- Preserved that snapshot on `codex/portfolio-prototype` and pushed the archive branch to GitHub.
- Marked the layout ticket resolved because both the Layout B decision and prototype archive are complete. The readiness ticket is now unblocked and remains open.
- Extracted a fresh copy from the commit, rebuilt the ignored content snapshot, and checked JavaScript syntax successfully. Documentation links and staged whitespace checks passed.
- Used Nobel's GitHub no-reply email for the initial commit, without changing his global Git identity settings. No backdated history was created; earlier progress remains in this log.

Updated the current-state documents to record the repository and archive. The live domain and hosting were not changed; GitHub Pages was not configured.
