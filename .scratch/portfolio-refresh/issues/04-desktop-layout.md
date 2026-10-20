# Shape the Desktop and About Me Window

Parent: [Portfolio Refresh](../map.md)
Type: prototype
Label: wayfinder:prototype
Mode: HITL
Status: resolved
Blocked by: 01, 03, 06

## Question

What desktop composition, icon labels, About Me content, and project windows best communicate Nobel's identity and make the chosen work easy to discover?

Use a rough prototype for Nobel to review after the featured work and mobile model are agreed. Work from his description of the existing Windows 98 desktop; access to its source or GoDaddy is not required. Preserve the confirmed design direction and initially open About Me window. Include clear routes to contact Nobel and share individual work. Resolve this ticket through Nobel's response to the prototype.

The initial confirmed entries are in the featured-work decision. The layout must accommodate new, removed, and edited entries without a redesign. Do not hard-code a fixed number of desktop icons or case studies. Use supported short descriptions where fuller content is not ready.

## Prototype question

Compare three Windows 98 desktop compositions: a personal desktop with a profile window, an Explorer-style research directory, and a notebook-style introduction. Each opens About Me first, uses the same Markdown content, and keeps phone behaviour simple. The prototype is a local design review asset, not the finished website.

## Prototype for review

- [Run and edit the prototype](../prototype/README.md).
- [A: Personal desktop](../prototype/screenshots/A-personal-desktop.jpg): a profile and selected-work list.
- [B: Research directory](../prototype/screenshots/B-research-directory.jpg): Explorer navigation and a prominent lead case study.
- [C: Open notebook](../prototype/screenshots/C-open-notebook.jpg): a personal introduction with work in the margin.
- [Phone view](../prototype/screenshots/phone-about-me.jpg): the same interface, one maximised window at a time.

The local route uses `?variant=A`, `?variant=B`, or `?variant=C`, plus a visible switcher. `?phone=1` shows the page inside a narrow viewport. The preview reads separate Markdown entries and includes an offline snapshot.

## Verification

- The local preview returned HTTP 200 and JavaScript syntax checks passed.
- All three compositions were inspected in the browser. About Me opens first.
- A project opened from the selected-work list; maximise, minimise, and desktop dragging were checked.
- In the phone viewport, closing About Me returned to the icons; opening TOP created exactly one window.
- Adding a temporary Markdown file added an icon and increased the entry count from three to four. Removing the file returned it to three. No layout code changed.
- LinkedIn and Calendly shortcuts are connected; CV and the Contact window remain incomplete. Copy is a working draft, and phone checks used a browser viewport rather than a physical device. The live website was not changed.

## Feedback and Revisions

On 20 October, Nobel said “I love this so much” while B was shown, then requested the following changes, all implemented in the shared prototype:

- Remove “A personal computer” and keep only his name on the wallpaper.
- Add LinkedIn, Book a meeting with a calendar icon, and CV shortcuts.
- Make close, maximise, and minimise symbols black.

He later reviewed A, including its phone view. At that stage the final choice was still open. The selection recorded below supersedes that earlier state.

The layout decision is settled as B. The prototype was captured on `codex/portfolio-prototype` and uploaded to the private GitHub repository on 21 October 2026, completing this ticket. See the [handoff](../../../HANDOFF.md) and [session log](../../../SESSION_LOG.md) for current files, checks, and remaining inputs. Do not repeat already answered audience, layout, mobile, content-editing, or GoDaddy questions.

### Fresh comparison: 20 October 2026

At Nobel's request, reopened A, B, and C and captured their current opening views, including the latest shared changes:

- [A: Personal desktop](../prototype/screenshots/choice-A-2026-10-20.jpg)
- [B: Research directory](../prototype/screenshots/choice-B-2026-10-20.jpg)
- [C: Open notebook](../prototype/screenshots/choice-C-2026-10-20.jpg)

B was recommended for its prominent lead case study. Nobel then selected it as recorded below. The later GitHub capture completes the separate archive step.

## Answer

On 20 October 2026, Nobel responded to the final A/B/C comparison: “I really like Layout B.” Use **B: Research directory** as the final design direction and local prototype default.

Keep the initially open About Me window, Explorer-style sidebar, lead research case study, and shared desktop shortcuts. The phone view keeps one window at a time. A and C remain available as design references. Content completion and readiness checks continue separately; this choice does not publish the site.

On 21 October 2026, captured the full prototype and progress records at commit `7ebd4565117767a4f36715f32359f7cfbbe57e0f` on [codex/portfolio-prototype](https://github.com/NobelRimal/personal-website/tree/codex/portfolio-prototype). This satisfies the archival step. The snapshot rebuilt successfully from committed files. Readiness checks continue in ticket 05.
