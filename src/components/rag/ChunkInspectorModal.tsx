import { useState } from 'react';
import { X, Search, Database, Layers, FileText, CheckCircle } from 'lucide-react';
import type { DocumentItem } from '../../types/rag';

interface ChunkInspectorModalProps {
  documents: DocumentItem[];
  onClose: () => void;
}

export function ChunkInspectorModal({ documents, onClose }: ChunkInspectorModalProps) {
  const [selectedDocId, setSelectedDocId] = useState<string>(
    documents.find((d) => d.isActive)?.id || documents[0]?.id || ''
  );
  const [searchQuery, setSearchQuery] = useState('');

  const currentDoc = documents.find((d) => d.id === selectedDocId) || documents[0];
  const allChunks = currentDoc ? currentDoc.chunks : [];

  const filteredChunks = searchQuery
    ? allChunks.filter((c) =>
        c.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.id.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : allChunks;

  const totalAllChunks = documents.reduce((acc, d) => acc + d.chunks.length, 0);

  return (
    <div
      id="chunk-inspector-backdrop"
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        id="chunk-inspector-content"
        className="bg-[#101010] border border-white/15 rounded-3xl max-w-4xl w-full h-[85vh] flex flex-col shadow-2xl overflow-hidden relative text-[#E1E0CC]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
              <Database className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-medium tracking-tight text-[#E1E0CC] flex items-center gap-2">
                <span>Vector Index Inspector</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
                  {totalAllChunks} Chunks Stored
                </span>
              </h3>
              <p className="text-xs text-primary/70 font-light">
                Inspect partitioned document chunks, character boundaries, and vector metadata
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full text-gray-400 hover:text-[#E1E0CC] hover:bg-white/5 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Document Selector Tabs & Search */}
        <div className="px-6 py-3 border-b border-white/10 bg-[#141414] flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2 overflow-x-auto custom-scrollbar w-full sm:w-auto pb-1 sm:pb-0">
            {documents.map((doc) => (
              <button
                key={doc.id}
                type="button"
                onClick={() => setSelectedDocId(doc.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono flex items-center gap-1.5 shrink-0 transition-all cursor-pointer ${
                  selectedDocId === doc.id
                    ? 'bg-primary text-black font-semibold shadow-sm'
                    : 'bg-black/50 text-gray-400 hover:text-white border border-white/5'
                }`}
              >
                <FileText className="w-3 h-3" />
                <span className="truncate max-w-[130px]">{doc.name}</span>
                <span className="text-[10px] opacity-75">({doc.chunks.length})</span>
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64 shrink-0">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
            <input
              type="text"
              placeholder="Search in chunks..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-black/70 border border-white/10 rounded-xl pl-9 pr-3 py-1.5 text-xs text-[#E1E0CC] placeholder:text-gray-600 focus:outline-none focus:border-primary/50"
            />
          </div>
        </div>

        {/* Chunk Grid List */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-6 space-y-4">
          {filteredChunks.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-gray-500 text-xs py-12">
              <Layers className="w-8 h-8 mb-2 opacity-40 text-primary" />
              <span>No chunks found matching your search.</span>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredChunks.map((chunk) => (
                <div
                  key={chunk.id}
                  className="bg-[#161616] border border-white/10 hover:border-primary/40 rounded-2xl p-4 flex flex-col justify-between transition-colors shadow-sm"
                >
                  <div>
                    <div className="flex items-center justify-between text-[11px] font-mono text-gray-400 mb-2 border-b border-white/[0.06] pb-2">
                      <div className="flex items-center gap-1.5 text-primary font-medium">
                        <span className="px-2 py-0.5 rounded bg-primary/10 border border-primary/20 text-[10px]">
                          Chunk #{chunk.index + 1}
                        </span>
                      </div>
                      <div className="text-[10px] text-gray-500">
                        Span: [{chunk.charStart}..{chunk.charEnd}]
                      </div>
                    </div>
                    <p className="text-xs text-[#E1E0CC]/90 leading-relaxed font-mono whitespace-pre-wrap bg-black/40 p-3 rounded-xl border border-white/[0.04] max-h-48 overflow-y-auto custom-scrollbar select-text">
                      {chunk.content}
                    </p>
                  </div>

                  <div className="flex items-center justify-between text-[10px] font-mono text-gray-500 mt-3 pt-2 border-t border-white/[0.04]">
                    <span>{chunk.wordCount} words ({chunk.content.length} chars)</span>
                    <span className="text-primary/70 truncate max-w-[150px]">{chunk.id}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-white/10 bg-[#121212] flex items-center justify-between text-xs text-gray-400 shrink-0">
          <div className="flex items-center gap-2">
            <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
            <span>Document chunk indexing active & synced with cosine retrieval</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 bg-white/10 hover:bg-white/20 text-[#E1E0CC] rounded-full text-xs font-medium transition-colors cursor-pointer"
          >
            Close Inspector
          </button>
        </div>
      </div>
    </div>
  );
}
