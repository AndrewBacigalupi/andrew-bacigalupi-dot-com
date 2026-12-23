import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import "katex/dist/katex.min.css";

const components: Components = {
  h2: ({ node, ...props }) => (
    <h2 className="text-3xl font-bold mt-14 mb-4 tracking-tight" {...props} />
  ),
  h3: ({ node, ...props }) => (
    <h3 className="text-2xl font-bold mt-10 mb-3 tracking-tight" {...props} />
  ),
  p: ({ node, children }) => {
    // An image on its own line is wrapped in a <p>; drop the wrapper so the
    // <figure> below isn't nested inside a <p> (invalid HTML → hydration errors).
    const onlyImage =
      node?.children?.length === 1 &&
      node.children[0].type === "element" &&
      node.children[0].tagName === "img";
    if (onlyImage) return <>{children}</>;
    return <p className="mb-6 last:mb-0 text-lg leading-relaxed">{children}</p>;
  },
  img: ({ src, alt }) => (
    <figure className="my-10">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={typeof src === "string" ? src : undefined} alt={alt ?? ""} className="w-full h-auto" />
    </figure>
  ),
  ul: ({ node, ...props }) => <ul className="list-disc pl-6 mb-6 space-y-2" {...props} />,
  ol: ({ node, ...props }) => <ol className="list-decimal pl-6 mb-6 space-y-2" {...props} />,
  li: ({ node, ...props }) => <li className="text-lg leading-relaxed" {...props} />,
  a: ({ node, ...props }) => (
    <a className="text-blue-600 dark:text-blue-400 hover:underline" {...props} />
  ),
  blockquote: ({ node, ...props }) => (
    <blockquote
      className="border-l-4 border-gray-300 dark:border-gray-700 pl-4 italic my-6 text-gray-700 dark:text-gray-300"
      {...props}
    />
  ),
  hr: () => <hr className="my-10 border-gray-300 dark:border-gray-700" />,
  pre: ({ node, ...props }) => (
    <pre className="bg-gray-100 dark:bg-gray-800 rounded p-4 my-6 overflow-x-auto text-sm" {...props} />
  ),
  code: ({ node, className, ...props }) => (
    <code className={className ?? "bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono"} {...props} />
  ),
  table: ({ node, ...props }) => (
    <div className="overflow-x-auto my-8">
      <table className="w-full text-base border-collapse" {...props} />
    </div>
  ),
  th: ({ node, ...props }) => (
    <th className="border-b-2 border-gray-900 dark:border-gray-100 py-2 px-3 text-left font-bold" {...props} />
  ),
  td: ({ node, ...props }) => (
    <td className="border-b border-gray-300 dark:border-gray-700 py-2 px-3" {...props} />
  ),
};

export function MarkdownPost({ content }: { content: string }) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm, remarkMath]}
      rehypePlugins={[rehypeKatex]}
      components={components}
    >
      {content}
    </ReactMarkdown>
  );
}
