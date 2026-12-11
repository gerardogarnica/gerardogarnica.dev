---
version: 1
slug: 'src-pages-index-astro'
primary_target: 'src/pages/index.astro'
related_targets: ['src/components/Header.astro']
---

# Home (src/pages/index.astro)

- **Scope:** the home only. Header background changes site-wide (shared component). Article, blog, about and projects pages keep the current world for now.
- **Mode:** Persuade. The visitor decides to subscribe to NETamente.
- **Audience:** mid and senior Spanish-speaking .NET developers (see PRODUCT.md).
- **Job:** make NETamente intelligible (a full article every other Thursday, in the inbox, with code) and get the email.
- **Proof:** the real articles as numbered volumes, their real reading times, the author's photo and 20+ years.
- **Constraints:** `{GG}`, amber accent and the phrase ".NET moderno, explicado en español" pinned; tokens only; dark by default; subscription only in the hero (and at the end of each article); no NETamente page or menu item.

## Direction contract

- **THESIS:** The home is the shelf of a numbered collection of technical books: every NETamente article is a volume, and the next Thursdays are empty spines waiting. It refuses the tech-blog default of a centered headline over a row of article cards.
- **OWN-WORLD:** Graphite wall with faint vertical book silhouettes and an amber glow behind the books (no horizontal wall rows: the plank is the only horizontal band); spines in flat amber ink with dark text, number on top, title set vertically in condensed Archivo, short pillar and minutes at the foot; spine thickness is the real reading time; upcoming volumes are dashed ghost spines with their Thursday date; a warm wood plank only under the books; a round paper seal with the photo and ring text "GERARDO GARNICA" over the top and "20+ AÑOS EN SOFTWARE" upright along the bottom, floating tilted with a soft shadow. Square inputs with a 2px border, flat amber button.
- **STORY:** The visitor reads the phrase, sees that the volumes are real articles they can pull from the shelf, understands the cadence from the dated empty spines, trusts the author from the seal, and leaves their email to get the next volume.
- **FIRST VIEWPORT:** Desktop: left column with the condensed phrase (max 6rem), the lead naming NETamente, and the email form with "Recibir el próximo tomo"; the seal floats to the right of the lead; the right column is the shelf at full height with the spines, the ghosts and the plank. Mobile: phrase, lead, form, then the shelf as a pile of books lying flat with the seal on top. Signature interaction: a spine slides up off the shelf on hover or focus; the spines rise into place once on load.
- **FORM:** grounded candidate (user steer: "La “Colección de manuales” podría ser la escogida pero con la foto y el énfasis en que tengo 20+ años en software"), round 1 list position 4 of the original roll; seed:c61e1e22197e9d6b
- **FINISH:** "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"
