// Everything about the site that isn't a page lives here.

export const site = {
  name: "Sam Polgar",
  // The live address, e.g. "https://example.com" (no trailing slash). Used for
  // absolute links in the RSS feed; if empty, the address of each request is used.
  url: "https://sampolgar.com",
  tagline: "PhD student in theoretical computer science, University of Sydney",
  description:
    "Sam Polgar is a PhD student at the University of Sydney working on verifying statistical properties of data and ML training, using cryptography, learning theory and quantum computing.",
  photo: "/images/general/main-opt.jpeg",

  // Header navigation.
  nav: [
    { label: "Blog", href: "/blog" },
    { label: "Publications", href: "/publications" },
    { label: "CV", href: "/cv" },
  ],

  // Links shown under your name on the home page and in the footer.
  // Leave a value empty ("") to hide it.
  links: {
    email: "", // e.g. "you@example.com"
    scholar: "", // Google Scholar profile URL
    github: "https://github.com/sampolgar",
    cvPdf: "", // e.g. "/cv.pdf" after adding public/cv.pdf
    rss: "/rss.xml",
  },
};
