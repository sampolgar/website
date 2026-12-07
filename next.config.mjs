import nextra from "nextra";

const withNextra = nextra({
  search: false,
  defaultShowCopyCode: false,
  latex: {
    renderer: "katex",
    options: {
      // Custom LaTeX macros available in every post.
      macros: {
        "\\negl": "\\mathsf{negl}",
        "\\poly": "\\mathsf{poly}",
        "\\PPT": "\\mathsf{PPT}",
        "\\Adv": "\\mathsf{Adv}",
        "\\PRF": "\\mathsf{PRF}",
        "\\Func": "\\mathsf{Func}",
      },
    },
  },
});

export default withNextra({
  // Old URLs that moved, so existing links keep working.
  async redirects() {
    return [
      { source: "/blog/page", destination: "/blog", permanent: true },
      { source: "/blog/2025_12_08_odedswriting", destination: "/blog/2025-12-08-odedswriting", permanent: true },
      { source: "/blog/20260-03-02-howto-talk", destination: "/blog/2026-03-02-howto-talk", permanent: true },
      { source: "/life", destination: "/blog#life", permanent: false },
      { source: "/running/:path*", destination: "/blog", permanent: false },
    ];
  },
});
