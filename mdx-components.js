import Image from "next/image";
import Link from "next/link";
import { Article } from "@/components/article";
import { CV } from "@/components/cv";
import { FeedLink } from "@/components/feed-link";
import { PostList } from "@/components/post-list";
import { Profile } from "@/components/profile";
import { Publications } from "@/components/publications";

// Components available in every .mdx file without importing them.
const components = {
  wrapper: Article,
  // Site pages use client-side navigation; files (PDFs) and external sites are plain links.
  a: ({ href = "", ...props }) =>
    /^[/#]/.test(href) && !/\.\w+(#.*)?$/.test(href) ? <Link href={href} {...props} /> : <a href={href} {...props} />,
  // Markdown images (![alt](./pic.png)) are imported by Nextra and arrive as objects.
  img: (props) => (typeof props.src === "object" ? <Image {...props} /> : <img {...props} />),
  CV,
  FeedLink,
  PostList,
  Profile,
  Publications,
};

export function useMDXComponents(overrides) {
  return { ...components, ...overrides };
}
