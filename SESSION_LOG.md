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

## 23 October 2026: CV Interview Context Handoff

Nobel requested a complete list of missing website information and a prompt for his existing ChatGPT CV interview. Reviewed the current content, continuity records, and saved dossier source notes. Separated missing personal information from final website implementation work and identified material already available in saved sources.

Prepared a reusable prompt for a cumulative, dated Markdown fact record. It covers profile and direction, experience dates, project methods and outputs, publications, supporting evidence, public-use limits, unresolved questions, and corrections. It keeps raw facts separate from drafted copy and exports the full current record for a later website update. Consulted OpenAI's official Projects guidance for the file handoff approach.

No CV conversation export or new biographical answers were received. No portfolio content, layout, external account, or deployment changed. Documentation whitespace checks passed; application and browser checks were not repeated for this content-planning task. The handoff remains pending until Nobel supplies the exported context and chosen CV.

## 25 October 2026: Implement CV Context in the Existing Website

Nobel supplied the complete v0.61 CV and website context and asked for a content update inside the existing design. Read Start here, factual records A–F and routing guide H. Used G only to identify the twelve retained CV checks. Latest corrections took priority over older copy. Used the saved writing profile for simple British English with no semicolons or em dashes in public prose.

Implemented:

- Concise About Me with the NYUAD economics degree, research direction, Kathmandu location, work methods and languages.
- Lead MemePack HQ participant case study with collection, selection, Python use, contextual reading, curation, observation and limits. No unverified reach or validated-pipeline claim.
- Separate TOP, Wagle campaign and Shrestha internship accounts with personal and team contributions kept distinct.
- Fifteen Markdown work entries covering research, projects, professional work and earlier roles. Capstone treatment remains brief. ThriftNepal release remains planned after checking its current README.
- Writing & talks with ten Nepali Times articles, the credited Memelord essay, coursework, the NYUAD lecture, Wheaton workshop, CIJ talk and TOUGH talk interview. Unchecked journal metadata and talk dates omitted.
- Five expandable skill lists pointing to the same work windows. Added internal Markdown links and category metadata, without a framework or package install.
- Contact using the existing LinkedIn and Calendly URLs. Kept the empty CV destination and added a clear review message.
- Private CV candidate and a review list holding all twelve original CV checks, outside served assets. Did not copy the full attachment, private phone, client material or participant records.

Verification:

- JavaScript and Python syntax passed. Rebuilt the offline snapshot. Checked internal links, preserved contact destinations, public-content privacy and prose punctuation. Whitespace checks passed.
- About Me opened first. Desktop minimise, restore, maximise and unmaximise worked. Keyboard expansion worked for languages and skill lists. Skill links opened the correct projects.
- All fifteen entries opened on desktop and mobile. Phone checks included 320 CSS pixels and showed one window at a time with no horizontal content overflow. Closing returned to desktop icons. Writing, Contact, CV and existing hashes worked.
- A temporary featured Markdown entry increased the collection from fifteen to sixteen and added a desktop shortcut. Removing it returned the collection to fifteen without changing layout code. No temporary file remains.
- No application warnings or errors appeared during the inspected browser interactions. Saved desktop, phone and case-study phone screenshots dated 25 October 2026.
- Checked publication titles, dates and credits against public pages. Memelord's editor introduction credits Nobel while the header byline names Jovian Gautama. Kept that distinction. TOUGH talk host post checked, video not watched. Exit 11 issue could not be opened and its journal citation is held privately. Instagram access remains unverified.
- Calendly loaded Nobel's 30 Minute Meeting with available dates. LinkedIn reached an authentication wall. No meeting was booked. Newdle, Sense the Crisis and the current AI game landing page loaded. The game was not played. TOP's fresh text retrieval returned a title but no body, with a same-day successful browser read recorded in the supplied source context.

Release boundary:

