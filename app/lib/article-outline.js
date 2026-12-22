function headingText(html) {
  return html
    .replace(/<[^>]*>/g, "")
    .replace(/&#(x[0-9a-f]+|\d+);/gi, (_, value) => {
      const codePoint = value[0].toLowerCase() === "x"
        ? Number.parseInt(value.slice(1), 16)
        : Number.parseInt(value, 10);
      return codePoint > 0 && codePoint <= 0x10ffff ? String.fromCodePoint(codePoint) : "";
    })
    .replace(/&(?:amp|lt|gt|quot|apos|nbsp);/gi, (entity) => ({
      "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": '"', "&apos;": "'", "&nbsp;": " ",
    })[entity.toLowerCase()] ?? entity)
    .trim();
}

export function addArticleOutline(html) {
  const headings = [];
  const seen = new Map();
  const contentHtml = html.replace(/<(h[23])([^>]*)>([\s\S]*?)<\/\1>/gi, (match, tag, attributes, inner) => {
    const text = headingText(inner);
    if (!text) return match;
    const base = text.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "section";
    const count = (seen.get(base) ?? 0) + 1;
    seen.set(base, count);
    const id = count === 1 ? base : `${base}-${count}`;
    headings.push({ id, text, level: Number(tag[1]) });
    return `<${tag}${attributes.replace(/\s+id\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/i, "")} id="${id}">${inner}</${tag}>`;
  });
  return { contentHtml, headings };
}
