# Portfolio Refresh

Label: wayfinder:map

## Destination

An agreed design, content, and interaction plan to update nobelrimal.com as a distinctive Windows 98-style portfolio for research labs, graduate programmes, employers, and clients. The plan must explain how visitors discover Nobel's work, assess his research, and use the site on a phone, without depending on access to GoDaddy or the existing website source.

## Notes

### Continuity

- On 25 October 2026, Nobel supplied the CV context and asked for implementation. The local content update is complete with fifteen entries, Writing & talks, Contact and five skill lists. The local handoff ticket is resolved. Live hosting remains unverified and no deployment was made.
- Read [HANDOFF.md](../../HANDOFF.md) for the current implementation and remaining inputs, and [SESSION_LOG.md](../../SESSION_LOG.md) for the work history.
- Nobel selected **Layout B: Research directory** after the A/B/C comparison on 20 October 2026. B is now the local prototype's default. A and C remain available as design references.
- The desktop now has name-only wallpaper, LinkedIn/meeting/CV shortcuts, and black window-control symbols. CV still needs a destination. These changes are local; the live site has not been updated.
- The source, screenshots, and progress records are saved in the private [GitHub repository](https://github.com/NobelRimal/personal-website). The prototype milestone is preserved on `codex/portfolio-prototype`; this is a source archive, not a live deployment.

### Confirmed requirements

- Serve both research and professional audiences; no primary audience has been selected.
- Keep the Windows 98 desktop concept and clickable icons for Nobel and his projects.
- The desired impression is distinctive design taste, understanding of online culture, and strong research ability.
- Open an introduction window named **About Me** when a visitor arrives. Nobel confirmed this on 20 October 2026.
- Use Layout B's Explorer-style About Me window, with folder navigation and a prominent lead research case study.
- Mobile responsiveness is required. Desktop is the design priority; keep mobile simple.
- Nobel will handle the GoDaddy side himself. Focus this effort on portfolio design, content, and a reviewable prototype.
- Work entries must be easy to add, edit, and remove without redesigning the website. The first set is a starting point for a growing collection of experiences.
- Keep only Nobel's name on the wallpaper; omit “A personal computer”. Include LinkedIn, Book a meeting with a calendar icon, and CV. Use black close, maximise, and minimise symbols.

### Working rules

- Use `wayfinder`, `grilling`, and `domain-modeling`. Use `prototype` when a visual decision needs something concrete to review.
- Work directly, following Nobel's instruction to do the work yourself. Ask one decision question at a time and recommend an answer.
- This map covers planning. Building and publishing follow once the route is agreed.
- Use simplified technical English. Preserve the existing website's identity when proposing changes.
- Treat claims in the application dossier as candidate material; check evidence and publication suitability before using them in portfolio copy.

### Local tracker

- Child tickets live in `issues/<NN>-<slug>.md` and link back to this map.
- `Status:` is `open`, `claimed`, or `resolved`. These work states are separate from triage labels.
- `Blocked by:` lists ticket numbers. All listed tickets must be resolved before work starts.
- Take the lowest-numbered open, unblocked ticket. Set its status to `claimed` before working on it.
- Append the resolution under `## Answer`, set the status to `resolved`, and link its title in Decisions so far.
- For a scope closure, also set `Resolution: out-of-scope` and link the ticket only under Out of scope. This does not mean its original task was completed.
- Refer to tickets by their titles in conversation. Do not list open tickets in this map; find them by their status and dependencies.

### Inspection limits

- On 19 October 2026, this checkout contained no website source or Git remote.
- The browser returned an SSL connection error for `https://nobelrimal.com` and a name-resolution error for the `www` address. These observations do not establish the cause or universal availability of the site.
- The Windows 98 design is described by Nobel. Its current visuals and mobile behaviour have not been inspected successfully.
- The earlier engineering configuration is still a draft. This effort uses the already chosen local Markdown tracker without applying that separate draft.

## Decisions so far

<!-- Link resolved child tickets here. The initial requirements above came from the planning conversation. -->

- [Agree the Portfolio Handoff and Readiness Checks](issues/05-build-and-validation.md): local implementation, Markdown editing, evidence separation and browser checks completed on 25 October 2026. Public release is separate.
- [Choose the Mobile Desktop Experience](issues/01-mobile-experience.md) — retain the retro styling with one maximised window at a time and a return to desktop icons on close.
- [Choose the Work That Demonstrates Research Quality](issues/03-featured-work.md) — lead with MemePack HQ and Nepal protest meme research; start the editable collection with TOP experience and the MP election campaign alongside it.
- [Shape the Desktop and About Me Window](issues/04-desktop-layout.md) — choose Layout B and preserve the reviewed prototype on GitHub.
- [Choose How Work Entries Are Edited](issues/06-content-editing.md) — Nobel and Codex edit separate Markdown files; no visual editor or CMS.

## Not yet specified

<!-- Record additional questions here only if the prototype review reveals them. Current decisions have tickets. -->

## Out of scope

- [Obtain the Existing Website Source and Hosting Details](issues/02-existing-site-access.md) — closed at Nobel's request; he will handle GoDaddy. Source recovery and hosting investigation are not prerequisites for this plan.
- Building or deploying the refreshed website during this planning effort.
- Redesigning the underlying projects presented in the portfolio.
- Completing every future work entry before the first version. Missing or private material is omitted from the prototype; the Markdown collection can grow later.
