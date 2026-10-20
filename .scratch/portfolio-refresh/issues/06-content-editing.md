# Choose How Work Entries Are Edited

Parent: [Portfolio Refresh](../map.md)
Type: grilling
Label: wayfinder:grilling
Mode: HITL
Status: resolved
Blocked by: none

## Question

How should Nobel add, edit, remove, and organise work entries without changing the portfolio layout?

The requirement for easy, modular content updates is confirmed. Compare a simple visual editing form with separate Markdown content files that Nobel or Codex edits. Recommend an option based on his preference for easy updates, and settle the workflow before choosing tools or storage.

Keep entries independent from the Windows 98 presentation and support professional experiences as well as projects. Consider draft or hidden entries, featured selection, and ordering as useful controls. Do not assume that a particular CMS, hosting service, authentication setup, or publishing integration is available.

GoDaddy access and updates remain Nobel's responsibility. The editing workflow must be specified clearly without investigating his account.

## Answer

Nobel explicitly chose Markdown files that he and Codex can edit. Do not add a visual editor, admin dashboard, or CMS.

Keep one file per work entry and keep content separate from the Windows 98 layout. Adding or removing an entry must not require editing the layout code.

For the prototype, use the reversible convention `content/work/<slug>.md`, with short YAML-style metadata for title, summary, type, role, icon, order, featured status, and visibility. Use the Markdown body for longer descriptions and evidence links. Provide an example file and short editing instructions.

Keep About Me content in its own Markdown file. Read entry files automatically, use stable filenames as entry identifiers, and derive navigation from the available visible entries. Refresh the preview to pick up content changes. The finished site's build and publication steps remain separate from editing the files.
