import { useState, useRef } from 'react';
import {
  FileText,
  Upload,
  Plus,
  Trash2,
  Check,
  Search,
  CheckSquare,
  Square,
  Eye,
  FileCode,
  BookOpen,
  X,
  FileUp,
  FilePlus,
  ShieldCheck,
} from 'lucide-react';
import type { StudySource } from '../../types/study';

interface StudySourcesPageProps {
  notebookTitle: string;
  sources: StudySource[];
  onToggleSource: (id: string) => void;
  onAddSource: (title: string, content: string, type: StudySource['type']) => void;
  onDeleteSource: (id: string) => void;
  onSelectAll: (select: boolean) => void;
}

export function StudySourcesPage({
  notebookTitle,
  sources,
  onToggleSource,
  onAddSource,
  onDeleteSource,
  onSelectAll,
}: StudySourcesPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [isAddingText, setIsAddingText] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [viewingSource, setViewingSource] = useState<StudySource | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const activeCount = sources.filter((s) => s.isActive).length;
  const filteredSources = sources.filter((s) =>
    s.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const text = await file.text();
      onAddSource(file.name, text, file.name.endsWith('.pdf') ? 'pdf' : 'text');
    }

    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleAddTextSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) return;

    onAddSource(newTitle.trim(), newContent.trim(), 'notes');
    setNewTitle('');
    setNewContent('');
    setIsAddingText(false);
  };

  return (
    <div id="study-sources-page" className="w-full max-w-5xl mx-auto px-4 sm:px-6 py-6 pb-28 space-y-8 animate-fadeIn font-sans text-neutral-100">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-primary/20 text-primary border border-primary/30 flex items-center gap-1.5">
              <BookOpen className="w-3 h-3 text-primary" /> Source Knowledge Base
            </span>
            <span className="text-xs font-mono text-neutral-400">
              {activeCount} of {sources.length} active in grounding
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold font-sans text-white tracking-tight">
            Notebook Study Sources & Materials
          </h1>
          <p className="text-xs sm:text-sm text-neutral-300 font-normal mt-1 leading-relaxed">
            Upload PDFs, past exam sheets, or lecture transcripts. Check or uncheck sources to control exactly what the AI podcast and study tools ground on.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileUpload}
            multiple
            accept=".txt,.pdf,.docx,.md"
            className="hidden"
          />

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-gray-300 hover:text-white transition-colors cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5 text-primary" />
            <span>Upload File</span>
          </button>

          <button
            type="button"
            onClick={() => setIsAddingText(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-black font-semibold text-xs hover:brightness-110 transition-all cursor-pointer shadow-md"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Paste Notes</span>
          </button>
        </div>
      </div>

      {/* FILTER & SELECT ALL BAR */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 absolute left-3.5 top-3 text-gray-500" />
          <input
            type="text"
            placeholder="Search study sources..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-[#121212] border border-white/10 rounded-xl text-xs text-white placeholder:text-gray-500 focus:outline-none focus:border-primary"
          />
        </div>

        <div className="flex items-center gap-3 text-xs font-mono">
          <button
            type="button"
            onClick={() => onSelectAll(true)}
            className="text-gray-400 hover:text-primary transition-colors cursor-pointer"
          >
            Select All ({sources.length})
          </button>
          <span className="text-gray-600">|</span>
          <button
            type="button"
            onClick={() => onSelectAll(false)}
            className="text-gray-400 hover:text-red-400 transition-colors cursor-pointer"
          >
            Clear All
          </button>
        </div>
      </div>

      {/* ADD TEXT FORM */}
      {isAddingText && (
        <div className="rounded-3xl border border-primary/40 bg-[#141414] p-6 shadow-2xl space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <h3 className="text-sm font-semibold text-[#E1E0CC] flex items-center gap-2">
              <FilePlus className="w-4 h-4 text-primary" />
              <span>Paste Lecture Notes or Syllabus Text</span>
            </h3>
            <button
              type="button"
              onClick={() => setIsAddingText(false)}
              className="text-gray-400 hover:text-white text-sm"
            >
              ✕
            </button>
          </div>

          <form onSubmit={handleAddTextSubmit} className="space-y-3.5">
            <div>
              <label className="block text-xs font-mono uppercase text-gray-400 mb-1">
                Source Title
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Chapter_4_Self_Attention_Mechanisms.txt"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                className="w-full px-3.5 py-2 bg-black border border-white/15 rounded-xl text-xs sm:text-sm text-white focus:outline-none focus:border-primary"
              />
            </div>

            <div>
              <label className="block text-xs font-mono uppercase text-gray-400 mb-1">
                Source Content
              </label>
              <textarea
                rows={6}
                required
                placeholder="Paste the full lecture notes, textbook excerpts, or formula sheet here..."
                value={newContent}
                onChange={(e) => setNewContent(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-black border border-white/15 rounded-xl text-xs sm:text-sm text-white focus:outline-none focus:border-primary font-mono"
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setIsAddingText(false)}
                className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs text-gray-300 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-primary text-black font-semibold text-xs hover:brightness-110 cursor-pointer shadow-md"
              >
                Add Source
              </button>
            </div>
          </form>
        </div>
      )}

      {/* SOURCES LIST */}
      {filteredSources.length === 0 ? (
        <div className="rounded-3xl border border-white/10 bg-[#121212] p-12 text-center space-y-4">
          <BookOpen className="w-10 h-10 text-primary mx-auto opacity-80" />
          <h3 className="text-base font-semibold text-[#E1E0CC]">No Sources in this Notebook</h3>
          <p className="text-xs text-gray-400 max-w-md mx-auto">
            Upload files or paste notes to begin generating podcast discussions, quizzes, and flashcards.
          </p>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="px-5 py-2.5 rounded-xl bg-primary text-black font-semibold text-xs hover:brightness-110 cursor-pointer"
          >
            Upload First Source
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredSources.map((source) => (
            <div
              key={source.id}
              className={`rounded-3xl border p-6 flex flex-col justify-between transition-all group relative shadow-md ${
                source.isActive
                  ? 'border-primary/40 bg-gradient-to-b from-[#161614] to-[#10100f]'
                  : 'border-white/10 bg-[#121212] opacity-70 hover:opacity-100'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => onToggleSource(source.id)}
                      className="cursor-pointer text-primary"
                    >
                      {source.isActive ? (
                        <CheckSquare className="w-5 h-5 fill-primary/20 text-primary" />
                      ) : (
                        <Square className="w-5 h-5 text-gray-500 hover:text-gray-400" />
                      )}
                    </button>
                    <span className="text-xs font-mono uppercase tracking-wider px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-gray-400">
                      {source.type}
                    </span>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => setViewingSource(source)}
                      className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 cursor-pointer"
                      title="Inspect Document Text"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteSource(source.id)}
                      className="p-1.5 rounded-lg text-gray-400 hover:text-red-400 hover:bg-white/5 cursor-pointer"
                      title="Delete Source"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-[#E1E0CC] group-hover:text-primary transition-colors">
                    {source.title}
                  </h3>
                  <p className="text-xs text-gray-400 font-light mt-1 line-clamp-3 leading-relaxed">
                    {source.content}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-gray-500 mt-4">
                <span>{(source.charCount || source.content.length).toLocaleString()} characters</span>
                <span className={source.isActive ? 'text-primary' : 'text-gray-500'}>
                  {source.isActive ? 'Active in Grounding' : 'Inactive'}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* INSPECT SOURCE MODAL */}
      {viewingSource && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-2xl max-h-[80vh] flex flex-col rounded-3xl border border-white/15 bg-[#141414] p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div>
                <h3 className="text-sm font-semibold text-[#E1E0CC]">{viewingSource.title}</h3>
                <span className="text-[11px] font-mono text-gray-500">
                  {viewingSource.content.length.toLocaleString()} chars • {viewingSource.type}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setViewingSource(null)}
                className="text-gray-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 bg-black/50 border border-white/10 rounded-2xl text-xs text-gray-300 font-mono leading-relaxed whitespace-pre-wrap">
              {viewingSource.content}
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => setViewingSource(null)}
                className="px-4 py-2 rounded-xl bg-primary text-black font-semibold text-xs hover:brightness-110 cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
