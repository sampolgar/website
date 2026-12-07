import Image from "next/image";
import Link from "next/link";
import { site } from "@/site.config";

// Photo, name and links at the top of the home page.
export function Profile() {
  const { email, scholar, github, cvPdf } = site.links;
  const links = [
    { label: "CV", href: cvPdf || "/cv" },
    email && { label: "Email", href: `mailto:${email}` },
    scholar && { label: "Google Scholar", href: scholar },
    github && { label: "GitHub", href: github },
  ].filter(Boolean);

  return (
    <div className="profile">
      <Image
        src={site.photo}
        alt={site.name}
        width={240}
        height={360}
        priority
        className="profile-photo"
      />
      <div>
        <h1>{site.name}</h1>
        <p className="tagline">{site.tagline}</p>
        <p className="profile-links">
          {links.map(({ label, href }) => (
            <Link key={label} href={href}>
              {label}
            </Link>
          ))}
        </p>
      </div>
    </div>
  );
}
