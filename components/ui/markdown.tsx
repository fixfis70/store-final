import * as React from "react"
import ReactMarkdown, { type Components } from "react-markdown"
import remarkGfm from "remark-gfm"
import { cn } from "cn"

const components: Components = {
    h1: ({node, className, ...props}) => (
        <h1 className={cn("mt-4 mb-2 text-lg font-semibold first:mt-0", className)} {...props} />
    ),
    h2: ({node, className, ...props}) => (
        <h2 className={cn("mt-4 mb-2 text-base font-semibold first:mt-0", className)} {...props} />
    ),
    h3: ({node, className, ...props}) => (
        <h3 className={cn("mt-3 mb-1.5 text-sm font-semibold first:mt-0", className)} {...props} />
    ),
    h4: ({node, className, ...props}) => (
        <h4 className={cn("mt-3 mb-1 text-sm font-semibold first:mt-0", className)} {...props} />
    ),
    h5: ({node, className, ...props}) => (
        <h5 className={cn("mt-2 mb-1 text-sm font-semibold first:mt-0", className)} {...props} />
    ),
    h6: ({node, className, ...props}) => (
        <h6 className={cn("mt-2 mb-1 text-xs font-semibold first:mt-0", className)} {...props} />
    ),
    p: ({node, className, ...props}) => (
        <p className={cn("my-2 first:mt-0 last:mb-0", className)} {...props} />
    ),
    a: ({node, className, ...props}) => (
        <a
            target="_blank"
            rel="noopener noreferrer"
            className={cn("font-medium underline underline-offset-2 break-words hover:opacity-80", className)}
            {...props}
        />
    ),
    ul: ({node, className, ...props}) => (
        <ul className={cn("my-2 list-disc space-y-1 pl-5 first:mt-0 last:mb-0", className)} {...props} />
    ),
    ol: ({node, className, ...props}) => (
        <ol className={cn("my-2 list-decimal space-y-1 pl-5 first:mt-0 last:mb-0", className)} {...props} />
    ),
    li: ({node, className, ...props}) => (
        <li className={cn("marker:text-current/60 [&>p]:my-0 [&>ul]:my-1 [&>ol]:my-1", className)} {...props} />
    ),
    blockquote: ({node, className, ...props}) => (
        <blockquote className={cn("my-2 border-l-2 border-current/30 pl-3 italic opacity-90", className)} {...props} />
    ),
    hr: ({node, className, ...props}) => (
        <hr className={cn("my-3 border-current/20", className)} {...props} />
    ),
    strong: ({node, className, ...props}) => (
        <strong className={cn("font-semibold", className)} {...props} />
    ),
    em: ({node, className, ...props}) => (
        <em className={cn("italic", className)} {...props} />
    ),
    del: ({node, className, ...props}) => (
        <del className={cn("line-through opacity-70", className)} {...props} />
    ),
    code: ({node, className, ...props}) => (
        <code
            className={cn("rounded bg-black/10 px-1 py-0.5 font-mono text-[0.85em] dark:bg-white/15", className)}
            {...props}
        />
    ),
    pre: ({node, className, ...props}) => (
        <pre
            className={cn(
                "my-2 overflow-x-auto rounded-xl bg-black/10 p-3 font-mono text-xs leading-relaxed dark:bg-black/40",
                "[&_code]:bg-transparent [&_code]:p-0 [&_code]:text-inherit",
                className
            )}
            {...props}
        />
    ),
    table: ({node, className, ...props}) => (
        <div className="my-2 w-full overflow-x-auto">
            <table className={cn("w-full border-collapse text-left text-xs", className)} {...props} />
        </div>
    ),
    thead: ({node, className, ...props}) => (
        <thead className={cn("border-b border-current/20", className)} {...props} />
    ),
    th: ({node, className, ...props}) => (
        <th className={cn("px-2 py-1 font-semibold whitespace-nowrap", className)} {...props} />
    ),
    td: ({node, className, ...props}) => (
        <td className={cn("border-t border-current/10 px-2 py-1 align-top", className)} {...props} />
    ),
    img: ({node, className, ...props}) => (
        <img className={cn("my-2 max-w-full rounded-lg", className)} {...props} />
    ),
}

interface MarkdownProps {
    children: string
    className?: string
}

function Markdown({children, className}: MarkdownProps) {
    return (
        <div
            data-slot="markdown"
            className={cn("min-w-0 text-sm leading-relaxed [&>*:first-child]:mt-0 [&>*:last-child]:mb-0", className)}
        >
            <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
                {children}
            </ReactMarkdown>
        </div>
    )
}

export {Markdown}
