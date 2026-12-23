import fs from "node:fs";
import path from "node:path";
import { cache } from "react";

/**
 * Every post is a Markdown file in /content/writing. The filename (minus .md)
 * is the URL slug, and each file starts with a frontmatter block:
 *
 *   ---
 *   title: "My Post Title"
 *   date: 2026-12-14
 *   ---
 */
const WRITING_DIR = path.join(process.cwd(), "content", "writing");

export interface PostMeta {
  slug: string;
  title: string;
  /** ISO date, YYYY-MM-DD */
  date: string;
}

export interface Post extends PostMeta {
  content: string;
}

function parseFrontmatter(file: string, raw: string) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) throw new Error(`${file}: missing frontmatter block`);

  const data: Record<string, string> = {};
  for (const line of match[1].split(/\r?\n/)) {
    const idx = line.indexOf(":");
    if (idx === -1 || !line.trim()) continue;
    const key = line.slice(0, idx).trim();
    let value = line.slice(idx + 1).trim();
    if (value.startsWith('"')) value = JSON.parse(value);
    else if (value.startsWith("'")) value = value.slice(1, -1);
    data[key] = value;
  }

  if (!data.title) throw new Error(`${file}: frontmatter needs a "title"`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(data.date ?? "")) {
    throw new Error(`${file}: frontmatter "date" must be YYYY-MM-DD`);
  }
  return { title: data.title, date: data.date, content: match[2] };
}

export const getAllPosts = cache((): Post[] => {
  return fs
    .readdirSync(WRITING_DIR)
    .filter((f) => f.endsWith(".md"))
    .map((file) => {
      const raw = fs.readFileSync(path.join(WRITING_DIR, file), "utf-8");
      return { slug: file.replace(/\.md$/, ""), ...parseFrontmatter(file, raw) };
    })
    .sort((a, b) => b.date.localeCompare(a.date));
});

export function getPost(slug: string): Post | undefined {
  return getAllPosts().find((p) => p.slug === slug);
}

/** Formats a YYYY-MM-DD date identically on every machine (no timezone drift). */
export function formatDate(date: string): string {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
