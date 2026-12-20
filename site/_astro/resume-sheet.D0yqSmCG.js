var e=`/* resume-sheet.css — the A4 résumé sheet itself.
 *
 * This file is self-contained on purpose: the editor's 「导出可编辑 HTML」 embeds
 * it verbatim (\`?raw\`) in a standalone file, so nothing here may depend on the
 * site's theme tokens, base resets, or the lab chrome around the preview. Every
 * colour is fixed: the sheet is paper, so dark mode must still print black ink
 * on white. The layout dials arrive as \`--rs-*\` custom properties set inline on
 * each \`.rs-sheet\` (see \`sheet.ts\`).
 *
 * The element set is Markdown's own (\`.rs-section\` per heading, plain
 * \`p\`/\`ul\`/\`table\` inside), so there is one rule per element rather than one per
 * résumé section kind. */

.rs-sheet {
  --rs-paper-default: #ffffff;
  --rs-accent-default: #1f3a5f;
  --rs-ink: #1d232c;
  --rs-ink-soft: #566678;
  --rs-ink-faint: #8292a3;
  --rs-line-soft: #d9e0e8;
  --rs-border-soft: #e3e7ec;
  --rs-chip-bg: #f4f6f8;
  --rs-chip-ink: #2b3440;
  --rs-line: color-mix(in srgb, var(--rs-accent, var(--rs-accent-default)) 34%, var(--rs-paper-default));

  position: relative;
  box-sizing: border-box;
  width: 210mm;
  min-height: 297mm;
  padding: var(--rs-page-padding, 15mm);
  border-radius: 2px;
  background: var(--rs-paper, var(--rs-paper-default));
  color: var(--rs-ink);
  font-family: var(--rs-font, sans-serif);
  font-size: var(--rs-font-size, 12px);
  line-height: var(--rs-line-height, 1.58);
  text-align: left;
  word-break: break-word;
  /* The site sets \`font-synthesis: none\` because its own type is a single
   * weight; the sheet leans on bold for every heading and every \`**run**\`. */
  font-synthesis: weight;
  box-shadow:
    0 1px 2px var(--shadow-control),
    0 18px 48px var(--shadow-panel);
}

.rs-sheet *,
.rs-sheet *::before,
.rs-sheet *::after {
  box-sizing: border-box;
}

/* \`:where()\` keeps this reset at the specificity of a class, so the spacing
 * rules below (\`.rs-section-title\`, \`.rs-contacts\`, \`.rs-section > *\`) win by
 * order instead of silently losing their margins to a reset with an element
 * selector. */
.rs-sheet :where(h1, h2, h3, h4, h5, h6, p, ul, ol, blockquote, pre, table) {
  margin: 0;
}

.rs-sheet img {
  max-width: 100%;
}

.rs-sheet a {
  color: inherit;
  text-decoration: none;
}

.rs-sheet strong {
  color: var(--rs-ink);
  font-weight: 700;
}

/* Header ---------------------------------------------------------------------
 * Name, headline and contacts, closed by a rule. The portrait sits in the top
 * right corner and the text column leaves room for it, so the photo never
 * pushes the first section down or makes the paragraphs below wrap around it. */

.rs-head {
  position: relative;
  padding-bottom: calc(var(--rs-baseline, 19px) * 0.75);
  border-bottom: 2px solid var(--rs-accent, var(--rs-accent-default));
}

.rs-sheet[data-rule="none"] .rs-head {
  border-bottom: 0;
}

.rs-head[data-photo="true"] {
  display: grid;
  grid-template-columns: minmax(0, 1fr) var(--rs-photo-width, 27mm);
  column-gap: 6mm;
  align-items: stretch;
}

.rs-photo {
  grid-column: 2;
  grid-row: 1;
  display: block;
  width: 100%;
  aspect-ratio: 4 / 5;
  object-fit: cover;
  object-position: center top;
  border: 1px solid var(--rs-line-soft);
  background: var(--rs-paper, var(--rs-paper-default));
}

.rs-head-text {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.rs-head[data-photo="true"] .rs-head-text {
  grid-column: 1;
  grid-row: 1;
}

/* A contact row that runs the full width leaves the header looking hollow under
 * the name; capping it wraps the row and gives the block the photo's height. */
.rs-head[data-photo="true"] .rs-contacts {
  max-width: 30em;
}

/* The name stays at the top, the contacts sit on the rule; the photo sets the
 * height, so the gap between them reads as a decision rather than a leftover. */
.rs-sheet:not([data-template="sidebar"]) .rs-head[data-photo="true"] .rs-contacts {
  margin-top: auto;
}

.rs-name {
  color: var(--rs-ink);
  font-size: var(--rs-step-4, 31px);
  font-weight: 700;
  letter-spacing: 0.035em;
  line-height: 1.1;
}

.rs-headline {
  margin-top: calc(var(--rs-baseline, 19px) * 0.3);
  color: var(--rs-accent, var(--rs-accent-default));
  font-size: var(--rs-step-1, 14.4px);
  font-weight: 700;
  line-height: 1.5;
}

.rs-contacts {
  display: flex;
  flex-wrap: wrap;
  gap: 2px 16px;
  margin-top: calc(var(--rs-baseline, 19px) * 0.4);
  padding: 0;
  list-style: none;
  color: var(--rs-ink-soft);
  font-size: var(--rs-step-down, 10px);
  line-height: 1.7;
}

.rs-contacts li {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

/* Inline SVG (lucide glyphs); \`currentColor\` keeps the colour decision here. */
.rs-contact-icon {
  flex: none;
  width: 1em;
  height: 1em;
  color: var(--rs-accent, var(--rs-accent-default));
}

/* A contact with an icon drops its text label: the glyph already says it. */
.rs-contact-label {
  color: var(--rs-ink-faint);
}

.rs-contact-label::after {
  content: "：";
}

/* Body -----------------------------------------------------------------------
 * One vertical rhythm per section, in document order, so a list, a table and a
 * paragraph all sit the same distance apart without each type carrying its own
 * margin. */

.rs-head + .rs-body {
  margin-top: var(--rs-section-gap, 14px);
}

.rs-main, .rs-body { display: flow-root; }
.rs-missing { color: var(--rs-ink-soft); font-style: italic; }
.rs-section {
  margin-top: var(--rs-section-gap, 14px);
}

.rs-section[data-continue="body"] { margin-top: calc(var(--rs-baseline, 19px) * .4); }
.rs-section[data-continue="entry"] { margin-top: var(--rs-entry-gap, 8px); }
.rs-section[data-continue="list"] { margin-top: calc(var(--rs-baseline, 19px) * .25); }

.rs-aside > .rs-section:first-child,
.rs-main > .rs-section:first-child,
.rs-body > .rs-section:first-child {
  margin-top: 0;
}

.rs-section > * {
  margin-top: calc(var(--rs-baseline, 19px) * 0.4);
}

.rs-section > *:first-child {
  margin-top: 0;
}

/* A new entry opens with more air than the lines inside one. */
.rs-section > .rs-entry-head {
  margin-top: var(--rs-entry-gap, 8px);
}

.rs-section > .rs-entry-head:first-child,
.rs-section > .rs-section-title + * {
  margin-top: 0;
}

.rs-section > p {
  text-align: justify;
}

.rs-section-title {
  margin-bottom: calc(var(--rs-baseline, 19px) * 0.75);
  padding-bottom: calc(var(--rs-baseline, 19px) * 0.3);
  border-bottom: var(--rs-rule-width, 1px) solid var(--rs-rule-color, var(--rs-line));
  color: var(--rs-accent, var(--rs-accent-default));
  font-size: var(--rs-step-1, 14.4px);
  font-weight: 700;
  letter-spacing: 0.08em;
  line-height: 1.4;
}

/* \`#\` reads as the sheet's own subject, \`##\` as a section of it. */
.rs-section-title[data-depth="1"] {
  font-size: var(--rs-step-2, 17.28px);
}

.rs-subheading {
  font-size: 1em;
  font-weight: 700;
}

/* An entry heading with its date pulled up beside it — the one layout Markdown
 * alone cannot express, and the reason \`.rs-entry-head\` exists. */
.rs-entry-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 0 10px;
  flex-wrap: wrap;
  break-inside: avoid;
  break-after: avoid;
}

.rs-entry-title {
  color: var(--rs-ink);
  font-size: var(--rs-font-size, 12px);
  font-weight: 700;
  line-height: 1.45;
}

.rs-entry-period {
  color: var(--rs-ink-soft);
  font-size: var(--rs-step-down, 10px);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.rs-entry-period {
  flex: none;
  max-width: 100%;
  white-space: normal;
}

.rs-bullets {
  padding-left: 1.25em;
}

.rs-bullets li {
  margin-top: calc(var(--rs-baseline, 19px) * 0.25);
}

.rs-bullets li:first-child {
  margin-top: 0;
}

.rs-bullets li::marker {
  color: var(--rs-accent, var(--rs-accent-default));
}

/* Figures. No float means a block image; a float lets the paragraph wrap. */
.rs-figure {
  max-height: calc(297mm - 2 * var(--rs-page-padding) - 36px);
  object-fit: contain;
  display: block;
  max-width: 100%;
  margin: 8px auto;
  border-radius: 2px;
  user-select: none;
}

.rs-figure[data-float="left"],
.rs-figure[data-float="right"] {
  cursor: grab;
}

.rs-figure--block {
  width: 100%;
  margin: 10px auto;
  border: 1px solid var(--rs-border-soft);
  border-radius: 3px;
}

/* A floated figure's own paragraph collapses to nothing. */
.rs-figure-paragraph {
  margin: 0;
}

.rs-figure[data-float="left"],
.rs-figure[data-float="right"] {
  display: inline;
  float: left;
  max-width: 100%;
  margin: 4px 14px 8px 0;
  shape-outside: margin-box;
}

.rs-figure[data-float="right"] {
  float: right;
  margin: 4px 0 8px 14px;
}

.rs-quote {
  padding-left: 10px;
  border-left: 2px solid var(--rs-line);
  color: var(--rs-ink-soft);
}

.rs-code {
  padding: 8px 10px;
  border-radius: 4px;
  background: var(--rs-chip-bg);
  color: var(--rs-chip-ink);
  font-family: "Cascadia Code", "SFMono-Regular", Consolas, "Liberation Mono", monospace;
  font-size: 0.85em;
  white-space: pre-wrap;
}

.rs-divider {
  border: 0;
  border-top: 1px solid var(--rs-line);
}

.rs-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.95em;
  break-inside: avoid;
}

.rs-table th,
.rs-table td {
  padding: 3px 6px;
  border-bottom: 1px solid var(--rs-line);
  text-align: left;
  vertical-align: top;
}

.rs-table th {
  color: var(--rs-accent, var(--rs-accent-default));
  font-weight: 700;
}

/* Two columns, for the lists only: prose and timelines read badly split. */
.rs-sheet[data-columns="2"] .rs-bullets {
  column-count: 2;
  column-gap: 24px;
}

/* Multi-page sheets carry the name and the page number at the foot of the paper;
 * it sits inside the margin so it never competes with the last line of text. */
.rs-foot {
  position: absolute;
  right: var(--rs-page-padding, 15mm);
  bottom: min(7mm, calc(var(--rs-page-padding, 15mm) - 1lh - 2px));
  left: var(--rs-page-padding, 15mm);
  display: flex;
  justify-content: space-between;
  color: var(--rs-ink-faint);
  font-size: 9px;
  letter-spacing: 0.04em;
}

/* Sidebar master -------------------------------------------------------------
 * The header and explicitly selected sections move into a
 * fixed column. Once the sidebar ends, the main column takes the full width. */

.rs-sheet[data-template="sidebar"] .rs-split {
  display: grid;
  grid-template-columns: var(--rs-sidebar-width, 64mm) minmax(0, 1fr);
  column-gap: 8mm;
  align-items: start;
}

/* Section margins already provide the spacing between sidebar items. */
.rs-sheet[data-template="sidebar"] .rs-aside {
  display: flow-root;
  min-width: 0;
  padding-right: 6mm;
  border-right: 1px solid var(--rs-line);
}

.rs-sheet[data-template="sidebar"] .rs-main {
  min-width: 0;
}

.rs-sheet[data-template="sidebar"] .rs-head {
  display: block;
  min-height: 0;
  padding-right: 0;
  padding-bottom: 0;
  border-bottom: 0;
}

.rs-sheet[data-template="sidebar"] .rs-photo {
  position: static;
  width: var(--rs-photo-width, 22mm);
  max-width: 100%;
  margin-inline: auto;
  margin-bottom: calc(var(--rs-baseline, 19px) * 0.5);
}

.rs-sheet[data-template="sidebar"] .rs-name {
  font-size: var(--rs-step-3, 20.74px);
  letter-spacing: 0.02em;
  line-height: 1.15;
}

.rs-sheet[data-template="sidebar"] .rs-headline {
  margin-top: calc(var(--rs-baseline, 19px) * 0.25);
  font-size: var(--rs-font-size, 12px);
  line-height: 1.5;
}

.rs-sheet[data-template="sidebar"] .rs-contacts {
  flex-direction: column;
  gap: 2px;
  margin-top: calc(var(--rs-baseline, 19px) * 0.5);
}

.rs-sheet[data-template="sidebar"] .rs-aside .rs-section-title {
  font-size: var(--rs-font-size, 12px);
  letter-spacing: 0.1em;
}

.rs-sheet[data-template="sidebar"] .rs-aside .rs-entry-title {
  font-size: var(--rs-font-size, 12px);
}

/* Narrow columns read better with the date under the entry title than beside it. */
.rs-sheet[data-template="sidebar"] .rs-aside .rs-entry-head {
  display: block;
}

.rs-sheet[data-template="sidebar"] .rs-aside .rs-entry-period {
  display: block;
  margin-top: calc(var(--rs-baseline, 19px) * 0.15);
}


.rs-sheet[data-template="sidebar"] .rs-aside .rs-bullets {
  padding-left: 1em;
}

/* The sidebar owns the page edge; a double-column list would fight it. */
.rs-sheet[data-template="sidebar"] .rs-bullets {
  column-count: 1;
}

/* ------------------------------------------------------------------- printing */

@page {
  size: A4;
  margin: 0;
}

@media print {
  .rs-pages {
    display: block !important;
    gap: 0 !important;
  }

  .rs-pages > .rs-sheet {
    width: 210mm;
    /* Pagination already reserves the bottom margin. Let the paper supply it
     * so fractional print rounding cannot push empty padding onto a new page. */
    min-height: calc(297mm - 1px);
    padding-bottom: 0;
    margin: 0 !important;
    border-radius: 0;
    box-shadow: none;
    break-after: page;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }

  .rs-pages > .rs-sheet:last-child {
    break-after: auto;
  }

  .rs-entry-head,
  .rs-section-title {
    break-after: avoid;
  }

  .rs-bullets li,
  .rs-table tr {
    break-inside: avoid;
  }
}
`;export{e as default};