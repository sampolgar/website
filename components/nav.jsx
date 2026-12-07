"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// Blog posts live under /blog and /life; both count as "Blog".
const sectionOf = (path) => (path.startsWith("/life") ? "/blog" : "/" + (path.split("/")[1] || ""));

export function Nav({ items }) {
  const current = sectionOf(usePathname());
  return (
    <nav className="site-nav">
      {items.map(({ label, href }) => (
        <Link key={href} href={href} aria-current={current === href ? "page" : undefined}>
          {label}
        </Link>
      ))}
    </nav>
  );
}
