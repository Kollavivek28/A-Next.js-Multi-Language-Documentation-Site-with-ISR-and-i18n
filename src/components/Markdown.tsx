import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import CodeBlock from "./CodeBlock";
import { slugify } from "@/lib/slug";

type MarkdownProps = {
  content: string;
};

export default function Markdown({ content }: MarkdownProps) {
  const components: Components = {
    code(props) {
      const { inline, className, children } = props as {
        inline?: boolean;
        className?: string;
        children: React.ReactNode;
      };
      return (
        <CodeBlock inline={inline} className={className}>
          {children}
        </CodeBlock>
      );
    },
    h1({ children }) {
      const text = String(children);
      return (
        <h1
          id={slugify(text)}
          className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-white"
        >
          {children}
        </h1>
      );
    },
    h2({ children }) {
      const text = String(children);
      return (
        <h2
          id={slugify(text)}
          className="mt-8 text-2xl font-semibold text-zinc-900 dark:text-white"
        >
          {children}
        </h2>
      );
    },
    h3({ children }) {
      const text = String(children);
      return (
        <h3
          id={slugify(text)}
          className="mt-6 text-xl font-semibold text-zinc-900 dark:text-white"
        >
          {children}
        </h3>
      );
    },
    p({ children }) {
      return <p className="text-base leading-7">{children}</p>;
    },
    ul({ children }) {
      return <ul className="list-disc pl-6">{children}</ul>;
    },
    ol({ children }) {
      return <ol className="list-decimal pl-6">{children}</ol>;
    },
  };

  return (
    <div className="space-y-4 text-base leading-7 text-zinc-700 dark:text-zinc-200">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={components}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
