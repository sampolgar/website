import { getPageMap } from "nextra/page-map";

const isProd = process.env.NODE_ENV === "production";

// Every page in content/, flattened: [{ route, frontMatter }]
export async function getAllPages() {
  const pages = [];
  const walk = (items) => {
    for (const item of items) {
      if (item.children) walk(item.children);
      else if (item.route && item.frontMatter) pages.push(item);
    }
  };
  walk(await getPageMap());
  return pages;
}

// Drafts (`draft: true` in frontmatter) show up in `pnpm dev` but are
// left out of the production build entirely.
export const isHidden = (frontMatter = {}) => isProd && Boolean(frontMatter.draft);

// Dated posts inside content/<folder>/, newest first.
export async function getPosts(folder) {
  const pages = await getAllPages();
  return pages
    .filter((p) => (folder ? p.route.startsWith(`/${folder}/`) : true))
    .filter((p) => p.frontMatter.date && !isHidden(p.frontMatter))
    .map((p) => ({
      route: p.route,
      title: p.frontMatter.title,
      description: p.frontMatter.description,
      date: new Date(p.frontMatter.date),
      draft: Boolean(p.frontMatter.draft),
      section: p.route.split("/")[1],
    }))
    .sort((a, b) => b.date - a.date);
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// "19 November 2025", or "Nov 2025" when short.
export function formatDate(date, { short = false } = {}) {
  const d = new Date(date);
  if (short) return `${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
  return d.toLocaleDateString("en-AU", { timeZone: "UTC", day: "numeric", month: "long", year: "numeric" });
}
