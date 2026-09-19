import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { AlertTriangle, ShieldCheck } from 'lucide-react';

interface StructuredMarkdownAnswerProps {
  content: string;
  isNotFound?: boolean;
}

export function StructuredMarkdownAnswer({ content, isNotFound }: StructuredMarkdownAnswerProps) {
  if (isNotFound || content.trim() === 'Answer not found in uploaded documents') {
    return (
      <div
        id="rag-answer-not-found-banner"
        className="p-4 sm:p-5 rounded-2xl bg-amber-950/30 border border-amber-500/30 text-amber-200 shadow-inner flex items-start gap-3.5 my-1"
      >
        <div className="w-8 h-8 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0 mt-0.5">
          <AlertTriangle className="w-4 h-4" />
        </div>
        <div className="space-y-1">
          <div className="font-mono text-xs sm:text-sm font-semibold tracking-wide text-amber-300">
            Answer not found in uploaded documents
          </div>
          <p className="text-xs text-amber-200/80 leading-relaxed font-light">
            Zero-hallucination guardrail active. The requested query cannot be verified using facts in the currently active document chunks.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="prose-custom text-xs sm:text-sm text-[#E1E0CC] leading-relaxed space-y-3 font-normal">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ children }) => (
            <h1 className="text-base sm:text-lg font-semibold text-white tracking-tight pb-1.5 border-b border-white/10 mt-3 mb-2 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              {children}
            </h1>
          ),
          h2: ({ children }) => (
            <h2 className="text-sm sm:text-base font-semibold text-white tracking-tight mt-3 mb-1.5 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              {children}
            </h2>
          ),
          h3: ({ children }) => (
            <h3 className="text-xs sm:text-sm font-medium text-white/95 tracking-wide mt-2.5 mb-1 text-primary">
              {children}
            </h3>
          ),
          p: ({ children }) => (
            <p className="text-xs sm:text-sm text-[#E1E0CC]/90 leading-relaxed mb-2.5 last:mb-0">
              {children}
            </p>
          ),
          strong: ({ children }) => (
            <strong className="font-semibold text-white text-primary tracking-wide">
              {children}
            </strong>
          ),
          em: ({ children }) => (
            <em className="italic text-[#E1E0CC]/90 font-light">
              {children}
            </em>
          ),
          ul: ({ children }) => (
            <ul className="space-y-2 my-2.5 pl-1.5 sm:pl-2">
              {children}
            </ul>
          ),
          ol: ({ children }) => (
            <ol className="list-decimal list-outside space-y-2 my-2.5 pl-5 sm:pl-6 text-[#E1E0CC]/90">
              {children}
            </ol>
          ),
          li: ({ children }) => (
            <li className="relative pl-5 text-xs sm:text-sm text-[#E1E0CC]/90 leading-relaxed group">
              <span className="absolute left-0 top-2 w-1.5 h-1.5 rounded-full bg-primary/70 group-hover:bg-primary transition-colors" />
              <div>{children}</div>
            </li>
          ),
          blockquote: ({ children }) => (
            <blockquote className="border-l-2 border-primary/60 bg-white/5 pl-3.5 py-1.5 my-2.5 rounded-r-xl italic text-xs sm:text-sm text-[#E1E0CC]/80">
              {children}
            </blockquote>
          ),
          code: ({ children, className }) => {
            const isInline = !className?.includes('language-');
            if (isInline) {
              return (
                <code className="px-1.5 py-0.5 rounded-md bg-white/10 border border-white/10 font-mono text-[11px] sm:text-xs text-primary font-medium">
                  {children}
                </code>
              );
            }
            return (
              <pre className="p-3 sm:p-4 rounded-2xl bg-[#090909] border border-white/10 overflow-x-auto my-2.5 font-mono text-xs text-gray-200">
                <code>{children}</code>
              </pre>
            );
          },
          table: ({ children }) => (
            <div className="overflow-x-auto my-3 rounded-xl border border-white/10">
              <table className="min-w-full text-left text-xs divide-y divide-white/10">
                {children}
              </table>
            </div>
          ),
          thead: ({ children }) => (
            <thead className="bg-white/5 text-primary font-mono text-[11px] uppercase tracking-wider">
              {children}
            </thead>
          ),
          tbody: ({ children }) => (
            <tbody className="divide-y divide-white/5 bg-[#121212]/50">
              {children}
            </tbody>
          ),
          th: ({ children }) => (
            <th className="px-3.5 py-2 font-medium">{children}</th>
          ),
          td: ({ children }) => (
            <td className="px-3.5 py-2 text-[#E1E0CC]/90">{children}</td>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
