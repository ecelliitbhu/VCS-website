import type { LessonBlock } from "./lesson-types";

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const renderTextWithLinks = (value: string) => {
  const urlPattern = /(?:https?:\/\/|www\.)[^\s<>"']+/gi;
  let html = "";
  let textStart = 0;

  for (const match of value.matchAll(urlPattern)) {
    const rawUrl = match[0];
    const punctuation = rawUrl.match(/[.,!?;:)\]]+$/)?.[0] ?? "";
    const url = rawUrl.slice(0, rawUrl.length - punctuation.length);
    const index = match.index ?? 0;

    if (!url) continue;

    const href = /^www\./i.test(url) ? `https://${url}` : url;
    html +=
      escapeHtml(value.slice(textStart, index)) +
      `<a href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(url)}</a>` +
      escapeHtml(punctuation);
    textStart = index + rawUrl.length;
  }

  return html + escapeHtml(value.slice(textStart));
};

const assignmentPattern =
  /^(?:((?:Day|Module)\s+\d+\s+Assignment)\s*:?\s*(.*)|(Assignment)|(The assignment)|Topic\s+\d+:\s*(Assignment Briefing.*))$/i;

const isAssignmentBreak = (text: string) =>
  /^(?:Quick Recap|Sources?|Appendix\b|References$|Ref Source Link$|Learning pathway|Key takeaways|Assessment rubric|SOURCES LINK|Final Demo Day task)/i.test(
    text
  );

const renderTable = (block: Extract<LessonBlock, { type: "table" }>) => {
  const headers = block.headers
    .map((cell) => `<th>${renderTextWithLinks(cell)}</th>`)
    .join("");
  const rows = block.rows
    .map(
      (row) =>
        `<tr>${row
          .map((cell) => `<td>${renderTextWithLinks(cell)}</td>`)
          .join("")}</tr>`
    )
    .join("");

  return `<div class="lesson-table-wrap"><table class="lesson-table"><thead><tr>${headers}</tr></thead><tbody>${rows}</tbody></table></div>`;
};

const isListSubheading = (text: string, ordered: boolean) => {
  const value = text.trim();
  return (
    !ordered &&
    value.endsWith(":") &&
    value.length <= 80 &&
    !/[.!?]/.test(value.slice(0, -1))
  );
};

const renderList = (block: Extract<LessonBlock, { type: "list" }>) => {
  const tag = block.ordered ? "ol" : "ul";
  const depth = Math.min(block.depth ?? 0, 4);
  const start =
    block.ordered && block.start && block.start !== 1
      ? ` start="${block.start}"`
      : "";

  return `<${tag} class="lesson-list lesson-list--depth-${depth}"${start}>${block.items
    .map((item) => {
      const subheading = isListSubheading(item.text, Boolean(block.ordered));
      return `<li${subheading ? ' class="lesson-list__subheading"' : ""}>${renderTextWithLinks(item.text)}</li>`;
    })
    .join("")}</${tag}>`;
};

export const renderFullLesson = (_day: string, blocks: LessonBlock[]) => {
  let inAssignment = false;
  let assignmentKey = "module";
  const content: string[] = [];

  // Closes the assignment box with a slot where the page puts its Submit button.
  const closeAssignment = () => {
    if (!inAssignment) return;
    content.push(
      `<p class="lesson-assignment__submit-slot" data-key="${assignmentKey}"></p></section>`
    );
    inAssignment = false;
  };

  const openAssignment = (
    label: string,
    title: string,
    key: string,
    advanced: boolean
  ) => {
    closeAssignment();
    const displayLabel = advanced ? `${label} — Advanced` : label;
    const assignmentAttr = /^Day\s+\d+/i.test(label)
      ? ""
      : ` data-module-assignment="${advanced ? "advanced" : "module"}"`;
    content.push(
      `<section class="lesson-assignment"${assignmentAttr}><p class="lesson-assignment__label">${escapeHtml(displayLabel)}</p>` +
        (title ? `<h4>${escapeHtml(title)}</h4>` : "")
    );
    inAssignment = true;
    assignmentKey = key;
  };

  for (const block of blocks) {
    if (block.type === "heading" || block.type === "paragraph") {
      const cleaned = block.text.trim().replace(/^\u{1F4DD}\s*/u, "");

      // Module 4 has no "Assignment" heading: its assignment is the
      // "Final deliverable" line at the top of the module.
      const finalDeliverable = cleaned.match(
        /^Final deliverable\s*[—–-]\s*(Demo Day Analyst Pack)\s*:?\s*(.*)$/i
      );
      if (finalDeliverable) {
        closeAssignment();
        content.push(
          `<section class="lesson-assignment lesson-assignment--summary" data-module-assignment="module"><p class="lesson-assignment__label">Module Assignment</p><h4>${escapeHtml(finalDeliverable[1])}</h4>` +
            (finalDeliverable[2]
              ? `<p>${renderTextWithLinks(finalDeliverable[2])}</p>`
              : "") +
            `<p class="lesson-assignment__submit-slot" data-key="module"></p></section>`
        );
        continue;
      }

      const assignmentMatch = cleaned.match(assignmentPattern);
      if (assignmentMatch) {
        const label = assignmentMatch[1] ?? "Assignment";
        const title = assignmentMatch[1]
          ? assignmentMatch[2]
          : (assignmentMatch[5] ?? "");
        const genericLabel =
          !assignmentMatch[1] &&
          !assignmentMatch[5] &&
          /^(?:Assignment|The assignment)$/i.test(cleaned);

        // "The assignment" is a label inside an assignment section, not a
        // second assignment. Keep it inside the current box.
        if (inAssignment && genericLabel) {
          content.push(`<h4>${escapeHtml(cleaned)}</h4>`);
          continue;
        }

        const advanced = /advanced/i.test(`${label} ${title}`);
        const key = /^Day\s+\d+/i.test(label)
          ? `day-${label.match(/\d+/)![0]}`
          : advanced
            ? "module-advanced"
            : "module";
        openAssignment(label, title, key, advanced);
        continue;
      }

      if (inAssignment && isAssignmentBreak(cleaned)) {
        closeAssignment();
      }

      if (block.type === "heading") {
        content.push(`<h4>${escapeHtml(cleaned)}</h4>`);
      } else {
        content.push(`<p>${renderTextWithLinks(cleaned)}</p>`);
      }
      continue;
    }

    if (block.type === "list") {
      content.push(renderList(block));
      continue;
    }

    if (block.type === "table") {
      content.push(renderTable(block));
    }
  }

  closeAssignment();

  return `<div class="lesson-material">${content.join("")}</div>`;
};
