# Page override: rufusmai consulting

Overrides `MASTER.md` for `/de/consulting` and `/en/consulting`.

- A portfolio, not a sales page: Rufus takes no new clients alongside his job at numi. No offers,
  prices, process or "request a project" buttons; the closing band invites a general exchange.
- Tone: show, don't pitch. Every claim is backed by the projects (years, commit counts, migrations).
- **Hero:** two-part headline and lead, no buttons and no availability note.
- **Case studies:** directly after the hero, alternating image/text rows with highlight bullets and two
  buttons (demo, case study).
- **More projects:** smaller projects (`extra: true` in `src/content/projects.ts`) wait behind a
  centred outline button "Mehr Projekte anzeigen" with a chevron below the case studies. A click shows
  them as the same rows, still alternating, and the button turns into "Weniger Projekte anzeigen". They
  are in the HTML from the start (`hidden`), so search engines see them.
- **Strengths:** six skills in a three-column grid, lucide icons in a primary-tinted square.
- **Principles:** vertical stepper; the connecting line draws with scroll (`scaleY` from 0 to 1),
  principles reveal one after another. Under reduced motion the line is fully drawn.
- Final CTA band uses the button fill colour as background with white text.
