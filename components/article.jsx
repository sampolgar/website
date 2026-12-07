import Link from "next/link";
import { formatDate } from "@/lib/posts";
//
// Wraps every page in content/.
//  - home page: just the content
//  - posts (anything with a `date`): back link, title, date, contents
//  - other pages (Blog, Publications, CV): title + content
export function Article({ toc = [], metadata = {}, children }) {
  if (metadata.filePath === "content/index.mdx") {
    return <div className="prose">{children}</div>;
  }

  if (!metadata.date) {
    return (
      <div className="prose">
        <h1>{metadata.title}</h1>
        {children}
      </div>
    );
  }

  const back = metadata.filePath?.startsWith("content/life/")
    ? "/blog#life"
    : "/blog";
  // Contents list: top-level sections only, so it stays short.
  const topDepth = Math.min(...toc.map((h) => h.depth));
  const headings = toc.filter((h) => h.depth === topDepth);

  return (
    <article className="prose">
      <header className="post-header">
        <Link href={back} className="back">
          ← Blog
        </Link>
        <h1>{metadata.title}</h1>
        <p className="post-meta">
          <time dateTime={new Date(metadata.date).toISOString().slice(0, 10)}>
            {formatDate(metadata.date)}
          </time>
          {metadata.draft && <span className="badge">Draft</span>}
        </p>
      </header>

      {headings.length >= 3 && (
        <nav className="toc" aria-label="Contents">
          <p className="toc-label">Contents</p>
          <ul>
            {headings.map((h) => (
              <li key={h.id}>
                <a href={`#${h.id}`}>{h.value}</a>
              </li>
            ))}
          </ul>
        </nav>
      )}

      {children}

      <footer className="post-footer">
        <Link href={back}>← All posts</Link>
      </footer>
    </article>
  );
}
