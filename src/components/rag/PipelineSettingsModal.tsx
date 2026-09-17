import { useState, type FormEvent } from 'react';
import { X, Sliders, Cpu, Database, Check, RefreshCw, AlertCircle } from 'lucide-react';
import type { RAGSettings } from '../../types/rag';

interface PipelineSettingsModalProps {
  settings: RAGSettings;
  onSave: (newSettings: RAGSettings, shouldReindex: boolean) => void;
  onClose: () => void;
  totalChunks: number;
}

export function PipelineSettingsModal({
  settings,
  onSave,
  onClose,
  totalChunks,
}: PipelineSettingsModalProps) {
  const [formData, setFormData] = useState<RAGSettings>({ ...settings });
  const [reindexOnSave, setReindexOnSave] = useState(true);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSave(formData, reindexOnSave);
    onClose();
  };

  return (
    <div
      id="rag-settings-modal-backdrop"
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        id="rag-settings-modal-content"
        className="bg-[#111111] border border-white/15 rounded-3xl max-w-lg w-full p-6 sm:p-7 shadow-2xl relative text-[#E1E0CC]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-5">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
              <Sliders className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-medium tracking-tight text-[#E1E0CC]">
                RAG Pipeline Configuration
              </h3>
              <p className="text-xs text-primary/70 font-light">
                Tune chunking, vector retrieval, and model parameters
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

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Model Selection */}
          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-primary/80 mb-1.5 flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5 text-primary" />
                Gemini Model
              </span>
              <span className="text-[10px] text-gray-500 font-normal">Server-side execution</span>
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'gemini-3.8-flash', name: 'Gemini 3.8 Flash', desc: 'Flagship Reasoning' },
                { id: 'gemini-flash-latest', name: 'Gemini Flash', desc: 'Fast & Optimized' },
                { id: 'gemini-3.1-flash-lite', name: 'Gemini Flash Lite', desc: 'Ultra Low Latency' },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setFormData({ ...formData, model: m.id as any })}
                  className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                    formData.model === m.id ||
                    (m.id === 'gemini-3.8-flash' && (formData.model === 'gemini-3.7-flash' || (formData.model as any) === 'gemini-3.6-flash'))
                      ? 'border-primary bg-primary/15 text-primary shadow-sm'
                      : 'border-white/10 bg-[#161616] text-gray-400 hover:text-[#E1E0CC] hover:border-white/20'
                  }`}
                >
                  <div className="font-mono text-xs font-medium">{m.name}</div>
                  <div className="text-[10px] opacity-70 mt-0.5">{m.desc}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Chunk Size Slider */}
          <div className="bg-[#161616] border border-white/10 rounded-2xl p-4 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-mono uppercase tracking-wider text-primary/80">
                Chunk Size
              </span>
              <span className="font-mono px-2 py-0.5 bg-black/60 border border-white/10 rounded text-primary text-xs font-bold">
                {formData.chunkSize} chars
              </span>
            </div>
            <input
              type="range"
              min="150"
              max="2000"
              step="50"
              value={formData.chunkSize}
              onChange={(e) => {
                const newSize = parseInt(e.target.value, 10);
                const newOverlap = Math.min(formData.chunkOverlap, Math.max(0, newSize - 50));
                setFormData({ ...formData, chunkSize: newSize, chunkOverlap: newOverlap });
              }}
              className="w-full accent-primary cursor-pointer h-1.5 bg-black rounded-lg"
            />
            <div className="flex justify-between text-[10px] text-gray-500 font-mono">
              <span>150 (Granular sentences)</span>
              <span>2000 (Broad passages)</span>
            </div>
          </div>

          {/* Chunk Overlap Slider */}
          <div className="bg-[#161616] border border-white/10 rounded-2xl p-4 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-mono uppercase tracking-wider text-primary/80">
                Chunk Overlap
              </span>
              <span className="font-mono px-2 py-0.5 bg-black/60 border border-white/10 rounded text-primary text-xs font-bold">
                {formData.chunkOverlap} chars ({Math.round((formData.chunkOverlap / formData.chunkSize) * 100)}%)
              </span>
            </div>
            <input
              type="range"
              min="0"
              max={Math.max(0, formData.chunkSize - 50)}
              step="20"
              value={formData.chunkOverlap}
              onChange={(e) =>
                setFormData({ ...formData, chunkOverlap: parseInt(e.target.value, 10) })
              }
              className="w-full accent-primary cursor-pointer h-1.5 bg-black rounded-lg"
            />
            <div className="flex justify-between text-[10px] text-gray-500 font-mono">
              <span>0 chars (No overlap)</span>
              <span>{Math.max(0, formData.chunkSize - 50)} chars (Max continuity)</span>
            </div>
          </div>

          {/* Top-K Retrieval Count Slider */}
          <div className="bg-[#161616] border border-white/10 rounded-2xl p-4 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-mono uppercase tracking-wider text-primary/80 flex items-center gap-1.5">
                <Database className="w-3.5 h-3.5 text-primary" />
                Top-K Retrieved Chunks
              </span>
              <span className="font-mono px-2 py-0.5 bg-black/60 border border-white/10 rounded text-primary text-xs font-bold">
                K = {formData.topK}
              </span>
            </div>
            <input
              type="range"
              min="1"
              max="10"
              step="1"
              value={formData.topK}
              onChange={(e) =>
                setFormData({ ...formData, topK: parseInt(e.target.value, 10) })
              }
              className="w-full accent-primary cursor-pointer h-1.5 bg-black rounded-lg"
            />
            <div className="flex justify-between text-[10px] text-gray-500 font-mono">
              <span>1 chunk (Ultra-focused)</span>
              <span>10 chunks (Comprehensive context)</span>
            </div>
          </div>

          {/* Re-index notice */}
          <div className="flex items-center justify-between pt-1">
            <label className="flex items-center gap-2 text-xs text-gray-400 cursor-pointer">
              <input
                type="checkbox"
                checked={reindexOnSave}
                onChange={(e) => setReindexOnSave(e.target.checked)}
                className="w-3.5 h-3.5 rounded border-white/20 bg-black text-primary focus:ring-0 cursor-pointer"
              />
              <span className="flex items-center gap-1">
                <RefreshCw className="w-3 h-3 text-primary" />
                Re-chunk and re-index active documents on save
              </span>
            </label>
            <span className="text-[10px] font-mono text-gray-500">
              Current index: {totalChunks} chunks
            </span>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3 pt-3 border-t border-white/10">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 rounded-full border border-white/10 text-xs font-medium text-gray-300 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-2.5 rounded-full bg-primary hover:bg-[#E1E0CC] text-black font-medium text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-lg"
            >
              <Check className="w-4 h-4" />
              <span>Apply Configuration</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
