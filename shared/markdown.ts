function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char] ?? char);
}

function inline(value: string, base: string): string {
  const escaped = escapeHtml(value);
  return escaped
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_match, label: string, href: string) => {
      const url = href.startsWith("/") ? `${base}${href.replace(/^\//, "").replace(/\/$/, "")}/` : href;
      const external = /^https?:/i.test(url);
      const rel = external ? ' target="_blank" rel="noreferrer"' : "";
      return `<a href="${url}"${rel}>${label}</a>`;
    })
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[^*])\*([^*]+)\*/g, "$1<em>$2</em>");
}

/** A small Markdown subset: headings, paragraphs, lists, quotes, tables and links. */
export function renderMarkdown(source: string, base = "/stratosfear-site/"): string {
  const root = base.endsWith("/") ? base : `${base}/`;
  const lines = source.replace(/\r\n/g, "\n").split("\n");
  const html: string[] = [];
  let i = 0;
  const para: string[] = [];
  function flush() {
    if (!para.length) return;
    html.push(`<p>${inline(para.join(" "), root)}</p>`);
    para.length = 0;
  }
  while (i < lines.length) {
    const line = lines[i] ?? "";
    if (!line.trim() || line.trim() === "<!--" || line.trim().startsWith("<!--")) {
      flush();
      if (line.trim().startsWith("<!--")) {
        while (i < lines.length && !lines[i]?.includes("-->")) i += 1;
      }
      i += 1;
      continue;
    }
    const heading = /^(#{1,3})\s+(.+)$/.exec(line);
    if (heading) {
      flush();
      const level = heading[1]?.length ?? 1;
      html.push(`<h${level}>${inline(heading[2] ?? "", root)}</h${level}>`);
      i += 1;
      continue;
    }
    if (line.startsWith("> ")) {
      flush();
      const quote: string[] = [];
      while (i < lines.length && (lines[i]?.startsWith("> ") || lines[i]?.trim() === ">")) {
        quote.push((lines[i] ?? "").replace(/^>\s?/, ""));
        i += 1;
      }
      html.push(`<blockquote>${inline(quote.join(" "), root)}</blockquote>`);
      continue;
    }
    if (/^\|/.test(line) && /^\|/.test(lines[i + 1] ?? "")) {
      flush();
      const rows: string[][] = [];
      while (i < lines.length && /^\|/.test(lines[i] ?? "")) {
        const cells = (lines[i] ?? "")
          .split("|")
          .slice(1, -1)
          .map((cell) => cell.trim());
        if (!cells.every((cell) => /^:?-+:?$/.test(cell))) rows.push(cells);
        i += 1;
      }
      const head = rows[0] ?? [];
      const body = rows.slice(1);
      html.push(
        `<table><thead><tr>${head.map((cell) => `<th>${inline(cell, root)}</th>`).join("")}</tr></thead><tbody>${body
          .map((row) => `<tr>${row.map((cell) => `<td>${inline(cell, root)}</td>`).join("")}</tr>`)
          .join("")}</tbody></table>`,
      );
      continue;
    }
    if (/^[-*] /.test(line)) {
      flush();
      const items: string[] = [];
      while (i < lines.length && /^[-*] /.test(lines[i] ?? "")) {
        items.push(`<li>${inline((lines[i] ?? "").replace(/^[-*] /, ""), root)}</li>`);
        i += 1;
      }
      html.push(`<ul>${items.join("")}</ul>`);
      continue;
    }
    para.push(line.trim());
    i += 1;
  }
  flush();
  return html.join("\n");
}
