import { publications } from "@/data/publications";

export function Publications() {
  return (
    <ol className="pubs">
      {publications.map((pub) => (
        <li key={pub.title}>
          <span className="pub-title">{pub.title}</span>
          <span className="pub-authors">{pub.authors.join(", ")}</span>
          <span className="pub-venue">
            {pub.venue}, {pub.year}
            {pub.note && <> · {pub.note}</>}
          </span>
          {pub.links && (
            <span className="pub-links">
              {Object.entries(pub.links).map(([label, href]) => (
                <a key={label} href={href}>
                  {label}
                </a>
              ))}
            </span>
          )}
        </li>
      ))}
    </ol>
  );
}
