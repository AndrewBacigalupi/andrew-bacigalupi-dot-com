import type { Metadata } from "next";
import Link from "next/link";
import { formatDate, getAllPosts } from "@/lib/writing";

export const metadata: Metadata = { title: "Writing" };

export default function WritingPage() {
  const posts = getAllPosts(); // newest first

  return (
    <div
      className="flex flex-col items-center w-full min-h-screen text-gray-900 dark:text-gray-100"
      style={{ fontFamily: "Georgia, serif" }}
    >
      <main className="max-w-4xl w-full px-4 pt-16">
        <Link
          href="/"
          className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100 mb-8 inline-block text-sm"
        >
          ← Back to home
        </Link>

        <div className="space-y-8">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/writing/${post.slug}`}
              className="block border-b border-gray-300 dark:border-gray-700 pb-8 hover:opacity-80 transition-opacity"
            >
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
                <h2 className="text-3xl font-bold tracking-tight flex-1">{post.title}</h2>
                <time
                  dateTime={post.date}
                  className="text-sm text-gray-600 dark:text-gray-400 font-normal whitespace-nowrap flex-shrink-0"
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
