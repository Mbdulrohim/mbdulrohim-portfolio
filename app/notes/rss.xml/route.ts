import { notes } from "@/lib/notes";
import { siteConfig } from "@/lib/site-config";

export const dynamic = "force-static";

const xmlText = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function GET() {
  const items = [...notes].sort((a, b) => b.published.localeCompare(a.published)).map((note) => {
    const url = `${siteConfig.url}/notes/${note.slug}`;
    return `<item><title>${xmlText(note.title)}</title><link>${url}</link><guid isPermaLink="true">${url}</guid><description>${xmlText(note.description ?? note.summary)}</description><pubDate>${new Date(note.published).toUTCString()}</pubDate></item>`;
  }).join("");
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel><title>Abdulrohim M. — Application Notes</title><link>${siteConfig.url}/notes</link><description>Engineering notes on commerce, operations and web publishing.</description>${items}</channel></rss>`;
  return new Response(body, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