Nobel reports an active site. The browser returned an SSL error for nobelrimal.com. This does not identify the cause or establish general downtime. This checkout still has no hosting or deployment configuration, and its connection to the active site is unverified. Asked whether to leave the tested update for Nobel's GoDaddy handoff or use an identified active hosting source. No credentials, hosting settings, GitHub publication or live deployment changed. Preview controls and noindex remain. These are local browser checks, not physical-phone or production evidence.

Updated HANDOFF, README files, the entry template, map and readiness ticket. The readiness ticket is resolved for this local handoff. A final public CV destination and the active release route remain open, along with optional evidence improvements recorded privately.

Also checked the separate saved website's README and relevant INPUTS sections. They describe generic Next.js setup and earlier pending Netlify/DNS steps, without proving the active hosting source. That checkout was not changed. The existing embedded phone preview passed a final check, and screenshots were saved at a measured 390 by 844 CSS-pixel phone viewport. Temporary browser viewport overrides were reset.

## 10 November 2026: Add Nepstalgia desktop shortcut

Nobel asked to add Nepstalgia as a desktop icon that opens a window with a short description. Updated the existing `nepstalgia.md` entry rather than adding a duplicate: marked it featured so the existing desktop shortcut and window flow include it, and changed its summary to: “An archive of old textures from the Nepali internet, focused on surveillance horror, tech dystopia and related themes.” Kept the existing film icon and detailed entry text. No layout code changed. The running preview reads Markdown on refresh. Browser interaction checks were not run in this turn. This is a local prototype change and has not been deployed.

### Follow-up: Nepstalgia window details

Nobel asked to remove the “Art and curation” category and “My role” line from the Nepstalgia window, and to make its Instagram link a large retro pixel art button. The Nepstalgia window now omits those two metadata labels, including the category/role footer status. Replaced the plain Instagram link presentation with a large raised Windows-style button and a custom pixel art Instagram logo. Other project windows keep their current metadata presentation. Browser interaction checks were not run in this turn. The local preview remains the only updated version.

## 24 November 2026: Prepare the portfolio for Netlify

Nobel asked to push the website to GitHub and deploy it on Netlify. Added `netlify.toml` and a Python static-export script. Netlify publishes the chosen Layout B from `.netlify/portfolio-dist`; the export removes the local preview controls and `noindex` marker. The local A/B/C preview remains available from its normal localhost server. Added Netlify setup notes to both READMEs and updated the handoff.

The build command completed. JavaScript syntax and Git whitespace checks passed. The export contains the 15 public work entries and the Nepstalgia page, omits preview controls and `noindex`, and does not include `private-review/`. The generated output is ignored by Git. A browser preview could not be opened under the current browser URL policy, so no visual browser check was recorded.

The GitHub repository is `NobelRimal/personal-website` on `main`. The GitHub connector did not return this repository and the local GitHub API lookup was unavailable, but the configured Git remote accepted the push: commit `448525a` is on `main`. The untracked `private-review/` folder was excluded. Netlify currently shows its GitHub sign-in page. No Netlify project has been connected and no live deploy or domain change has occurred yet. Nobel was asked to sign in through the browser before the setup can continue. Netlify's request for access to the private GitHub repository still needs separate approval at the point it appears.

## 29 November 2026 · Journey application

Read the full Journey brief and integrated ten Markdown chapters into the desktop. The folded map opens a large reading window with a chapter index, native scrolling, reading progress and a growing isometric world. The existing hash router supports links to the opening and individual chapters. Writing & talks and Journey share twelve records. The new reader preserves the existing homepage, all fifteen work entries and the separate archive.

