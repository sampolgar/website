# Sam Polgar's website

Next.js + [Nextra](https://nextra.site) (MDX, KaTeX math, code highlighting) with a small custom layout.

```sh
pnpm i
pnpm dev     # http://localhost:3000
pnpm build
```

## Where things live

| What             | Where                                                   |
| ---------------- | ------------------------------------------------------- |
| Bio (home page)  | `content/index.mdx`                                     |
| Research posts   | `content/blog/YYYY-MM-DD-slug.md`                       |
| Personal posts   | `content/life/YYYY-MM-DD-slug.md`                       |
| Publications     | `data/publications.js` (shown on /publications and /cv) |
| CV               | `content/cv.mdx`                                        |
| Name, nav, links | `site.config.js`                                        |
| Styles           | `app/globals.css`                                       |
| Images and PDFs  | `public/` (`public/x.pdf` is served at `/x.pdf`)        |

## Writing a post

Create `content/blog/2026-12-07-my-post.md` (or `content/life/...` for a personal post):

```md
---
title: "My post"
date: 2026-12-07
description: "One line for the RSS feed and search results" # optional
draft: true # optional: shows in `pnpm dev`, left out of the live site
---

Text with $inline$ and $$display$$ math.
```

The title comes from the frontmatter, so use `##` for sections (not `#`). Posts with 3+ sections get a contents list automatically.
Math macros such as `\negl` and `\poly` are defined in `next.config.mjs`.

Published posts appear in the RSS feed at `/rss.xml` automatically.
