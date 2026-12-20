var e=`// This module also ships verbatim in the offline editor. Keep it dependency-free.
export function paginateResume(source, output) {
  const template = source.querySelector(".rs-sheet");
  if (!template) return;
  const sidebar = template.dataset.template === "sidebar";
  const stage = document.createElement("div");
  stage.style.cssText =
    "position:absolute;left:-100000px;top:0;visibility:hidden;pointer-events:none";
  document.body.append(stage);
  const pages = [];
  const make = name => {
    const el = document.createElement("div");
    el.className = name;
    return el;
  };
  function page(index, split) {
    if (pages[index]) return pages[index];
    const paper = template.cloneNode(false);
    paper.dataset.page = String(index + 1);
    const main = make(sidebar ? "rs-main" : "rs-body");
    const aside = document.createElement("aside");
    aside.className = "rs-aside";
    if (split) {
      const row = make("rs-split");
      row.append(aside, main);
      paper.append(row);
    } else {
      if (sidebar) main.classList.add("rs-main--full");
      paper.append(main);
    }
    if (index === 0) {
      const header = source.querySelector(".rs-head")?.cloneNode(true);
      if (header) (split ? aside : paper).prepend(header);
    }
    stage.append(paper);
    // Work in unscaled CSS pixels, independent of preview zoom.
    const limit =
      paper.getBoundingClientRect().top +
      (297 * 96) / 25.4 -
      parseFloat(getComputedStyle(paper).paddingTop) -
      1;
    const result = { paper, main, aside, limit };
    pages.push(result);
    return result;
  }
  // Rejoin fragments from the previous pass before measuring an edited file.
  function sections(side) {
    const parts = [];
    for (const original of source.querySelectorAll(\`.rs-section[data-placement="\${side}"]\`)) {
      const part = original.cloneNode(true);
      part.style.removeProperty("margin-top");
      // Replacing an entire editable region can leave plain text without a paragraph.
      if (!part.children.length && part.textContent) {
        const paragraph = document.createElement("p");
        paragraph.append(...part.childNodes);
        part.append(paragraph);
      }
      const last = parts.at(-1)?.lastElementChild;
      const first = part.firstElementChild;
      if (part.dataset.split && last && first && last.tagName === first.tagName) {
        if (first.matches("table") && last.tBodies[0] && first.tBodies[0])
          last.tBodies[0].append(...first.tBodies[0].rows);
        else if (first.matches("p,ol,ul")) last.append(...first.childNodes);
        else {
          parts.push(part);
          continue;
        }
        first.remove();
        if (!part.hasChildNodes()) continue;
      }
      delete part.dataset.split;
      parts.push(part);
    }
    return parts;
  }
  // Split only between rows, items or rendered lines. Range preserves nested emphasis and links.
  function divide(section, fits, limit) {
    const block = section.lastElementChild;
    if (!block) return;
    const table = block.matches("table");
    const list = block.matches("ol,ul");
    const container = table ? block.tBodies[0] : block;
    if (!container) return;
    const copy = section.cloneNode(false);
    copy.dataset.continue = "body";
    copy.dataset.split = "true";
    const tail = block.cloneNode(false);
    copy.append(tail);
    if (table || list) {
      const rows = Array.from(container.children);
      if (rows.length < 2) return;
      let low = 0,
        high = rows.length;
      while (low + 1 < high) {
        const mid = (low + high) >> 1;
        container.replaceChildren(...rows.slice(0, mid));
        if (fits()) low = mid;
        else high = mid;
      }
      if (!low) {
        container.replaceChildren(...rows);
        return;
      }
      if (low > 2 && low === rows.length - 1) low--;
      container.replaceChildren(...rows.slice(0, low));
      if (table) {
        if (block.tHead) tail.append(block.tHead.cloneNode(true));
        tail.createTBody().append(...rows.slice(low));
      } else {
        if (block.matches("ol")) tail.start = block.start + low;
        tail.append(...rows.slice(low));
      }
      return copy;
    }
    if (!block.matches("p") || block.querySelector("img") || !block.textContent) return;
    const walker = document.createTreeWalker(block, NodeFilter.SHOW_TEXT);
    const range = document.createRange();
    range.selectNodeContents(block);
    const start = block.getBoundingClientRect().top;
    const line = parseFloat(getComputedStyle(block).lineHeight);
    const height = block.getBoundingClientRect().height;
    if (height < 3.9 * line) return;
    // Binary search the existing line boxes without re-laying out every character.
    const bottom = Math.min(start + height - 1.6 * line, limit);
    let end = null;
    for (let text = walker.nextNode(); text; text = walker.nextNode()) {
      let lo = 0,
        hi = text.length + 1;
      range.setStart(text, 0);
      while (lo + 1 < hi) {
        const mid = (lo + hi) >> 1;
        range.setEnd(text, mid);
        if (range.getBoundingClientRect().bottom <= bottom) lo = mid;
        else hi = mid;
      }
      if (lo) {
        range.setEnd(text, lo);
        end = [text, lo, range.getBoundingClientRect().bottom];
      }
      if (lo < text.length) break;
    }
    if (!end || end[2] - start < 1.5 * line) return;
    range.selectNodeContents(block);
    const [node, offset] = end;
    // Avoid splitting a surrogate pair at a line boundary.
    const cut =
      offset < node.length &&
      node.data.charCodeAt(offset) >= 0xdc00 &&
      node.data.charCodeAt(offset) <= 0xdfff
        ? offset - 1
        : offset;
    range.setStart(node, cut);
    tail.append(range.extractContents());
    if (!fits() || !tail.textContent) {
      block.append(...tail.childNodes);
      return;
    }
    return copy;
  }

  // Borrow at most half of each gap, and only if it removes an entire spill page.
  function compactSidebar(column, limit) {
    const excess = column.getBoundingClientRect().bottom - limit;
    if (excess > 2 * parseFloat(getComputedStyle(column).lineHeight)) return false;
    const gaps = Array.from(column.querySelectorAll(".rs-section"), node => ({
      node,
      gap: parseFloat(getComputedStyle(node).marginTop),
    }));
    const total = gaps.reduce((sum, item) => sum + item.gap, 0);
    if (total < 2 * (excess + 1)) return false;
    const scale = 1 - (excess + 1) / total;
    for (const { node, gap } of gaps)
      node.style.marginTop = \`\${Math.floor(gap * scale * 64) / 64}px\`;
    if (column.getBoundingClientRect().bottom <= limit) return true;
    for (const { node } of gaps) node.style.removeProperty("margin-top");
    return false;
  }
  function fill(side) {
    let index = 0;
    let p = page(0, sidebar);
    const parts = sections(side);
    for (let i = 0; i < parts.length; i++) {
      const part = parts[i];
      const column = p[side];
      const occupied = column.childElementCount > 0 || (!index && !sidebar);
      column.append(part);

      const fits = () => column.getBoundingClientRect().bottom <= p.limit;
      if (fits()) continue;
      if (side === "aside" && i === parts.length - 1 && compactSidebar(column, p.limit)) continue;
      const rest = divide(part, fits, p.limit);
      if (rest) parts.splice(i + 1, 0, rest);
      else if (occupied) {
        const partHeight = part.offsetHeight;
        part.remove();
        i--;
        // Keep a short final detail with its entry if both fit on a fresh sheet.
        const prev = column.lastElementChild;
        if (
          i === parts.length - 2 &&
          part.dataset.continue &&
          part.dataset.continue !== "entry" &&
          prev?.matches(".rs-section:has(.rs-entry-head)") &&
          prev.previousElementSibling &&
          prev.offsetHeight + partHeight + parseFloat(getComputedStyle(prev).fontSize) * 3 <
            p.limit -
              p.paper.getBoundingClientRect().top -
              parseFloat(getComputedStyle(p.paper).paddingTop)
        ) {
          prev.remove();
          i--;
        }
      } else continue; // Unsplittable content must make progress, never hide or discard it.
      p = page(++index, side === "aside");
    }
  }
  try {
    if (sidebar) fill("aside");
    fill("main");
    const name = source.querySelector(".rs-name")?.textContent ?? "";
    if (pages.length > 1)
      pages.forEach(({ paper }, i) => {
        const foot = document.createElement("footer");
        foot.className = "rs-foot";
        for (const value of [name, \`\${i + 1} / \${pages.length}\`]) {
          const span = document.createElement("span");
          span.textContent = value;
          foot.append(span);
        }
        paper.append(foot);
      });
    output.replaceChildren(...pages.map(p => p.paper));
    return pages.length;
  } finally {
    stage.remove();
  }
}
`;export{e as default};