// Minimal inline markup for page copy:
//   [anchor text](/path)  -> link (internal or external)
//   **text**              -> emphasis
// Parsed into elements by components/landing/RichText.jsx; stripped to plain
// text here for meta tags, schema and word counts.

export const RICH_TOKEN = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*/g;

export function stripRich(text = "") {
  return text.replace(RICH_TOKEN, (_, linkText, _href, bold) => linkText || bold || "");
}

export function countWords(text = "") {
  const plain = stripRich(text).trim();
  return plain ? plain.split(/\s+/).length : 0;
}
