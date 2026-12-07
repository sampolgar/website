import Link from "next/link";

export const metadata = { title: "Not found" };

export default function NotFound() {
  return (
    <div className="prose">
      <h1>Page not found</h1>
      <p>
        That page doesn't exist, or it moved. Try the <Link href="/blog">blog</Link> or go{" "}
        <Link href="/">home</Link>.
      </p>
    </div>
  );
}
