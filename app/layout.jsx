import { Source_Serif_4 } from "next/font/google";
import Link from "next/link";
import "katex/dist/katex.min.css";
import "./globals.css";
import { Nav } from "@/components/nav";
import { site } from "@/site.config";

const serif = Source_Serif_4({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-serif",
});

export const metadata = {
  title: { default: site.name, template: `%s · ${site.name}` },
  description: site.description,
  icons: { icon: "/images/general/logo.svg" },
  ...(site.url && { metadataBase: new URL(site.url) }),
  alternates: { types: { "application/rss+xml": [{ url: "/rss.xml", title: site.name }] } },
};

export default function RootLayout({ children }) {
  const { github, scholar, email, rss } = site.links;
  return (
    <html lang="en" className={serif.variable}>
      <body>
        <div className="container">
          <header className="site-header">
            <Link href="/" className="site-name">
              {site.name}
            </Link>
            <Nav items={site.nav} />
          </header>

          <main>{children}</main>

          <footer className="site-footer">
            <span>
              © {new Date().getFullYear()} {site.name}
            </span>
            <span className="footer-links">
              {email && <a href={`mailto:${email}`}>Email</a>}
              {scholar && <a href={scholar}>Scholar</a>}
              {github && <a href={github}>GitHub</a>}
              {rss && <a href={rss}>RSS</a>}
            </span>
          </footer>
        </div>
      </body>
    </html>
  );
}
