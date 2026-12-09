import Link from "next/link";
import { RICH_TOKEN } from "@/lib/rich";
import { getLanding } from "@/lib/landing";
import { getInsight, INSIGHTS } from "@/lib/insights";

// Internal links only render when the target page exists, so unpublished
// pages never produce 404 links.
const STATIC_PATHS = new Set(["/", "/expertise", "/company"]);
function pageExists(href) {
  const path = href.split("#")[0].split("?")[0];
  if (path === "/insights") return INSIGHTS.length > 0;
  if (STATIC_PATHS.has(path) || path.startsWith("/services/")) return true;
  const insight = path.match(/^\/insights\/([^/]+)$/);
  if (insight) return Boolean(getInsight(insight[1]));
  return Boolean(getLanding(path.slice(1)));
}

const LINK_CLASS =
  "text-[#e6e4e2] underline decoration-white/20 underline-offset-4 hover:text-[#d4c3b3] hover:decoration-[#d4c3b3] transition-colors";

// Renders copy that may contain [links](/path) and **emphasis**.
// Contextual in-text links are the strongest internal links a page can give.
export default function RichText({ text = "" }) {
  const pattern = new RegExp(RICH_TOKEN.source, "g");
  const out = [];
  let last = 0;
  let key = 0;
  let match;

  while ((match = pattern.exec(text))) {
    if (match.index > last) out.push(text.slice(last, match.index));
    const [, linkText, href, bold] = match;
    if (linkText && !/^https?:/.test(href) && !pageExists(href)) {
      out.push(linkText);
    } else if (linkText) {
      out.push(
        /^https?:/.test(href) ? (
          <a key={key++} href={href} target="_blank" rel="noopener noreferrer" className={LINK_CLASS}>
            {linkText}
          </a>
        ) : (
          <Link key={key++} href={href} className={LINK_CLASS}>
            {linkText}
          </Link>
        )
      );
    } else if (bold) {
      out.push(
        <strong key={key++} className="font-normal text-[#e6e4e2]">
          {bold}
        </strong>
      );
    }
    last = pattern.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}
