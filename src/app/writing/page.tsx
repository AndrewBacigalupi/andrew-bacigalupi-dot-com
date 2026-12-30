import type { Metadata } from "next";
import Link from "next/link";
import { formatDate, getAllPosts } from "@/lib/writing";

export const metadata: Metadata = { title: "Writing" };

export default function WritingPage() {
  const posts = getAllPosts(); // newest first

  return (
    <div
      className="flex flex-col items-center w-full min-h-screen text-foreground"
      style={{ fontFamily: "Georgia, serif" }}
    >
      <main className="max-w-4xl w-full px-4 pt-16">
        <Link
          href="/"
          className="text-muted-foreground hover:text-foreground mb-8 inline-block text-sm"
        >
          ← Back to home
        </Link>

        <div className="space-y-8">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/writing/${post.slug}`}
              className="block border-b border-border pb-8"
            >
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
                <h2 className="text-3xl font-bold tracking-tight flex-1">{post.title}</h2>
                <time
                  dateTime={post.date}
                  className="text-sm text-muted-foreground font-normal whitespace-nowrap flex-shrink-0"
                >
                  {formatDate(post.date)}
                </time>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
