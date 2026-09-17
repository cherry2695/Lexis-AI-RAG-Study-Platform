import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { BookOpen, Copy, Check, Terminal, Lightbulb, Calculator, HelpCircle } from 'lucide-react';

interface StudyStructuredAnswerProps {
  content: string;
}

export function StudyStructuredAnswer({ content }: StudyStructuredAnswerProps) {
  const [copiedCodeIndex, setCopiedCodeIndex] = useState<number | null>(null);

  const handleCopyCode = (codeText: string, index: number) => {
    navigator.clipboard.writeText(codeText);
    setCopiedCodeIndex(index);
    setTimeout(() => setCopiedCodeIndex(null), 2000);
  };

  return (
    <div className="study-structured-answer text-xs sm:text-sm text-neutral-100 leading-relaxed font-sans space-y-4">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ children }) => (
            <div className="mt-4 mb-2 pb-2 border-b border-white/10 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary" />
              <h1 className="text-base sm:text-lg font-bold text-white tracking-tight">
                {children}
              </h1>
            </div>
          ),
          h2: ({ children }) => (
            <div className="mt-4 mb-2 pb-1.5 border-b border-white/10 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              <h2 className="text-sm sm:text-base font-bold text-white tracking-tight">
                {children}
              </h2>
            </div>
          ),
          h3: ({ children }) => {
            const headingText = String(children);
            let Icon = BookOpen;
            let badgeBg = 'bg-primary/15 text-primary border-primary/25';

            if (headingText.toLowerCase().includes('definition') || headingText.includes('1.')) {
              Icon = Lightbulb;
              badgeBg = 'bg-emerald-500/15 text-emerald-300 border-emerald-500/25';
            } else if (headingText.toLowerCase().includes('mechanism') || headingText.toLowerCase().includes('architecture') || headingText.includes('2.')) {
              Icon = Terminal;
              badgeBg = 'bg-blue-500/15 text-blue-300 border-blue-500/25';
            } else if (headingText.toLowerCase().includes('math') || headingText.toLowerCase().includes('equation') || headingText.toLowerCase().includes('formula') || headingText.includes('3.')) {
              Icon = Calculator;
              badgeBg = 'bg-purple-500/15 text-purple-300 border-purple-500/25';
            } else if (headingText.toLowerCase().includes('exam') || headingText.toLowerCase().includes('pitfall') || headingText.includes('4.')) {
              Icon = HelpCircle;
              badgeBg = 'bg-amber-500/15 text-amber-300 border-amber-500/25';
            }

            return (
              <div className="mt-5 mb-2.5 pt-2 flex items-center gap-2">
                <span className={`px-2 py-0.5 rounded-lg text-[11px] font-mono font-semibold border flex items-center gap-1.5 ${badgeBg}`}>
                  <Icon className="w-3 h-3" />
                  <span>Section</span>
                </span>
                <h3 className="text-sm sm:text-base font-bold text-white tracking-tight">
                  {children}
                </h3>
              </div>
            );
          },
          p: ({ children }) => (
            <p className="text-xs sm:text-sm text-neutral-200 leading-relaxed my-2 last:mb-0">
              {children}
            </p>
          ),
          strong: ({ children }) => (
            <strong className="font-semibold text-primary tracking-wide">
              {children}
            </strong>
          ),
          em: ({ children }) => (
            <em className="italic text-neutral-300 font-light">
              {children}
            </em>
          ),
          ul: ({ children }) => (
            <ul className="space-y-2 my-2.5 pl-1 sm:pl-2">
              {children}
            </ul>
          ),
          ol: ({ children }) => (
            <ol className="list-decimal list-outside space-y-2 my-2.5 pl-5 sm:pl-6 text-neutral-200">
              {children}
            </ol>
          ),
          li: ({ children }) => (
            <li className="relative pl-5 text-xs sm:text-sm text-neutral-200 leading-relaxed group">
              <span className="absolute left-0 top-2 w-1.5 h-1.5 rounded-full bg-primary/70 group-hover:bg-primary transition-colors" />
              <div>{children}</div>
            </li>
          ),
          blockquote: ({ children }) => (
            <blockquote className="border-l-2 border-primary/70 bg-white/5 pl-4 py-2 my-3 rounded-r-2xl italic text-xs sm:text-sm text-neutral-300 shadow-inner">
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
            const codeString = String(children).replace(/\n$/, '');
            const index = Math.random();

            return (
              <div className="relative my-3 rounded-2xl bg-[#0a0a0a] border border-white/15 overflow-hidden group">
                <div className="flex items-center justify-between px-3.5 py-1.5 bg-white/5 border-b border-white/10 text-[11px] font-mono text-neutral-400">
                  <div className="flex items-center gap-1.5">
                    <Terminal className="w-3 h-3 text-primary" />
                    <span>Formula / Code Block</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopyCode(codeString, index)}
                    className="flex items-center gap-1 text-[10px] text-neutral-400 hover:text-white transition-colors cursor-pointer"
                  >
                    {copiedCodeIndex === index ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-400" />
                        <span className="text-emerald-400">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="p-3.5 sm:p-4 overflow-x-auto font-mono text-xs text-primary/95 leading-relaxed selection:bg-primary/20">
                  <code>{children}</code>
                </pre>
              </div>
            );
          },
          table: ({ children }) => (
            <div className="overflow-x-auto my-3 rounded-2xl border border-white/10">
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
            <tbody className="divide-y divide-white/5 bg-[#121212]/60">
              {children}
            </tbody>
          ),
          th: ({ children }) => (
            <th className="px-3.5 py-2 font-medium">{children}</th>
          ),
          td: ({ children }) => (
            <td className="px-3.5 py-2 text-neutral-200">{children}</td>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
