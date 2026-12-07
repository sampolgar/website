"use client";

import { useState } from "react";
import { site } from "@/site.config";

// "Subscribe via RSS" line with the feed address and a copy button.
export function FeedLink() {
  const url = `${site.url}/rss.xml`;
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copy the feed address:", url);
    }
  }

  return (
    <div className="feed">
      <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
        <circle cx="3" cy="13" r="2" fill="currentColor" />
        <path d="M1 7a8 8 0 0 1 8 8M1 2a13 13 0 0 1 13 13" fill="none" stroke="currentColor" strokeWidth="2" />
      </svg>
      <span>Subscribe via RSS</span>
      <a href="/rss.xml" className="feed-url">
        {url.replace(/^https?:\/\//, "")}
      </a>
      <button type="button" onClick={copy} aria-live="polite">
        {copied ? "Copied" : "Copy"}
      </button>
    </div>
  );
}
