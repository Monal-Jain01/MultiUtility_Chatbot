"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { CodeBlock } from "./code-block";
import type { Components } from "react-markdown";

interface MarkdownRendererProps {
    content: string;
}

export function MarkdownRenderer({ content }: MarkdownRendererProps) {
    const components: Partial<Components> = {
        code(props) {
            const { className, children } = props;
            const match = /language-(\w+)/.exec(className || "");
            const isInline = !match;

            if (isInline) {
                return (
                    <code className="rounded-md bg-muted px-1.5 py-0.5 text-sm font-mono text-violet">
                        {children}
                    </code>
                );
            }

            return (
                <CodeBlock
                    language={match ? match[1] : ""}
                    value={String(children).replace(/\n$/, "")}
                />
            );
        },
        p({ children }) {
            return <p className="mb-3 leading-7 last:mb-0">{children}</p>;
        },
        ul({ children }) {
            return <ul className="mb-3 ml-4 list-disc space-y-1.5">{children}</ul>;
        },
        ol({ children }) {
            return <ol className="mb-3 ml-4 list-decimal space-y-1.5">{children}</ol>;
        },
        li({ children }) {
            return <li className="leading-7">{children}</li>;
        },
        h1({ children }) {
            return (
                <h1 className="mb-3 mt-6 text-2xl font-bold first:mt-0">{children}</h1>
            );
        },
        h2({ children }) {
            return (
                <h2 className="mb-2 mt-5 text-xl font-semibold first:mt-0">{children}</h2>
            );
        },
        h3({ children }) {
            return (
                <h3 className="mb-2 mt-4 text-lg font-semibold first:mt-0">{children}</h3>
            );
        },
        blockquote({ children }) {
            return (
                <blockquote className="mb-3 border-l-3 border-violet pl-4 italic text-muted-foreground">
                    {children}
                </blockquote>
            );
        },
        a({ href, children }) {
            return (
                <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-violet underline decoration-violet/30 underline-offset-2 hover:decoration-violet transition-colors"
                >
                    {children}
                </a>
            );
        },
        table({ children }) {
            return (
                <div className="mb-3 overflow-x-auto rounded-lg border border-border">
                    <table className="w-full text-sm">{children}</table>
                </div>
            );
        },
        th({ children }) {
            return (
                <th className="border-b border-border bg-muted px-4 py-2 text-left font-medium">
                    {children}
                </th>
            );
        },
        td({ children }) {
            return (
                <td className="border-b border-border/50 px-4 py-2">{children}</td>
            );
        },
        hr() {
            return <hr className="my-6 border-border" />;
        },
    };

    return (
        <div className="prose-violet max-w-none text-foreground">
            <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
                {content}
            </ReactMarkdown>
        </div>
    );
}
