import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MarkdownPost } from "@/components/markdown-post";
import { formatDate, getAllPosts, getPost } from "@/lib/writing";

// Only the .md files in /content/writing exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  return post ? { title: post.title } : {};
}

export default async function WritingPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <div
      className="flex flex-col items-center w-full min-h-screen text-gray-900 dark:text-gray-100"
      style={{ fontFamily: "Georgia, serif" }}
    >
      <main className="max-w-3xl w-full px-4 pt-16 pb-24">
        <Link
          href="/writing"
          className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100 mb-8 inline-block text-sm"
        >
          ← Back to writing
        </Link>

        <header className="mb-12 border-b border-gray-300 dark:border-gray-700 pb-6">
          <h1 className="text-4xl sm:text-5xl font-bold mt-4 mb-4 tracking-tight leading-tight">
            {post.title}
          </h1>
          <time dateTime={post.date} className="text-sm text-gray-600 dark:text-gray-400">
            {formatDate(post.date)}
          </time>
        </header>

        <article>
          <MarkdownPost content={post.content} />
        </article>
      </main>
    </div>
  );
}
