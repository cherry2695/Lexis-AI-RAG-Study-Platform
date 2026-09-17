import { useState } from 'react';
import { Layers, ChevronDown, ChevronUp, FileText, CheckCircle2, ShieldAlert } from 'lucide-react';
import type { DocumentChunk } from '../../types/rag';

interface CitationViewProps {
  chunks: DocumentChunk[];
  isNotFound?: boolean;
}

export function CitationView({ chunks, isNotFound }: CitationViewProps) {
  const [isOpen, setIsOpen] = useState(false);

  if (!chunks || chunks.length === 0) {
    if (isNotFound) {
      return (
        <div className="mt-2.5 pt-2 border-t border-white/10 flex items-center gap-2 text-[11px] text-amber-400/80 font-mono">
          <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
          <span>Strict Guardrail: Zero relevant document chunks matched query.</span>
        </div>
      );
    }
    return null;
  }

  return (
    <div className="mt-3 pt-2.5 border-t border-white/10 text-xs">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex items-center gap-2 text-primary/80 hover:text-primary transition-colors cursor-pointer font-mono text-[11px] py-1"
      >
        <Layers className="w-3.5 h-3.5 text-primary" />
        <span className="font-medium">
          {chunks.length} Retrieved Context {chunks.length === 1 ? 'Chunk' : 'Chunks'} Used
        </span>
        <span className="text-white/30">•</span>
        <span className="text-emerald-400/90 text-[10px]">
          Top Match: {Math.round((chunks[0].similarity ?? 0.85) * 100)}%
        </span>
        {isOpen ? <ChevronUp className="w-3 h-3 ml-1" /> : <ChevronDown className="w-3 h-3 ml-1" />}
      </button>

      {isOpen && (
        <div className="mt-2.5 space-y-2">
          {chunks.map((chunk, idx) => {
            const similarityPct = Math.round((chunk.similarity ?? 0.8) * 100);
            return (
              <div
                key={chunk.id || `chunk-${idx}`}
                className="bg-[#121212] border border-white/10 rounded-xl p-3 text-[11px] space-y-1.5 hover:border-primary/30 transition-colors"
              >
                <div className="flex items-center justify-between gap-2 text-gray-400 font-mono text-[10px]">
                  <div className="flex items-center gap-1.5 truncate">
                    <FileText className="w-3 h-3 text-primary/70 shrink-0" />
                    <span className="text-primary font-medium truncate">{chunk.docName}</span>
                    <span className="text-gray-600">|</span>
                    <span className="text-gray-400">Chunk #{chunk.index + 1}</span>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="px-1.5 py-0.5 rounded bg-primary/10 text-primary border border-primary/20 text-[9px] font-mono">
                      {similarityPct}% match
                    </span>
                    <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                  </div>
                </div>
                <div className="text-[#E1E0CC]/90 bg-black/40 p-2 rounded-lg border border-white/[0.04] font-mono text-[10.5px] leading-relaxed max-h-32 overflow-y-auto whitespace-pre-wrap select-text">
                  {chunk.content}
                </div>
                <div className="flex items-center justify-between text-[9px] text-gray-500 font-mono pt-0.5">
                  <span>Chars {chunk.charStart}..{chunk.charEnd} ({chunk.wordCount} words)</span>
                  <span>ID: {chunk.id.slice(0, 16)}</span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