Rebuilt the snapshot with `python3 .scratch/portfolio-refresh/prototype/serve.py --build-only` and the public export with `python3 .scratch/portfolio-refresh/prototype/build_netlify.py`. Ran `node --check` for app.js, journey-reader.js, journey-art.js and tests/journey.cjs. Ran `node .scratch/portfolio-refresh/prototype/tests/journey.cjs <exported-index-file-URL>` with Playwright and Chromium. The desktop, 320px and 390px tests passed, including direct chapter entry, back/forward, chapter focus, maximise, minimise, restore, close and mobile project navigation. Reduced motion, reading without the art script, route reversal at the Factions story and album counter states passed. Screenshots are in `prototype/screenshots/journey-desktop.png` and `journey-phone.png`.

Compared published content with the brief and the previous archive. The export contains all 79 required narrative paragraphs, 17 external links from the narrative, 12 checkpoints and all 18 previous archive destinations. An isolated add/remove test changed the chapter and work collections without editing layout code. The nine-file public export excludes tests, screenshots, standalone artwork and private records.

Before the release, the HTML, JavaScript and CSS served by Netlify on nobelrimal.net matched the earlier GitHub production build. The domain already pointed to the existing site.

Pushed `aff4bf3` to `NobelRimal/personal-website` on `main`. Netlify served the new reader after the push. Verified HTTP 200 and matching SHA-256 hashes for all nine public files. Ran `node .scratch/portfolio-refresh/prototype/tests/journey.cjs https://nobelrimal.net/` against the live HTTPS site. The desktop, 320px and 390px browser checks passed. [Open the live Journey](https://nobelrimal.net/#journey).

## 14 December 2026 · Final Submitted Portfolio

The desktop now shows About Me, Journey, Portfolio, CV, Contact and LinkedIn. About Me opens first. Its contact group includes LinkedIn, CV, Book a Meeting and the email Nobel supplied. Elsewhere opens Cubby Calam on Substack. The Explore my portfolio button opens the same window as the Portfolio shortcut. Nobel will add the final CV. Both CV shortcuts use the existing review message while the file is pending.

Integrated the four case studies from the 37-step reader with its Contents, project artwork, local explainer video and direct step links. Start still provides access to the Work archive and Writing & talks. The site is prepared for the separate private Final Submitted Portfolio repository. The existing hosting configuration is available for static builds.

Built the offline and Netlify exports and checked JavaScript syntax and Git whitespace. In Chrome, verified the desktop shortcuts, About Me links, CV fallback, sizing, and Portfolio at 1440, 1024, 390 and 320 CSS pixels. Exercised all 37 steps with Next, Contents and browser Back. Verified direct links, reload, the project artwork tiles, local video, window controls and the one-window phone layout. The Journey regression suite passed on desktop and at 320 and 390 CSS pixels, including the legacy Work archive routes. The Substack homepage returned HTTP 200.

### Portfolio typography

Used Georgia for Portfolio headings and Tahoma for the body, controls, captions, quotes and labels. Decorative ASCII patterns retain their fixed-width grid. Rebuilt the static preview and checked Portfolio in Chrome at 1440, 1024, 390 and 320 CSS pixels.

Changed the Portfolio headings and project titles to regular-weight Georgia. Rebuilt the static preview.

Removed the Contact button from the About Me sidebar. The Contact heading groups the direct links.

Removed the location label above the About Me heading and added the pronouns and role below the name.

Styled the About Me byline in italic gray.

Matched both Portfolio title bars to the desktop’s bold Tahoma. Project headings keep regular Georgia.

### Website portfolio integration

- Portfolio case-study copy edits are still pending.
- Portfolio fonts are fixed. Project headings use regular Georgia. Title bars use bold Tahoma, and body text uses Tahoma.

Replaced the Portfolio Contents portrait, name heading and previous intro with the Contents heading and Nobel’s supplied practice introduction. Verified the exact intro, four project links and focus on return to Contents in Chrome. Portfolio navigation passed at 1440, 1024, 390 and 320 CSS pixels, including stepping through all 37 case-study screens on desktop.

Moved the Contents heading and links below the practice introduction and added whitespace between the two sections. Checked the spacing and return-to-Contents navigation at desktop and phone widths.

Added the My Craft heading above the practice introduction, with Contents below it.

Added a divider under My Craft using the same border as Contents.

Replaced the Languages dropdown with Skills & Interests. The five categories come from the About Me content file. Checked the copy and dropdown behavior with mouse and keyboard at 1440, 1024, 390 and 320 CSS pixels.

## 15 December 2026

Added a shared address bar, Back and Copy link to every window. The address follows Portfolio steps and Journey chapters as the reader scrolls. Selecting a destination adds a browser history entry. Back restores the previous window and reading position when the pane size matches. Direct visits can go up to the parent folder and About Me. Old work and Portfolio links still open.

Built the static export and checked the scripts with Node. The new navigation test passed in Chrome at 1440, 390 and 320 CSS pixels. It checks the link sent to a test clipboard, browser history, reading position, shared links, window controls and the empty desktop. Portfolio checks passed at 1440, 1024, 390 and 320 pixels, including all 37 steps on desktop. One concurrent Journey run timed out loading About Me. Two standalone runs passed, including all ten chapters, the work archive and mobile navigation.

This change is for the submission edition. The live repository was last updated at `ec8c473`. Portfolio copy edits and a public CV link are still pending.

## 15 December 2026 · Local three-project Portfolio revision

Read the project notes, reader, visual stage, contents, step definitions and tests. Matched the supplied Markdown, writing data and both ZIPs to the local source files. Replaced the previous active sequence with six MemePack HQ beats, four MemePatra beats and three Writing.exe beats. Kept My Craft, About Me and desktop controls. Added named beat addresses with old number aliases. Kept the eight Nepstalgia beats accessible separately, plus the existing Work and Writing & talks routes.

- The desktop zine walkthrough moves through the full scan, tools, language panel, missing QR and ambulance in one beat. The next beat has the existing local poster and manual video playback. Both supplied protest photos retain their Memelord credits. Added keyboard-accessible zoom and inline media on phones.
- MemePatra uses 16 local slide previews from the supplied PDF and a link to the unchanged original. Nobel confirmed the contact slide should stay intact. Kept all ten interactive System Features cards. Used the supplied archetypes screen and generated meme image.
- Writing.exe uses all 17 approved records, six fields, supplied similarity positions and selected-piece edges. Nobel requested the Google Doc link. Two unpublished pieces have no URL. The separate writing table supplies the final punctuation. Excluded full articles and ZIPs from the export.
- Four labelled gaps remain in MemePack HQ. Beat 1.2 needs a post and replies. Beat 1.3 needs the QR side of the zine. Beat 1.4 needs timed captions. Beat 1.5 needs Telegram screenshots with a template or clip. No additional visual assets are pending for the other two projects.

Rebuilt with `python3 .scratch/portfolio-refresh/prototype/serve.py --build-only` and `python3 .scratch/portfolio-refresh/prototype/build_netlify.py`. The sandbox denied the loopback port. Used Playwright with locally installed single-process headless Chromium and file URLs for the offline preview and static export. For the existing suites a temporary launcher isolated each viewport in a fresh Chromium process. No site dependencies changed.

The new Portfolio suite passed at 1440, 1024, 390 and 320 CSS pixels on both builds. Verified all 13 beats, controls, zoom, stage cues, decoded video playback, all slides, cards, graph, mobile groups, reduced motion, legacy links and the archive. Navigation passed on both builds at 1440, 390 and 320, including Back, Forward, Copy link and reading position. Journey passed on the static export at those three widths. Fixed an empty desktop pane and preview toolbar overlap on phones, and cropped the zine details to the correct panels.

Compared rendered narrative paragraphs, subtitles, headings, captions and CTA in order with both Markdown files. Checked all graph records against the supplied values, confirmed the deck matches the original bytes and checked that the public export excludes raw articles. An isolated add/remove test restored the original 15 work entries. JavaScript syntax and Git whitespace checks passed. No physical phone, external link permissions, hosting or deployment checks. Kept all work local.

### Release attempt

Rebuilt the Netlify export and passed JavaScript syntax and Git whitespace checks. The managed shell could neither write the Git index nor resolve GitHub. The GitHub integration returned 403 when creating a blob in the submission repository and 404 for the production repository. Neither branch was updated. The Netlify deployment remains pending.

### 15 December 2026 · MemePack HQ screenshots

Used the four supplied PNGs from Desktop/Portfolio Assets. Beat 1.2 shows the Nepobaby post grid as supplied. Beat 1.3 replaces the expired QR close-up with the three protest memes, preserving the historical sentence and the Memelord credit. Beat 1.5 now pairs the Telegram channel with the remix instructions. Fixed clipped desktop enlarge controls and tested both the desktop pair and the stacked phone layout. Only the 1.4 video caption track remains outstanding.

Rebuilt the offline snapshot and static export. Chromium opened both local index files and passed the Portfolio suite at 1440, 1024, 390 and 320 CSS pixels, including keyboard zoom, Escape and image loading. Navigation passed on the export at 1440, 390 and 320. JavaScript syntax and Git whitespace checks passed. Review captures are under prototype/screenshots/memepack-*.png. No push or deployment.

### 15 December 2026 · Prepare the three-project release

Nobel requested publication after the four screenshot replacements. Rebuilt the offline and Netlify exports and checked both main branches in GitHub. The source checkout had read-only Git metadata and the integration denied writes. Prepared a clean release checkout under the ignored .netlify/portfolio-release directory using submission main as the parent. Production main is its ancestor. Keep the Netlify publish path at .netlify/portfolio-dist.

### 15 December 2026 · Smaller MemePack HQ images

Nobel pushed ce3e86b to both main branches. The public site showed the revised three-project Contents. Replaced the four new PNG screenshots with Nobel’s matching WebPs in the source and release checkouts. Matched the originals by file hash and confirmed unchanged pixel dimensions. The four files total 306,516 bytes, down from 7,249,010. The viewer and zoom use the same assets.

Rebuilt both Netlify exports. JavaScript syntax and Git whitespace passed. On the release export Chromium passed Portfolio at 1440, 1024, 390 and 320 CSS pixels, including zoom, plus Navigation at 1440, 390 and 320. Production verification remains pending until the WebP update is published.

### 15 December 2026 · CV PDF

Added Nobel’s supplied three-page PDF as `dist/assets/nobel-rimal-cv.pdf` and set the About Me `cv_url` to that file. Rebuilt the offline snapshot and Netlify export. Both copies match the supplied PDF byte for byte. The local server returned HTTP 200 with `application/pdf`. The browser showed the About Me and desktop CV shortcuts both pointing to the PDF in a new tab. Production publication is pending.

### 15 December 2026 · Interactive Nepali Twitter audience map

Replaced the old screenshot in Give the group a name with the supplied Stitch page’s six archetypes. Preserved the names, shares, descriptions and detail fields. Added share and alphabetical sorting, card selection, Previous and Next controls, and keyboard close with focus returned to the card. Reused matching portrait crops from the old screenshot and labelled the supplied figures as illustrative. The grid opens inside the right pane on desktop and inline on phones.

Rebuilt the offline snapshot and Netlify export. The Portfolio browser suite passed at 1440, 1024, 390 and 320 CSS pixels, including panel sizing, all six portraits, both sort orders, detail navigation, Escape and focus return. Verified the corrected pane width and opened and closed a card in the local preview. JavaScript syntax and Git whitespace checks passed. Production publication is pending.

### 15 December 2026 · Explainer source link

Replaced the caption notice below the MemePack HQ explainer with a link to Nobel’s original TikTok. The link opens in a new tab and stays available during local playback. Fixed a scroll jump when opening the video at narrow phone widths. Verified the link in the local preview and ran the Portfolio suite on the static export at 1440, 1024, 390 and 320 CSS pixels. Production publication is pending.

### 15 December 2026 · Publish the CV, archetypes and TikTok link

Confirmed production main was `7080726`. Prepared the 14 files for the requested changes in the release checkout and pushed `68fb1bd` to `NobelRimal/personal-website` main. The release export matched the local export. The existing Netlify site picked up the commit.

On nobelrimal.net, 13 public files matched the release export byte for byte, including the PDF, both archetypes source files, all six portraits and the video source link in `media.js`. The PDF returned `application/pdf`. A live browser check verified both CV shortcuts. The live Portfolio suite passed at 1440, 1024, 390 and 320 CSS pixels, including the archetypes and TikTok source link.

### 15 December 2026 · Hourglass loader

Traced Nobel’s hourglass on a 13 by 22 pixel grid. The SVG flips in six steps and drops grains of sand. The desktop replaces the loading image when the initial window is ready. There is no minimum wait.

Checked delayed startup at 1440, 390 and 320 CSS pixels in Chrome, including a direct Writing.exe link and the still frame for reduced motion. Reviewed the rotation and sand frames. Rebuilt the static export and verified About Me, window controls and navigation. The navigation suite passed at all three widths. The loader is local pending publication.

### 16 December 2026 · About Me, CV and zine

Used sentence case for the interests and added a Twitter link to @nobelprimal below Substack with the blue bird. Changed the site PDF filename to `Rimal_CV.pdf` and its embedded title to `Rimal_CV`. Added a Netlify redirect from the old address. Removed the selected street paragraph and switched the ambulance photo to a short heading with its existing credit.

All three PDF page renders matched the original pixel for pixel. Checked the local About Me links, interests, CV and photo at 1392, 390 and 320 CSS pixels. The Portfolio suite passed on the export at 1440, 1024, 390 and 320. JavaScript syntax and Git whitespace checks passed. The Netlify redirect and changes await deployment.

### 16 December 2026 · Portfolio icons

Exported five transparent 360 × 360 crops from Gemini_Generated_Image_pi8matpi8matpi8m.png in Downloads. Saved PNG and lossless WebP in the portfolio source, Downloads and Desktop/FinalApplicationMaterials/portfolioassets/icons. Checked the WebP preview, visible pixels, alpha and byte equality across folders. No interface changes.

### 16 December 2026 · GitHub checkpoint and fixed tab title

Saved the existing portfolio progress as commit `eb5903d` on the submission repository branch `codex/portfolio-progress-2026-12-16`. GitHub main had newer history, so the checkpoint uses a separate branch. No deployment was run.

Set the title in the root HTML, removed the runtime title assignment and removed the static export's title rewrite. Updated the Journey regression check to expect the fixed title during navigation and scrolling. The local static export, JavaScript syntax and Git whitespace checks passed. Chromium passed title checks during Portfolio, Journey and shared navigation at desktop and phone viewport widths.

### 16 December 2026 · Explainer thumbnail

Replaced the What next? Let's strategize thumbnail and video poster with Nobel's supplied 608 × 910 screenshot. The local export matches the original PNG byte for byte. Chromium confirmed the thumbnail, poster and video playback at 1440, 1024, 390 and 320 CSS pixels. Saved to the GitHub checkpoint branch. Deployment is pending.

### 16 December 2026 · Publish the checkpoint and start retro experiments

Confirmed submission checkpoint `9a30985` was saved on GitHub. Published its exact source tree as merge commit `055dfea` on production main, preserving production history. The Netlify export matched the workspace export. Confirmed seven live files match the build, including the title, loader, CV and explainer thumbnail. The old CV URL returned a 301 redirect to the new one.

Created and switched to `extra-retro` from the saved checkpoint. Git branch names cannot contain spaces. Retro design work starts on this branch.

### 16 December 2026 · Local Story Reader preview

Applied the approved page navigation and classic typography to the Portfolio Index and MemePack HQ opening only. Used the five prepared WebPs. Print builds a six-section MemePack HQ document. The first page has no previous page. Contents returns to the Index. A labelled next-project button is planned for the full rollout after review.

Checked the Index and cover in Chromium at 1280, 1024, 390 and 320 CSS pixels. Fixed the initial view when opening Portfolio from About Me. Portfolio passed at 1440, 1024, 390 and 320. Navigation passed at 1440, 390 and 320. Tested PDF generation with print media in Chromium. Node syntax and Git whitespace checks passed. Local preview only.

### 16 December 2026 · Project navigation and Explore

Extended Story Reader to the three active projects on extra-retro. The two Previous and Next pairs switch introductions. Explore continues after the opening text. The scroll pane contains only that project's remaining beats. Back to Story Reader opens its introduction. Kept media, shared addresses and the Nepstalgia archive. Removed Journey and Writing & talks from the shared window menu. Both remain in Start.

Reviewed the three opening panes at 1153 × 1094. Fixed the project background on the reader pages. Chromium Portfolio passed at 1440, 1024, 390 and 320 CSS pixels. Navigation passed at 1440, 390 and 320, including Start links, browser history and shared addresses. Local only.

### 16 December 2026 · Full zine viewer

Copied both 842 × 595 original PNGs into FULL_Zine and verified byte equality. Open full zine loads the front above the back in the shared zoom dialog. Each opening starts at the top. Checked the cover and walkthrough, page order, scrolling, zoom in and out, Fit, Escape and other single images. Chromium Portfolio passed at 1440, 1024, 390 and 320 CSS pixels. Node syntax and Git whitespace passed. Local only.

### 16 December 2026 · Vector zine

Replaced the viewer PNGs with byte-identical copies of the Figma SVGs. The outside fold is the front. The inside fold is the back. Updated the script version for cached browsers. Checked both pages at Fit and 8× in Chromium. Lettering stayed sharp. Portfolio tests passed at 1440, 1024, 390 and 320 CSS pixels. Local only.

### 16 December 2026 · Explainer view count

Replaced the selected sentence with Nobel’s reported views and community response. Styled the 140K+ count as an inset box. Checked the local explainer at 1280, 390 and 320 CSS pixels in Chromium. The text fits without horizontal scrolling.

### 16 December 2026 · Writing.exe legend exports

Cropped the six icons from `uncropped data legend.png` at their original scale. Verified alpha and visible pixels between formats, reviewed 96 and 24 pixel previews and compared all 12 files with the Desktop portfolio icons copies. No interface changes.

### 16 December 2026 · Scrolling story typography

Shared the Story Reader heading and paragraph rules with scrolling stories and removed the left accent lines. Kept the opacity transition and media cues. Chromium verified all three projects at 1280 and 390 CSS pixels. Font families, weights and rounded sizes matched and borders measured zero. Short panes use tighter line spacing. Portfolio passed at 1440, 1024, 390 and 320. Navigation passed at 1440, 390 and 320. Local only.

### 16 December 2026 · Zine walkthrough copy

Added Nobel’s exact paragraphs under Protest memes and At the protest in the local reader. The Portfolio suite passed at 1440, 1024, 390 and 320 CSS pixels, including both visual cues. Node syntax and Git whitespace checks passed.

### 16 December 2026 · Writing.exe map icons

Applied the six supplied field icons to the legend, points, Index preview and mobile groups. Updated the caption and hover instructions. Used slow CSS motion on the artwork to keep the links and relationship lines anchored. Verified all six filters, image loading, hover pause and reduced motion in Chromium. Reviewed layouts at 1392, 1024, 390 and 320 CSS pixels. Portfolio passed at 1440, 1024, 390 and 320. Local only.

### 16 December 2026 · Publish extra-retro

Saved the redesign as 8db5dfc. Merged it into production main as a502f32 with an identical source tree and pushed to NobelRimal/personal-website. Netlify published it on nobelrimal.net. The original uncropped legend sheet stays local.

Verified 20 live files byte for byte, including both SVGs, all eleven WebP icons and the updated scripts and styles. Portfolio passed on the export and live at 1440, 1024, 390 and 320 CSS pixels. Navigation passed on both at 1440, 390 and 320. The first live run timed out loading the home page at 320. The rerun passed with a longer page-load timeout. Opened the live site for review.

### 16 December 2026 · Journey icon exports

Cropped all 11 icons at source resolution. Sharpened the 16, 20, 24, 32, 40, 48, 64, 72 and 96 px exports separately from the masters. Checked visible pixels and alpha across both formats. Reviewed five sizes from 16 to 72 px and verified matching Desktop and Downloads copies. No site code changed.

### 16 December 2026 · Journey reader

Applied the Windows 98 reference to the opening, folder tree, map and chapter frames. Used the 11 supplied icons. Kept continuous scrolling, chapter links, scene changes, progress and the shared Back button. Print stays in view on desktop and phones. The print stylesheet removes the desktop and keeps the closing chapter together.

Rebuilt the static export. Node syntax and Git whitespace checks passed. Journey and navigation passed in Chromium at 1440, 390 and 320 px. Updated the phone test to open Writing & talks from Start. Checked icon decoding and the Print action, reviewed the 920 px layout and refreshed both Journey screenshots. Printed from Research to a ten-page A4 PDF and checked the opening and final chapter with PDFKit. Verified the local server supplies the updated script. No deployment or physical phone test.

### 16 December 2026 · Publish Journey

Versioned the Journey stylesheet and script after a stale browser preview. Pushed a8706e9 to extra-retro and 8cb66d9 to production main. Left separate Portfolio and Writing.exe edits and the uncropped sheet out. Journey and navigation passed on the isolated export and on https://nobelrimal.net/ at 1440, 390 and 320 CSS pixels. The deployed HTML, stylesheet, script and eleven 20 px WebPs matched the export byte for byte.

### 16 December 2026 · Writing.exe views

Added Relational and Chronological to the View dropdown. The timeline uses equal spacing in date order. Undated pieces stay separate. Desktop keeps the field filters, links and keyboard order. Reduced motion skips the movement. The phone timeline uses the existing article summaries. Print keeps one grouped copy.

Rebuilt the static export. Chromium portfolio checks passed at 1440, 1024, 390 and 320 px. Navigation passed at 1440, 390 and 320 px. Checked the order, Tab navigation, restored positions, rapid switches and animation timing (430–642 ms). Reviewed the narrow layout at 720 px and checked reduced motion. Node syntax and Git whitespace checks passed. Local only. No physical phone test.

### 16 December 2026 · Portfolio first open

Opening Portfolio from About Me skipped view selection because the click had no explicit address. Refreshing #portfolio selected Contents. Added a browser check that failed with four visible articles. Reused selectView on mount and updated the reader script URL.

At 1216 × 939 the first open fell from 12,065 to 628 px of content, matching refresh. Confirmed on the preview and rebuilt static export. Chromium Portfolio passed at 1440, 1024, 390 and 320 px. Navigation passed at 1440, 390 and 320 px. Node syntax and Git whitespace checks passed. Local only. No physical phone test.

### 20 December 2026 · Start code quality experiment

Applied Cursor’s [Thermo-Nuclear Code Quality Review](https://github.com/cursor/plugins/blob/main/cursor-team-kit/skills/thermo-nuclear-code-quality-review/SKILL.md) to the committed Writing.exe change on a separate branch. Removed array position lookups and duplicate view state. Moved layout calculations out of the animation loop. Added tests for archives with no dates and one date. Left print handling for a separate change.

Rebuilt the offline snapshot. Chromium passed Portfolio at 1440, 1024, 390 and 320 px and navigation at 1440, 390 and 320 px. Node syntax and Git whitespace checks passed. No deployment or physical phone test.
