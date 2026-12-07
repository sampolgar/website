import Link from "next/link";
import { formatDate, getPosts } from "@/lib/posts";

// <PostList folder="blog" />            posts in content/blog
// <PostList limit={5} showSection />    latest posts from everywhere
export async function PostList({ folder, limit, showSection = false }) {
  const posts = (await getPosts(folder)).slice(0, limit);
  if (!posts.length) return <p className="muted">Nothing here yet.</p>;

  return (
    <ul className="post-list">
      {posts.map((post) => (
        <li key={post.route}>
          <Link href={post.route}>{post.title}</Link>
          {showSection && post.section === "life" && <span className="badge">Life</span>}
          {post.draft && <span className="badge">Draft</span>}
          <time dateTime={post.date.toISOString().slice(0, 10)}>
            {formatDate(post.date, { short: true })}
          </time>
        </li>
      ))}
    </ul>
  );
}
