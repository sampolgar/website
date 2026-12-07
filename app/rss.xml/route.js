import { getPosts } from "@/lib/posts";
import { site } from "@/site.config";

// RSS feed of every published post (research and life), newest first.
export async function GET(request) {
  const base = site.url || new URL(request.url).origin;
  const posts = (await getPosts()).filter((p) => !p.draft);

  const items = posts
    .map(
      (p) => `    <item>
      <title>${escape(p.title)}</title>
      <link>${base}${p.route}</link>
      <guid>${base}${p.route}</guid>
      <pubDate>${p.date.toUTCString()}</pubDate>
      <category>${p.section === "life" ? "Life" : "Research"}</category>${
        p.description ? `\n      <description>${escape(p.description)}</description>` : ""
      }
    </item>`
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escape(site.name)}</title>
    <link>${base}</link>
    <description>${escape(site.description)}</description>
    <language>en</language>
    <atom:link href="${base}/rss.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}

const escape = (s = "") =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" })[c]);
