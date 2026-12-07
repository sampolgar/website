import { generateStaticParamsFor, importPage } from "nextra/pages";
import { useMDXComponents as getMDXComponents } from "@/mdx-components";
import { getAllPages, isHidden } from "@/lib/posts";
import { site } from "@/site.config";

const allParams = generateStaticParamsFor("mdxPath");

// Build every page in content/ except drafts; anything else is a 404.
export async function generateStaticParams() {
  const hidden = new Set(
    (await getAllPages()).filter((p) => isHidden(p.frontMatter)).map((p) => p.route)
  );
  const params = await allParams();
  return params.filter(({ mdxPath = [] }) => !hidden.has("/" + mdxPath.join("/")));
}
export const dynamicParams = false;

export async function generateMetadata(props) {
  const { mdxPath } = await props.params;
  const { metadata } = await importPage(mdxPath);
  const isHome = !mdxPath?.length || mdxPath.join("") === "";
  return {
    title: isHome ? { absolute: site.name } : metadata.title,
    description: metadata.description || site.description,
    ...(metadata.draft && { robots: { index: false } }),
  };
}

const Wrapper = getMDXComponents().wrapper;

export default async function Page(props) {
  const params = await props.params;
  const { default: MDXContent, toc, metadata } = await importPage(params.mdxPath);
  return (
    <Wrapper toc={toc} metadata={metadata}>
      <MDXContent {...props} params={params} />
    </Wrapper>
  );
}
